import { useEffect, useId, useMemo, useState } from 'react';
import dagre from '@dagrejs/dagre';
import { Play, Pause, RotateCcw, ChevronLeft, ChevronRight } from 'lucide-react';
import type { FlowEdgeSpec, FlowNodeSpec, FlowStep, Locale } from '../../types/atlas';
import { t, UI_TEXT } from '../../lib/i18n';
import { RichText } from '../common/RichText';

interface FlowAnimatorProps {
  nodes: FlowNodeSpec[];
  edges: FlowEdgeSpec[];
  steps: FlowStep[];
  locale: Locale;
  accentHex: string;
}

interface PositionedNode {
  id: string;
  label: string;
  x: number;
  y: number;
  width: number;
  height: number;
}

interface PositionedEdge {
  id: string;
  from: string;
  to: string;
  label?: string;
  pathD: string;
  labelX: number;
  labelY: number;
}

interface FlowDiagramLayout {
  nodes: PositionedNode[];
  edges: PositionedEdge[];
  width: number;
  height: number;
}

function buildSmoothPolylinePath(points: { x: number; y: number }[]): string {
  if (points.length === 0) return '';
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;
  if (points.length === 2) {
    const [p0, p1] = points;
    const dx = (p1.x - p0.x) * 0.45;
    return `M ${p0.x} ${p0.y} C ${p0.x + dx} ${p0.y}, ${p1.x - dx} ${p1.y}, ${p1.x} ${p1.y}`;
  }

  let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
  for (let i = 1; i < points.length - 1; i++) {
    const midX = (points[i].x + points[i + 1].x) / 2;
    const midY = (points[i].y + points[i + 1].y) / 2;
    d += ` Q ${points[i].x.toFixed(1)} ${points[i].y.toFixed(1)}, ${midX.toFixed(1)} ${midY.toFixed(1)}`;
  }
  const last = points[points.length - 1];
  d += ` L ${last.x.toFixed(1)} ${last.y.toFixed(1)}`;
  return d;
}

function estimateNodeSize(label: string): { width: number; height: number } {
  const width = Math.max(106, Math.min(156, Math.round(label.length * 6.5 + 26)));
  const height = label.length > 20 ? 52 : 44;
  return { width, height };
}

