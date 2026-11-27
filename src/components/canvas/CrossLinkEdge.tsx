import {
  BaseEdge,
  EdgeLabelRenderer,
  getBezierPath,
  type EdgeProps,
  type Edge,
} from '@xyflow/react';
import type { CrossLinkEdgeData } from '../../lib/treeLayout';

type CrossLinkEdgeType = Edge<CrossLinkEdgeData, 'crossLink'>;

export function CrossLinkEdge({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  data,
}: EdgeProps<CrossLinkEdgeType>) {
  const [edgePath, labelX, labelY] = getBezierPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
    curvature: 0.32,
  });

  const strokeColor = data?.accentHex ?? '#38bdf8';
  const isTourEdge = Boolean(data?.isTourEdge);

  return (
    <>
      <BaseEdge
        id={id}
        path={edgePath}
        className="crosslink-animated"
        style={{
          stroke: strokeColor,
          strokeWidth: isTourEdge ? 2.8 : 2,
          filter: isTourEdge
            ? 'drop-shadow(0 0 6px rgba(56, 189, 248, 0.65))'
            : undefined,
        }}
      />
      {data?.label && (
        <EdgeLabelRenderer>
          <div
            style={{
              position: 'absolute',
              transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
              pointerEvents: 'none',
            }}
            className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-white/95 dark:bg-slate-900/95 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 shadow-sm max-w-[190px] truncate"
          >
            {data.label}
          </div>
        </EdgeLabelRenderer>
      )}
    </>
  );
}
