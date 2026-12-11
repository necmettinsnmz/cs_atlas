import dagre from '@dagrejs/dagre';
import type { Edge, Node } from '@xyflow/react';
import type { ConceptNode, LearningStatus, LensId, Locale } from '../types/atlas';
import type { ActiveTourState } from '../store/useAtlasStore';
import { GUIDED_TOURS, getLensMatchedIds } from '../data';
import { getPillarMeta } from './pillars';
import { t } from './i18n';

export interface ConceptNodeData extends Record<string, unknown> {
  concept: ConceptNode;
  locale: Locale;
  childCount: number;
  isExpanded: boolean;
  isSelected: boolean;
  isCrossLinked: boolean;
  isTourActive: boolean;
  isTourVisited: boolean;
  tourStepNumber?: number;
  isStarred: boolean;
  learningStatus: LearningStatus;
  isLensDimmed: boolean;
  lensMatchCount: number;
}

export interface BridgePortalData extends Record<string, unknown> {
  targetConcept: ConceptNode;
  relationLabel: string;
  locale: Locale;
}

export interface CrossLinkEdgeData extends Record<string, unknown> {
  label: string;
  accentHex: string;
  isTourEdge?: boolean;
}

export interface TreeBranchEdgeData extends Record<string, unknown> {
  depth: number;
  pillarColor: string;
  botanicalColor: string;
  isDimmed: boolean;
  isHighlighted: boolean;
}

export function getNodeDimensions(depth: number): { width: number; height: number } {
  if (depth === 0) return { width: 310, height: 96 };
  if (depth === 1) return { width: 256, height: 102 };
  return { width: 244, height: 94 };
}

export function computeVisibleNodeIds(
  expandedIds: Set<string>,
  childrenMap: Record<string, string[]>,
  rootId = 'root',
): string[] {
  const visible: string[] = [];
  const queue: string[] = [rootId];
  const seen = new Set<string>();

  while (queue.length > 0) {
    const id = queue.shift()!;
    if (seen.has(id)) continue;
    seen.add(id);
    visible.push(id);

    if (expandedIds.has(id)) {
      const children = childrenMap[id] ?? [];
      for (const childId of children) {
        queue.push(childId);
      }
    }
  }

  return visible;
}

export interface TreeLayoutResult {
  visibleIds: string[];
  visibleSet: Set<string>;
  positions: Map<string, { x: number; y: number; width: number; height: number }>;
}

export interface BuildGraphInput {
  nodeMap: Record<string, ConceptNode>;
  childrenMap: Record<string, string[]>;
  expandedIds: Set<string>;
  selectedNodeId: string | null;
  showCrossLinks: boolean;
  activeTour: ActiveTourState | null;
  locale: Locale;
  activeLens?: LensId;
  starredIds?: Set<string>;
  statusById?: Record<string, LearningStatus>;
  precomputedLayout?: TreeLayoutResult;
}

export interface BuiltAtlasGraph {
  nodes: Node[];
  edges: Edge[];
}

export function computeTreeLayout(
  nodeMap: Record<string, ConceptNode>,
  childrenMap: Record<string, string[]>,
  expandedIds: Set<string>,
): TreeLayoutResult {
  const visibleIds = computeVisibleNodeIds(expandedIds, childrenMap, 'root');
  const visibleSet = new Set(visibleIds);

  const g = new dagre.graphlib.Graph();
  g.setDefaultEdgeLabel(() => ({}));
  g.setGraph({
    rankdir: 'TB',
    nodesep: 38,
    ranksep: 116,
    marginx: 48,
    marginy: 48,
  });

  for (const id of visibleIds) {
    const concept = nodeMap[id];
    if (!concept) continue;
    const { width, height } = getNodeDimensions(concept.depth);
    g.setNode(id, { width, height });
  }

  for (const id of visibleIds) {
    const concept = nodeMap[id];
    if (!concept || !concept.parentId || !visibleSet.has(concept.parentId)) continue;
    g.setEdge(concept.parentId, id);
  }

  dagre.layout(g);

  const positions = new Map<string, { x: number; y: number; width: number; height: number }>();
  for (const id of visibleIds) {
    const concept = nodeMap[id];
    const layoutNode = g.node(id);
    if (!concept || !layoutNode) continue;

    const { width, height } = getNodeDimensions(concept.depth);
    positions.set(id, {
      x: layoutNode.x - width / 2,
      y: layoutNode.y - height / 2,
      width,
      height,
    });
  }

  return { visibleIds, visibleSet, positions };
}

