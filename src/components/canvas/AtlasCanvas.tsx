import { useEffect, useMemo } from 'react';
import {
  ReactFlow,
  Background,
  BackgroundVariant,
  Controls,
  MiniMap,
  useReactFlow,
  type NodeTypes,
  type EdgeTypes,
} from '@xyflow/react';
import { NODE_MAP, CHILDREN_MAP } from '../../data';
import { buildAtlasGraph, type ConceptNodeData } from '../../lib/treeLayout';
import { getPillarMeta } from '../../lib/pillars';
import { t, UI_TEXT } from '../../lib/i18n';
import { useAtlasStore } from '../../store/useAtlasStore';
import { ConceptTreeNode } from './ConceptTreeNode';
import { BridgePortalNode } from './BridgePortalNode';
import { CrossLinkEdge } from './CrossLinkEdge';

const nodeTypes: NodeTypes = {
  conceptTree: ConceptTreeNode,
  bridgePortal: BridgePortalNode,
};

const edgeTypes: EdgeTypes = {
  crossLink: CrossLinkEdge,
};

export function AtlasCanvas() {
  const locale = useAtlasStore((s) => s.locale);
  const theme = useAtlasStore((s) => s.theme);
  const expandedIds = useAtlasStore((s) => s.expandedIds);
  const selectedNodeId = useAtlasStore((s) => s.selectedNodeId);
  const showCrossLinks = useAtlasStore((s) => s.showCrossLinks);
  const activeTour = useAtlasStore((s) => s.activeTour);
  const activeLens = useAtlasStore((s) => s.activeLens);
  const starredIds = useAtlasStore((s) => s.starredIds);
  const statusById = useAtlasStore((s) => s.statusById);
  const cameraRequest = useAtlasStore((s) => s.cameraRequest);
  const selectNode = useAtlasStore((s) => s.selectNode);

  const { setCenter, fitView } = useReactFlow();

  const { nodes, edges } = useMemo(
    () =>
      buildAtlasGraph({
        nodeMap: NODE_MAP,
        childrenMap: CHILDREN_MAP,
        expandedIds,
        selectedNodeId,
        showCrossLinks,
        activeTour,
        locale,
        activeLens,
        starredIds,
        statusById,
      }),
    [
      expandedIds,
      selectedNodeId,
      showCrossLinks,
      activeTour,
      locale,
      activeLens,
      starredIds,
      statusById,
    ],
  );

  // Smooth camera transitions when focusing, expanding, or stepping through a tour
  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (cameraRequest.targetId === 'fit') {
        fitView({ padding: 0.16, duration: 420 });
        return;
      }

      const target = nodes.find((n) => n.id === cameraRequest.targetId);
      if (!target) return;
      const w = target.width ?? 250;
      const h = target.height ?? 96;
      // Offset slightly left when drawer is open on desktop
      const xOffset = selectedNodeId ? 150 : 0;
      setCenter(target.position.x + w / 2 + xOffset, target.position.y + h / 2, {
        zoom: 0.92,
        duration: 450,
      });
    }, 60);

    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cameraRequest.seq]);

  return (
    <div className="relative w-full h-screen bg-slate-50 dark:bg-[#0b1120]">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        fitView
        fitViewOptions={{ padding: 0.16 }}
        minZoom={0.12}
        maxZoom={1.7}
        proOptions={{ hideAttribution: true }}
        onPaneClick={() => {
          if (!activeTour) {
            selectNode(null);
          }
        }}
      >
        <Background
          variant={BackgroundVariant.Dots}
          gap={22}
          size={1.4}
          color={theme === 'dark' ? '#1e293b' : '#cbd5e1'}
        />
        <Controls position="bottom-left" showInteractive={false} />
        {!activeTour && (
          <MiniMap
            position="bottom-right"
            pannable
            zoomable
            className="hidden sm:block"
            bgColor={theme === 'dark' ? '#0f172a' : '#ffffff'}
            maskColor={theme === 'dark' ? 'rgba(11, 17, 32, 0.72)' : 'rgba(241, 245, 249, 0.72)'}
            nodeColor={(node) => {
              if (node.type === 'bridgePortal') return '#94a3b8';
              const data = node.data as ConceptNodeData | undefined;
              if (!data?.concept) return '#38bdf8';
              return getPillarMeta(data.concept.pillarId).accentHex;
            }}
          />
        )}
      </ReactFlow>

      {/* Bottom subtle usage hint when nothing is open */}
      {!selectedNodeId && !activeTour && (
        <div className="pointer-events-none fixed bottom-4 left-1/2 -translate-x-1/2 z-10 hidden md:flex items-center px-3.5 py-1.5 rounded-full text-xs bg-white/85 dark:bg-slate-900/85 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 backdrop-blur-md shadow-sm">
          {t(UI_TEXT.hintBar, locale)}
        </div>
      )}
    </div>
  );
}