function computeFlowLayout(
  rawNodes: FlowNodeSpec[],
  rawEdges: FlowEdgeSpec[],
  locale: Locale,
): FlowDiagramLayout {
  const localizedEdgeLabels = rawEdges
    .map((e) => (e.label ? t(e.label, locale) : ''))
    .filter(Boolean);
  const maxEdgeLabelWidth = localizedEdgeLabels.reduce(
    (max, lbl) => Math.max(max, Math.round(lbl.length * 5.6 + 16)),
    0,
  );
  const dynamicRankSep = maxEdgeLabelWidth > 0 ? Math.max(82, Math.min(138, maxEdgeLabelWidth + 22)) : 56;

  const g = new dagre.graphlib.Graph({ multigraph: true });
  g.setDefaultEdgeLabel(() => ({}));
  g.setGraph({
    rankdir: 'LR',
    nodesep: 38,
    ranksep: dynamicRankSep,
    marginx: 20,
    marginy: 22,
  });

  const labelById = new Map<string, string>();
  const sizeById = new Map<string, { width: number; height: number }>();

  for (const node of rawNodes) {
    const label = t(node.label, locale);
    const size = estimateNodeSize(label);
    labelById.set(node.id, label);
    sizeById.set(node.id, size);
    g.setNode(node.id, size);
  }

  // Feed Dagre with edge IDs as multigraph names so parallel/reverse edges stay distinct
  for (const edge of rawEdges) {
    if (sizeById.has(edge.from) && sizeById.has(edge.to)) {
      g.setEdge(edge.from, edge.to, {}, edge.id);
    }
  }

  dagre.layout(g);

  const nodeMap = new Map<string, PositionedNode>();
  const positionedNodes: PositionedNode[] = [];
  let maxRight = 240;
  let maxBottom = 120;

  for (const node of rawNodes) {
    const layoutNode = g.node(node.id);
    const size = sizeById.get(node.id) ?? { width: 116, height: 44 };
    const positioned: PositionedNode = {
      id: node.id,
      label: labelById.get(node.id) ?? node.id,
      x: layoutNode?.x ?? size.width / 2,
      y: layoutNode?.y ?? size.height / 2,
      width: size.width,
      height: size.height,
    };
    nodeMap.set(node.id, positioned);
    positionedNodes.push(positioned);
    maxRight = Math.max(maxRight, positioned.x + positioned.width / 2 + 18);
    maxBottom = Math.max(maxBottom, positioned.y + positioned.height / 2 + 18);
  }

  // Track back-edges so cyclic return arrows arc cleanly underneath without crossing nodes
  let backEdgeIndex = 0;
  const baseBottom = Math.max(...positionedNodes.map((n) => n.y + n.height / 2), 60);

  const positionedEdges: PositionedEdge[] = [];
  for (const edge of rawEdges) {
    const src = nodeMap.get(edge.from);
    const tgt = nodeMap.get(edge.to);
    if (!src || !tgt) continue;

    const label = edge.label ? t(edge.label, locale) : undefined;
    const isBackward = src.x >= tgt.x - 8;

    if (isBackward) {
      const drop = baseBottom + 24 + backEdgeIndex * 22;
      backEdgeIndex += 1;
      const sx = src.x;
      const sy = src.y + src.height / 2 + 2;
      const tx = tgt.x;
      const ty = tgt.y + tgt.height / 2 + 4;
      const cx1 = sx;
      const cy1 = drop;
      const cx2 = tx;
      const cy2 = drop;
      const pathD = `M ${sx.toFixed(1)} ${sy.toFixed(1)} C ${cx1.toFixed(1)} ${cy1.toFixed(1)}, ${cx2.toFixed(1)} ${cy2.toFixed(1)}, ${tx.toFixed(1)} ${ty.toFixed(1)}`;
      const labelX = (sx + tx) / 2;
      const labelY = drop - 6;
      maxBottom = Math.max(maxBottom, drop + (label ? 16 : 6));
      positionedEdges.push({
        id: edge.id,
        from: edge.from,
        to: edge.to,
        label,
        pathD,
        labelX,
        labelY,
      });
      continue;
    }

    const dagreEdge = g.edge(edge.from, edge.to, edge.id) as
      | { points?: { x: number; y: number }[] }
      | undefined;
    const rawPoints = dagreEdge?.points?.length
      ? [...dagreEdge.points]
      : [
          { x: src.x + src.width / 2, y: src.y },
          { x: tgt.x - tgt.width / 2, y: tgt.y },
        ];

    // Anchor start/end cleanly near node borders for crisp arrowheads
    rawPoints[0] = { x: src.x + src.width / 2 + 1, y: rawPoints[0].y };
    const lastIdx = rawPoints.length - 1;
    rawPoints[lastIdx] = { x: tgt.x - tgt.width / 2 - 3, y: rawPoints[lastIdx].y };

    const midPoint = rawPoints[Math.floor(rawPoints.length / 2)];
    const avgMidX =
      rawPoints.length === 2 ? (rawPoints[0].x + rawPoints[1].x) / 2 : midPoint.x;
    const avgMidY =
      rawPoints.length === 2 ? (rawPoints[0].y + rawPoints[1].y) / 2 : midPoint.y;

    for (const pt of rawPoints) {
      maxRight = Math.max(maxRight, pt.x + 18);
      maxBottom = Math.max(maxBottom, pt.y + 22);
    }

    positionedEdges.push({
      id: edge.id,
      from: edge.from,
      to: edge.to,
      label,
      pathD: buildSmoothPolylinePath(rawPoints),
      labelX: avgMidX,
      labelY: avgMidY - 9,
    });
  }

  return {
    nodes: positionedNodes,
    edges: positionedEdges,
    width: Math.ceil(maxRight),
    height: Math.ceil(maxBottom),
  };
}