export function buildAtlasGraph({
  nodeMap,
  childrenMap,
  expandedIds,
  selectedNodeId,
  showCrossLinks,
  activeTour,
  locale,
  activeLens = 'all',
  starredIds = new Set<string>(),
  statusById = {},
  precomputedLayout,
}: BuildGraphInput): BuiltAtlasGraph {
  const { visibleIds, visibleSet, positions } =
    precomputedLayout ?? computeTreeLayout(nodeMap, childrenMap, expandedIds);

  // Precompute Lens matches and subtree counts
  const lensMatchedIds = getLensMatchedIds(activeLens, starredIds);
  const subtreeMatchCounts = new Map<string, number>();

  if (lensMatchedIds) {
    const countMatches = (id: string): number => {
      if (subtreeMatchCounts.has(id)) return subtreeMatchCounts.get(id)!;
      let total = lensMatchedIds.has(id) ? 1 : 0;
      for (const childId of childrenMap[id] ?? []) {
        total += countMatches(childId);
      }
      subtreeMatchCounts.set(id, total);
      return total;
    };
    countMatches('root');
  }

  const tour = activeTour
    ? GUIDED_TOURS.find((gt) => gt.id === activeTour.tourId)
    : undefined;
  const tourStepMap = new Map<string, number>();
  if (tour) {
    tour.steps.forEach((step, idx) => {
      tourStepMap.set(step.nodeId, idx);
    });
  }

  const crossLinkedNodeIds = new Set<string>();
  const crossLinkSpecs: {
    sourceId: string;
    targetId: string;
    relation: string;
    accentHex: string;
  }[] = [];

  if (showCrossLinks && selectedNodeId && visibleSet.has(selectedNodeId)) {
    const selectedConcept = nodeMap[selectedNodeId];
    if (selectedConcept) {
      const seenPairs = new Set<string>();

      for (const link of selectedConcept.crossLinks) {
        const pairKey = [selectedNodeId, link.targetId].sort().join('::');
        if (seenPairs.has(pairKey)) continue;
        seenPairs.add(pairKey);
        const targetConcept = nodeMap[link.targetId];
        if (!targetConcept) continue;
        crossLinkSpecs.push({
          sourceId: selectedNodeId,
          targetId: link.targetId,
          relation: t(link.relation, locale),
          accentHex: getPillarMeta(targetConcept.pillarId).accentHex,
        });
        crossLinkedNodeIds.add(link.targetId);
      }

      for (const other of Object.values(nodeMap)) {
        if (other.id === selectedNodeId) continue;
        for (const link of other.crossLinks) {
          if (link.targetId !== selectedNodeId) continue;
          const pairKey = [selectedNodeId, other.id].sort().join('::');
          if (seenPairs.has(pairKey)) continue;
          seenPairs.add(pairKey);
          crossLinkSpecs.push({
            sourceId: selectedNodeId,
            targetId: other.id,
            relation: t(link.relation, locale),
            accentHex: getPillarMeta(other.pillarId).accentHex,
          });
          crossLinkedNodeIds.add(other.id);
        }
      }
    }
  }

  const nodes: Node[] = [];

  for (const id of visibleIds) {
    const concept = nodeMap[id];
    const pos = positions.get(id);
    if (!concept || !pos) continue;

    const { x, y, width, height } = pos;

    const tourIdx = tourStepMap.get(id);
    const isTourActive =
      activeTour !== null && tourIdx !== undefined && tourIdx === activeTour.stepIndex;
    const isTourVisited =
      activeTour !== null && tourIdx !== undefined && tourIdx < activeTour.stepIndex;

    const subtreeMatches = lensMatchedIds ? (subtreeMatchCounts.get(id) ?? 0) : 0;
    const isDirectLensMatch = lensMatchedIds ? lensMatchedIds.has(id) : false;
    const isLensDimmed =
      lensMatchedIds !== null &&
      concept.depth >= 1 &&
      !isDirectLensMatch &&
      subtreeMatches === 0;

    const data: ConceptNodeData = {
      concept,
      locale,
      childCount: (childrenMap[id] ?? []).length,
      isExpanded: expandedIds.has(id),
      isSelected: selectedNodeId === id,
      isCrossLinked: crossLinkedNodeIds.has(id),
      isTourActive,
      isTourVisited,
      tourStepNumber: tourIdx !== undefined ? tourIdx + 1 : undefined,
      isStarred: starredIds.has(id),
      learningStatus: statusById[id] ?? 'none',
      isLensDimmed,
      lensMatchCount: isDirectLensMatch
        ? Math.max(0, subtreeMatches - 1)
        : subtreeMatches,
    };

    nodes.push({
      id,
      type: 'conceptTree',
      position: { x, y },
      data,
      width,
      height,
    });
  }

  const ancestorNodeIds = new Set<string>();
  if (selectedNodeId) {
    let curr: ConceptNode | undefined = nodeMap[selectedNodeId];
    while (curr) {
      ancestorNodeIds.add(curr.id);
      curr = curr.parentId ? nodeMap[curr.parentId] : undefined;
    }
  }

  const edges: Edge[] = [];
  for (const id of visibleIds) {
    const concept = nodeMap[id];
    if (!concept || !concept.parentId || !visibleSet.has(concept.parentId)) continue;

    const pillarMeta = getPillarMeta(concept.pillarId);
    const isHighlighted =
      selectedNodeId !== null && ancestorNodeIds.has(id) && ancestorNodeIds.has(concept.parentId);
    const isDimmed =
      (activeTour !== null && !tourStepMap.has(id)) ||
      (selectedNodeId !== null &&
        showCrossLinks &&
        crossLinkSpecs.length > 0 &&
        selectedNodeId !== id &&
        selectedNodeId !== concept.parentId &&
        !crossLinkedNodeIds.has(id) &&
        !isHighlighted);

    edges.push({
      id: `tree-${concept.parentId}-${id}`,
      source: concept.parentId,
      target: id,
      sourceHandle: 'bottom',
      targetHandle: 'top',
      type: 'organicBranch',
      data: {
        depth: concept.depth,
        pillarColor: pillarMeta.accentHex,
        botanicalColor: pillarMeta.botanicalHex,
        isDimmed,
        isHighlighted,
      } satisfies TreeBranchEdgeData,
      style: {
        stroke: pillarMeta.accentHex,
        strokeWidth: concept.depth === 1 ? 2.2 : 1.75,
        opacity: isDimmed ? 0.25 : 0.65,
      },
    });
  }

  if (showCrossLinks && selectedNodeId && positions.has(selectedNodeId)) {
    const srcPos = positions.get(selectedNodeId)!;
    const hiddenSpecs: typeof crossLinkSpecs = [];

    for (const spec of crossLinkSpecs) {
      if (visibleSet.has(spec.targetId) && positions.has(spec.targetId)) {
        const tgtPos = positions.get(spec.targetId)!;
        const targetIsRight = tgtPos.x >= srcPos.x;

        edges.push({
          id: `cross-${spec.sourceId}-${spec.targetId}`,
          source: spec.sourceId,
          target: spec.targetId,
          sourceHandle: targetIsRight ? 'cross-right' : 'cross-left',
          targetHandle: targetIsRight ? 'cross-left' : 'cross-right',
          type: 'crossLink',
          animated: true,
          zIndex: 20,
          data: {
            label: spec.relation,
            accentHex: spec.accentHex,
          } satisfies CrossLinkEdgeData,
        });
      } else {
        hiddenSpecs.push(spec);
      }
    }

    if (hiddenSpecs.length > 0) {
      // Place Bridge Portal nodes cleanly below the lowest visible node in the tree
      // so they never overlap sibling cards in a Top-to-Bottom layout.
      let maxTreeBottom = srcPos.y + srcPos.height;
      for (const pos of positions.values()) {
        maxTreeBottom = Math.max(maxTreeBottom, pos.y + pos.height);
      }

      const portalWidth = 220;
      const portalHeight = 64;
      const gapX = 24;
      const totalWidth =
        hiddenSpecs.length * portalWidth + (hiddenSpecs.length - 1) * gapX;
      const centerX = srcPos.x + srcPos.width / 2;
      const startX = centerX - totalWidth / 2;
      const py = Math.max(srcPos.y + srcPos.height + 76, maxTreeBottom + 64);

      hiddenSpecs.forEach((spec, idx) => {
        const targetConcept = nodeMap[spec.targetId];
        if (!targetConcept) return;

        const portalId = `bridge-${spec.targetId}`;
        const px = startX + idx * (portalWidth + gapX);
        const targetIsRight = px + portalWidth / 2 >= centerX;

        const portalData: BridgePortalData = {
          targetConcept,
          relationLabel: spec.relation,
          locale,
        };

        nodes.push({
          id: portalId,
          type: 'bridgePortal',
          position: { x: px, y: py },
          data: portalData,
          width: portalWidth,
          height: portalHeight,
          zIndex: 25,
        });

        edges.push({
          id: `cross-portal-${spec.sourceId}-${spec.targetId}`,
          source: spec.sourceId,
          target: portalId,
          sourceHandle: targetIsRight ? 'cross-right' : 'cross-left',
          targetHandle: 'portal-top',
          type: 'crossLink',
          animated: true,
          zIndex: 20,
          data: {
            label: spec.relation,
            accentHex: spec.accentHex,
          } satisfies CrossLinkEdgeData,
        });
      });
    }
  }

  if (tour && activeTour) {
    for (let i = 0; i < tour.steps.length - 1; i++) {
      const fromId = tour.steps[i].nodeId;
      const toId = tour.steps[i + 1].nodeId;
      if (!visibleSet.has(fromId) || !visibleSet.has(toId)) continue;
      if (i >= activeTour.stepIndex) continue;

      const fromPos = positions.get(fromId)!;
      const toPos = positions.get(toId)!;
      const toIsRight = toPos.x >= fromPos.x;

      edges.push({
        id: `tour-edge-${i}-${fromId}-${toId}`,
        source: fromId,
        target: toId,
        sourceHandle: toIsRight ? 'cross-right' : 'cross-left',
        targetHandle: toIsRight ? 'cross-left' : 'cross-right',
        type: 'crossLink',
        animated: true,
        zIndex: 30,
        data: {
          label: `${i + 1} -> ${i + 2}`,
          accentHex: '#38bdf8',
          isTourEdge: true,
        } satisfies CrossLinkEdgeData,
      });
    }
  }

  return { nodes, edges };
}
