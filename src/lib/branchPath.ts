export interface OrganicBranchInput {
  id: string;
  sourceX: number;
  sourceY: number;
  targetX: number;
  targetY: number;
  depth: number;
}

export interface OrganicBranchGeometry {
  branchPath: string;
  twigPaths: string[];
}

interface Pt {
  x: number;
  y: number;
}

function hashId(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) / 4294967295;
}

function evalCubic(p0: Pt, p1: Pt, p2: Pt, p3: Pt, t: number): Pt {
  const mt = 1 - t;
  const mt2 = mt * mt;
  const t2 = t * t;
  return {
    x: mt2 * mt * p0.x + 3 * mt2 * t * p1.x + 3 * mt * t2 * p2.x + t2 * t * p3.x,
    y: mt2 * mt * p0.y + 3 * mt2 * t * p1.y + 3 * mt * t2 * p2.y + t2 * t * p3.y,
  };
}

function unitVec(v: Pt): Pt {
  const len = Math.hypot(v.x, v.y);
  if (len < 1e-6) return { x: 0, y: 1 };
  return { x: v.x / len, y: v.y / len };
}

function fmt(n: number): string {
  return n.toFixed(1);
}

function buildRibbonFromCenterline(
  pts: Pt[],
  widths: number[],
  roundTip = true,
): string {
  const leftPts: Pt[] = [];
  const rightPts: Pt[] = [];
  const last = pts.length - 1;

  for (let i = 0; i <= last; i++) {
    const prev = pts[Math.max(0, i - 1)];
    const next = pts[Math.min(last, i + 1)];
    const dir = unitVec({ x: next.x - prev.x, y: next.y - prev.y });
    const n = { x: -dir.y, y: dir.x };
    const halfW = widths[i] / 2;
    leftPts.push({ x: pts[i].x + n.x * halfW, y: pts[i].y + n.y * halfW });
    rightPts.push({ x: pts[i].x - n.x * halfW, y: pts[i].y - n.y * halfW });
  }

  const endDir = unitVec({
    x: pts[last].x - pts[Math.max(0, last - 1)].x,
    y: pts[last].y - pts[Math.max(0, last - 1)].y,
  });

  const parts: string[] = [`M ${fmt(leftPts[0].x)} ${fmt(leftPts[0].y)}`];
  for (let i = 1; i < leftPts.length; i++) {
    parts.push(`L ${fmt(leftPts[i].x)} ${fmt(leftPts[i].y)}`);
  }

  if (roundTip) {
    const capExtend = Math.max(1.2, widths[last] * 0.85);
    const capPt = {
      x: pts[last].x + endDir.x * capExtend,
      y: pts[last].y + endDir.y * capExtend,
    };
    parts.push(
      `Q ${fmt(capPt.x)} ${fmt(capPt.y)}, ${fmt(rightPts[last].x)} ${fmt(rightPts[last].y)}`,
    );
  }

  for (let i = rightPts.length - 1; i >= 0; i--) {
    parts.push(`L ${fmt(rightPts[i].x)} ${fmt(rightPts[i].y)}`);
  }
  parts.push('Z');
  return parts.join(' ');
}

/**
 * Computes an organically imperfect, softly curved & tapered SVG branch polygon
 * from parent bottom handle to child top handle, plus natural Y-forking twigs
 * emerging smoothly along the limb tangent.
 */
