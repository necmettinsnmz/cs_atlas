import { useMemo } from 'react';
import { BaseEdge, getSmoothStepPath, type Edge, type EdgeProps } from '@xyflow/react';
import type { TreeBranchEdgeData } from '../../lib/treeLayout';
import { buildOrganicBranchGeometry } from '../../lib/branchPath';
import { useAtlasStore } from '../../store/useAtlasStore';

type OrganicBranchEdgeType = Edge<TreeBranchEdgeData, 'organicBranch'>;

export function OrganicBranchEdge({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  data,
}: EdgeProps<OrganicBranchEdgeType>) {
  const theme = useAtlasStore((s) => s.theme);
  const depth = data?.depth ?? 2;
  const isDimmed = Boolean(data?.isDimmed);
  const isHighlighted = Boolean(data?.isHighlighted);

  const organic = useMemo(
    () =>
      buildOrganicBranchGeometry({
        id,
        sourceX,
        sourceY,
        targetX,
        targetY,
        depth,
      }),
    [id, sourceX, sourceY, targetX, targetY, depth],
  );

  if (theme !== 'botanical') {
    const [smoothPath] = getSmoothStepPath({
      sourceX,
      sourceY,
      sourcePosition,
      targetX,
      targetY,
      targetPosition,
    });

    return (
      <BaseEdge
        id={id}
        path={smoothPath}
        style={{
          stroke: data?.pillarColor ?? '#64748b',
          strokeWidth: depth === 1 ? 2.2 : 1.75,
          opacity: isDimmed ? 0.25 : 0.65,
        }}
      />
    );
  }

  const branchFill = isHighlighted ? '#57422e' : '#705943';
  const branchOpacity = isDimmed ? 0.34 : 0.96;

  return (
    <g style={{ pointerEvents: 'none', opacity: branchOpacity }}>
      {/* Soft warm offset shadow (zero blur filter for 60fps pan/zoom) */}
      <g transform="translate(1.5, 5)" opacity={isDimmed ? 0.08 : 0.18}>
        <path d={organic.branchPath} fill="#2e1e10" />
        {organic.twigPaths.map((twig, i) => (
          <path key={i} d={twig} fill="#2e1e10" />
        ))}
      </g>

      {/* Main woody branch & organic twigs */}
      <path d={organic.branchPath} fill={branchFill} />
      {organic.twigPaths.map((twig, i) => (
        <path key={i} d={twig} fill={branchFill} />
      ))}

      {/* Subtle sunlit bark highlight along centerline */}
      <path
        d={organic.highlightPath}
        fill="none"
        stroke={isHighlighted ? 'rgba(244, 228, 202, 0.38)' : 'rgba(235, 214, 186, 0.2)'}
        strokeWidth={depth <= 1 ? 1.4 : 0.9}
        strokeLinecap="round"
      />
    </g>
  );
}
