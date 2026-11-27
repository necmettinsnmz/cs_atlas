import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ReactFlow,
  Background,
  BackgroundVariant,
  Controls,
  MiniMap,
  PanOnScrollMode,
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

  const { setCenter, fitView, getViewport, setViewport } = useReactFlow();
  const containerRef = useRef<HTMLDivElement>(null);
  const [spaceHeld, setSpaceHeld] = useState(false);

  // Spacebar + drag 360-degree panning (bypasses Windows Precision Touchpad wheel axis-locking)
  useEffect(() => {
    const isTypingTarget = (target: EventTarget | null) => {
      const el = target as HTMLElement | null;
      if (!el) return false;
      const tag = el.tagName;
      return tag === 'INPUT' || tag === 'TEXTAREA' || el.isContentEditable;
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' && !e.repeat && !isTypingTarget(e.target)) {
        e.preventDefault();
        setSpaceHeld(true);
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        setSpaceHeld(false);
      }
    };

    const onBlur = () => setSpaceHeld(false);

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', onBlur);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onBlur);
    };
  }, []);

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

  // High-sensitivity trackpad pinch-to-zoom (ctrlKey wheel) while two-finger scroll pans smoothly
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const onWheelCapture = (e: WheelEvent) => {
      // Only intercept pinch-zoom (ctrlKey=true on Windows/macOS trackpads & Ctrl+wheel)
      if (!e.ctrlKey) return;
      const targetEl = e.target as HTMLElement | null;
      if (targetEl?.closest('.nowheel')) return;

      e.preventDefault();
      e.stopPropagation();

      const { x, y, zoom } = getViewport();
      const rawDelta = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
      const clampedDelta = Math.max(-50, Math.min(50, rawDelta));
      // Responsive zoom sensitivity (~6x snappier than default Windows d3-zoom pinch)
      const zoomFactor = Math.pow(2, -clampedDelta * 0.022);
      const nextZoom = Math.min(1.8, Math.max(0.12, zoom * zoomFactor));

      const rect = el.getBoundingClientRect();
      const cursorX = e.clientX - rect.left;
      const cursorY = e.clientY - rect.top;

      const scaleRatio = nextZoom / zoom;
      const nextX = cursorX - (cursorX - x) * scaleRatio;
      const nextY = cursorY - (cursorY - y) * scaleRatio;

      setViewport({ x: nextX, y: nextY, zoom: nextZoom }, { duration: 0 });
    };

    el.addEventListener('wheel', onWheelCapture, { capture: true, passive: false });
    return () => {
      el.removeEventListener('wheel', onWheelCapture, { capture: true });
    };
  }, [getViewport, setViewport]);

  // Smooth camera transitions when focusing, expanding, collapsing (re-centers parent branch), or stepping through a tour
  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (cameraRequest.targetId === 'fit' || cameraRequest.mode === 'fit') {
        fitView({ padding: 0.16, duration: 420 });
        return;
      }

      if (cameraRequest.mode === 'subtree') {
        const visibleSet = new Set(nodes.map((n) => n.id));
        const groupIds = [cameraRequest.targetId];
        for (const childId of CHILDREN_MAP[cameraRequest.targetId] ?? []) {
          if (visibleSet.has(childId)) {
            groupIds.push(childId);
          }
        }
        const fitTargets = groupIds.filter((gid) => visibleSet.has(gid)).map((id) => ({ id }));
        if (fitTargets.length > 0) {
          fitView({
            nodes: fitTargets,
            padding: 0.26,
            maxZoom: 1.05,
            duration: 420,
          });
          return;
        }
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
    <div
      ref={containerRef}
      className={[
        'relative w-full h-screen bg-slate-50 dark:bg-[#0b1120] overscroll-none touch-none',
        spaceHeld ? 'space-panning cursor-grab active:cursor-grabbing' : '',
      ].join(' ')}
    >
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        fitView
        fitViewOptions={{ padding: 0.16 }}
        minZoom={0.12}
        maxZoom={1.8}
        panOnDrag
        nodesDraggable={false}
        panOnScroll
        panOnScrollMode={PanOnScrollMode.Free}
        panOnScrollSpeed={0.9}
        zoomOnScroll={false}
        zoomOnPinch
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
