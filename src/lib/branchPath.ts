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
  highlightPath: string;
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

function evalCubicTangent(p0: Pt, p1: Pt, p2: Pt, p3: Pt, t: number): Pt {
  const mt = 1 - t;
  return {
    x:
      3 * mt * mt * (p1.x - p0.x) +
      6 * mt * t * (p2.x - p1.x) +
      3 * t * t * (p3.x - p2.x),
    y:
      3 * mt * mt * (p1.y - p0.y) +
      6 * mt * t * (p2.y - p1.y) +
      3 * t * t * (p3.y - p2.y),
  };
}

function unitNormal(tangent: Pt): Pt {
  const len = Math.hypot(tangent.x, tangent.y);
  if (len < 1e-6) {
    return { x: 1, y: 0 };
  }
  return { x: -tangent.y / len, y: tangent.x / len };
}

function fmt(n: number): string {
  return n.toFixed(1);
}

function buildTaperedRibbon(
  p0: Pt,
  p1: Pt,
  p2: Pt,
  p3: Pt,
  baseWidth: number,
  tipWidth: number,
  steps: number,
  flarePower = 1.55,
): string {
  const leftPts: Pt[] = [];
  const rightPts: Pt[] = [];

  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const pt = evalCubic(p0, p1, p2, p3, t);
    const tan = evalCubicTangent(p0, p1, p2, p3, t);
    const n = unitNormal(tan);
    const halfW = (tipWidth + (baseWidth - tipWidth) * Math.pow(1 - t, flarePower)) / 2;
    leftPts.push({ x: pt.x + n.x * halfW, y: pt.y + n.y * halfW });
    rightPts.push({ x: pt.x - n.x * halfW, y: pt.y - n.y * halfW });
  }

  const parts: string[] = [`M ${fmt(leftPts[0].x)} ${fmt(leftPts[0].y)}`];
  for (let i = 1; i < leftPts.length; i++) {
    parts.push(`L ${fmt(leftPts[i].x)} ${fmt(leftPts[i].y)}`);
  }
  for (let i = rightPts.length - 1; i >= 0; i--) {
    parts.push(`L ${fmt(rightPts[i].x)} ${fmt(rightPts[i].y)}`);
  }
  parts.push('Z');
  return parts.join(' ');
}

/**
 * Computes a closed, organically curved & tapered SVG branch polygon
 * from parent bottom handle to child top handle, plus sunlit highlight
 * and subtle decorative offshoot twigs on upper-level branches.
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
  const wobble = (seed - 0.5) * 18;

  const p0: Pt = { x: sourceX, y: sourceY - 3 };
  const p3: Pt = { x: targetX, y: targetY + 2 };

  // Trunk emerges nearly downward, then arches naturally toward the child card
  const safeDy = Math.abs(dy) < 20 ? (dy >= 0 ? 40 : -40) : dy;
  const p1: Pt = {
    x: sourceX + dx * 0.14 + wobble * 0.45,
    y: sourceY + safeDy * 0.54,
  };
  const p2: Pt = {
    x: targetX - dx * 0.09 - wobble * 0.3,
    y: targetY - safeDy * 0.42,
  };

  const baseWidth = depth <= 1 ? 14.5 : depth === 2 ? 9.2 : 5.8;
  const tipWidth = depth <= 1 ? 4.2 : depth === 2 ? 2.8 : 1.9;

  const branchPath = buildTaperedRibbon(p0, p1, p2, p3, baseWidth, tipWidth, 18, 1.55);
  const highlightPath = `M ${fmt(p0.x)} ${fmt(p0.y)} C ${fmt(p1.x)} ${fmt(p1.y)}, ${fmt(p2.x)} ${fmt(p2.y)}, ${fmt(p3.x)} ${fmt(p3.y)}`;

  const twigPaths: string[] = [];
  if (depth <= 2 && Math.abs(dx) > 85 && Math.abs(dy) > 45) {
    const tPositions = depth === 1 ? [0.36, 0.64] : [0.48];
    tPositions.forEach((tPos, idx) => {
      const origin = evalCubic(p0, p1, p2, p3, tPos);
      const tan = evalCubicTangent(p0, p1, p2, p3, tPos);
      const len = Math.hypot(tan.x, tan.y) || 1;
      const dirX = tan.x / len;
      const dirY = tan.y / len;
      const n = unitNormal(tan);

      const side = (idx % 2 === 0 ? 1 : -1) * (dx >= 0 ? 1 : -1);
      const twigLen = 15 + ((seed * 17 + idx * 7) % 11);
      const tip: Pt = {
        x: origin.x + (dirX * 0.42 + n.x * 0.85 * side) * twigLen,
        y: origin.y + (dirY * 0.42 + n.y * 0.85 * side - 0.18) * twigLen,
      };
      const mid1: Pt = {
        x: origin.x + (tip.x - origin.x) * 0.4,
        y: origin.y + (tip.y - origin.y) * 0.35,
      };
      const mid2: Pt = {
        x: origin.x + (tip.x - origin.x) * 0.72,
        y: origin.y + (tip.y - origin.y) * 0.75,
      };

      twigPaths.push(
        buildTaperedRibbon(origin, mid1, mid2, tip, depth === 1 ? 2.8 : 2.1, 0.4, 6, 1.2),
      );
    });
  }

  return { branchPath, highlightPath, twigPaths };
}