export function FlowAnimator({
  nodes,
  edges,
  steps,
  locale,
  accentHex,
}: FlowAnimatorProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const rawUid = useId().replace(/:/g, '');

  const layout = useMemo(
    () => computeFlowLayout(nodes, edges, locale),
    [nodes, edges, locale],
  );

  useEffect(() => {
    setStepIndex(0);
    setPlaying(false);
  }, [steps]);

  useEffect(() => {
    if (!playing || steps.length <= 1) return;
    const id = window.setInterval(() => {
      setStepIndex((prev) => {
        if (prev >= steps.length - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1800);
    return () => window.clearInterval(id);
  }, [playing, steps.length]);

  const currentStep = steps[stepIndex] ?? steps[0];
  if (!currentStep) return null;

  const activeNodes = new Set(currentStep.activeNodeIds);
  const activeEdges = new Set(currentStep.activeEdgeIds ?? []);
  const inactiveArrowId = `flow-arrow-muted-${rawUid}`;
  const activeArrowId = `flow-arrow-active-${rawUid}`;

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-700/80 botanical:border-[#d5c1a6] bg-slate-50/85 dark:bg-slate-900/70 botanical:bg-[#faf3e8]/90 p-3.5 space-y-3">
      {/* Directed SVG graph visualization */}
      <div className="w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${layout.width} ${layout.height}`}
          className="w-full h-auto max-h-[250px] min-w-[320px] select-none"
          role="img"
          aria-label={t(currentStep.label, locale)}
        >
          <defs>
            <marker
              id={inactiveArrowId}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#94a3b8" />
            </marker>
            <marker
              id={activeArrowId}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6.5"
              markerHeight="6.5"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill={accentHex} />
            </marker>
          </defs>

          {/* Layer 1: Edge lines */}
          {layout.edges.map((edge) => {
            const isActive = activeEdges.has(edge.id);
            return (
              <path
                key={edge.id}
                d={edge.pathD}
                fill="none"
                stroke={isActive ? accentHex : '#94a3b8'}
                strokeOpacity={isActive ? 1 : 0.55}
                strokeWidth={isActive ? 2.4 : 1.6}
                strokeDasharray={isActive ? '6 4' : undefined}
                markerEnd={`url(#${isActive ? activeArrowId : inactiveArrowId})`}
                className={isActive ? 'crosslink-animated transition-colors duration-300' : 'transition-colors duration-300'}
              />
            );
          })}

          {/* Layer 2: Nodes */}
          {layout.nodes.map((node) => {
            const isActive = activeNodes.has(node.id);
            const left = node.x - node.width / 2;
            const top = node.y - node.height / 2;
            return (
              <g key={node.id}>
                {isActive && (
                  <rect
                    x={left - 3}
                    y={top - 3}
                    width={node.width + 6}
                    height={node.height + 6}
                    rx={13}
                    fill={accentHex}
                    fillOpacity={0.18}
                  />
                )}
                <rect
                  x={left}
                  y={top}
                  width={node.width}
                  height={node.height}
                  rx={10}
                  className={
                    isActive
                      ? 'transition-all duration-300'
                      : 'fill-white dark:fill-slate-800/90 botanical:fill-[#fffaf2] stroke-slate-300 dark:stroke-slate-700 botanical:stroke-[#d2bea3] transition-all duration-300'
                  }
                  style={
                    isActive
                      ? {
                          fill: `${accentHex}24`,
                          stroke: accentHex,
                        }
                      : undefined
                  }
                  strokeWidth={isActive ? 2 : 1.2}
                />
                <foreignObject x={left} y={top} width={node.width} height={node.height}>
                  <div
                    className={[
                      'w-full h-full flex items-center justify-center text-center px-2 text-[11px] font-semibold leading-tight break-words',
                      isActive
                        ? 'text-slate-950 dark:text-white botanical:text-[#2a2117]'
                        : 'text-slate-600 dark:text-slate-300 botanical:text-[#5d4c3b]',
                    ].join(' ')}
                  >
                    {node.label}
                  </div>
                </foreignObject>
              </g>
            );
          })}

          {/* Layer 3: Edge label pills rendered above lines/borders */}
          {layout.edges.map((edge) => {
            if (!edge.label) return null;
            const isActive = activeEdges.has(edge.id);
            const pillW = Math.min(148, Math.max(44, Math.round(edge.label.length * 5.6 + 14)));
            return (
              <g key={`${edge.id}-label`} transform={`translate(${edge.labelX}, ${edge.labelY})`}>
                <rect
                  x={-(pillW / 2)}
                  y={-8}
                  width={pillW}
                  height={16}
                  rx={6}
                  className="fill-white/95 dark:fill-slate-800/95 botanical:fill-[#fdf8f0]/95"
                  stroke={isActive ? accentHex : '#cbd5e1'}
                  strokeOpacity={isActive ? 0.75 : 0.7}
                  strokeWidth={1}
                />
                <text
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize="9"
                  fontFamily="JetBrains Mono, ui-monospace, monospace"
                  fontWeight={isActive ? 700 : 500}
                  fill={isActive ? accentHex : '#64748b'}
                >
                  {edge.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Active step narration */}
      <div className="rounded-lg bg-white dark:bg-slate-800/90 botanical:bg-[#fffaf2] border border-slate-200 dark:border-slate-700/80 botanical:border-[#d8c4aa] p-3">
        <div className="flex items-center justify-between text-xs font-semibold gap-2">
          <span style={{ color: accentHex }}>{t(currentStep.label, locale)}</span>
          <span className="font-mono text-[11px] text-slate-400 shrink-0">
            {t(UI_TEXT.flowStep, locale)} {stepIndex + 1}/{steps.length}
          </span>
        </div>
        <p className="mt-1 text-xs text-slate-600 dark:text-slate-300 botanical:text-[#4d3f31] leading-relaxed">
          <RichText text={t(currentStep.description, locale)} />
        </p>
      </div>

      {/* Playback controls & clickable step dots */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              if (stepIndex >= steps.length - 1 && !playing) {
                setStepIndex(0);
              }
              setPlaying((p) => !p);
            }}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 text-white dark:bg-sky-500 dark:text-slate-950 botanical:bg-[#3f4637] botanical:text-[#f5ebd9] cursor-pointer"
          >
            {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{playing ? t(UI_TEXT.flowPause, locale) : t(UI_TEXT.flowPlay, locale)}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setStepIndex(0);
            }}
            title={t(UI_TEXT.flowReset, locale)}
            className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 botanical:border-[#cfba9e] text-slate-600 dark:text-slate-300 botanical:text-[#4f4031] hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Step dots */}
        <div className="flex items-center gap-1.5">
          {steps.map((step, idx) => (
            <button
              key={idx}
              type="button"
              aria-label={`${t(UI_TEXT.flowStep, locale)} ${idx + 1}: ${t(step.label, locale)}`}
              onClick={() => {
                setPlaying(false);
                setStepIndex(idx);
              }}
              className="h-2 rounded-full transition-all cursor-pointer"
              style={{
                width: idx === stepIndex ? '18px' : '8px',
                backgroundColor: idx === stepIndex ? accentHex : '#cbd5e1',
              }}
            />
          ))}
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            disabled={stepIndex === 0}
            onClick={() => {
              setPlaying(false);
              setStepIndex((i) => Math.max(0, i - 1));
            }}
            className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 botanical:border-[#cfba9e] text-slate-600 dark:text-slate-300 botanical:text-[#4f4031] disabled:opacity-35 cursor-pointer"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            disabled={stepIndex === steps.length - 1}
            onClick={() => {
              setPlaying(false);
              setStepIndex((i) => Math.min(steps.length - 1, i + 1));
            }}
            className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 botanical:border-[#cfba9e] text-slate-600 dark:text-slate-300 botanical:text-[#4f4031] disabled:opacity-35 cursor-pointer"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