export function buildOrganicBranchGeometry({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  depth,
}: OrganicBranchInput): OrganicBranchGeometry {
  const dx = targetX - sourceX;
  const dy = targetY - sourceY;
  const seed = hashId(id);
  const seed2 = hashId(`${id}-grain`);

  const p0: Pt = { x: sourceX, y: sourceY - 3 };
  const p3: Pt = { x: targetX, y: targetY + 2 };

  const safeDy = Math.abs(dy) < 20 ? (dy >= 0 ? 40 : -40) : dy;
  const leanOffset = (seed - 0.5) * 26;
  const p1: Pt = {
    x: sourceX + dx * 0.14 + leanOffset * 0.45,
    y: sourceY + safeDy * 0.5,
  };
  const p2: Pt = {
    x: targetX - dx * 0.1 - leanOffset * 0.35,
    y: targetY - safeDy * 0.42,
  };

  const steps = 28;
  const phase1 = seed * Math.PI * 2;
  const phase2 = seed2 * Math.PI * 2;
  const amp1 = depth <= 1 ? 12.5 : depth === 2 ? 9.5 : depth >= 5 ? 4.8 : 6.5;
  const amp2 = depth <= 1 ? 5.5 : depth === 2 ? 4.2 : depth >= 5 ? 2.2 : 3.0;

  const baseWidth = depth <= 1 ? 15.0 : depth === 2 ? 9.4 : depth >= 5 ? 4.6 : 5.8;
  const tipWidth = depth <= 1 ? 4.3 : depth === 2 ? 2.9 : depth >= 5 ? 1.6 : 1.9;

  // Build base curve + organic gnarled lateral sway (damped cleanly to 0 at both ends)
  const rawPts: Pt[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    rawPts.push(evalCubic(p0, p1, p2, p3, t));
  }

  const centerline: Pt[] = [];
  const widths: number[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const prev = rawPts[Math.max(0, i - 1)];
    const next = rawPts[Math.min(steps, i + 1)];
    const dir = unitVec({ x: next.x - prev.x, y: next.y - prev.y });
    const n = { x: -dir.y, y: dir.x };

    const env = Math.sin(Math.PI * t);
    const sway =
      env *
      (amp1 * Math.sin(2 * Math.PI * t + phase1) +
        amp2 * Math.sin(3.5 * Math.PI * t + phase2));

    centerline.push({
      x: rawPts[i].x + n.x * sway,
      y: rawPts[i].y + n.y * sway,
    });

    const barkWave = 1 + 0.11 * Math.sin(3.4 * Math.PI * t + phase2) * env;
    const w =
      (tipWidth + (baseWidth - tipWidth) * Math.pow(1 - t, 1.52)) * barkWave;
    widths.push(w);
  }

  const branchPath = buildRibbonFromCenterline(centerline, widths, false);

  // Graceful curved Y-forking twigs emerging tangentially from the limb
  const twigPaths: string[] = [];
  if (depth <= 2 && Math.abs(dx) > 78 && Math.abs(dy) > 45) {
    const tFractions = depth === 1 ? [0.35, 0.63] : [0.46];
    tFractions.forEach((tFrac, idx) => {
      const iPos = Math.max(2, Math.min(steps - 2, Math.round(tFrac * steps)));
      const origin = centerline[iPos];
      const prev = centerline[iPos - 1];
      const next = centerline[iPos + 1];
      const dir = unitVec({ x: next.x - prev.x, y: next.y - prev.y });
      const n = { x: -dir.y, y: dir.x };

      // Alternate softly upward/outward on each side while always curving naturally away from trunk
      const baseSign = dx >= 0 ? 1 : -1;
      const side = (idx % 2 === 0 ? 1 : -1) * baseSign;
      const twigLen = (depth === 1 ? 30 : 24) + ((seed * 19 + idx * 9) % 13);

      // Fork starts INSIDE the parent branch and curves tangentially outward
      const t0: Pt = {
        x: origin.x - dir.x * 4,
        y: origin.y - dir.y * 4,
      };
      const t1: Pt = {
        x: origin.x + (dir.x * 0.44 + n.x * 0.14 * side) * twigLen,
        y: origin.y + (dir.y * 0.44 + n.y * 0.14 * side) * twigLen,
      };
      const t2: Pt = {
        x: origin.x + (dir.x * 0.72 + n.x * 0.56 * side) * twigLen,
        y: origin.y + (dir.y * 0.72 + n.y * 0.56 * side + 0.08) * twigLen,
      };
      const t3: Pt = {
        x: origin.x + (dir.x * 0.56 + n.x * 0.86 * side) * twigLen,
        y: origin.y + (dir.y * 0.56 + n.y * 0.86 * side + 0.22) * twigLen,
      };

      const twigSteps = 12;
      const twigPts: Pt[] = [];
      const twigWidths: number[] = [];
      const collarW = depth === 1 ? 3.8 : 2.7;
      const budW = 0.9;

      for (let j = 0; j <= twigSteps; j++) {
        const u = j / twigSteps;
        twigPts.push(evalCubic(t0, t1, t2, t3, u));
        twigWidths.push(budW + (collarW - budW) * Math.pow(1 - u, 1.35));
      }

      twigPaths.push(buildRibbonFromCenterline(twigPts, twigWidths, true));
    });
  }

  return { branchPath, twigPaths };
}
