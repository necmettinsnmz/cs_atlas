import { useEffect, useMemo, useRef, useState } from 'react';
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
import {
  createWheelGestureClassifier,
  loadInputMode,
  saveInputMode,
  type CanvasInputMode,
  type WheelLikeEvent,
} from '../../lib/inputMode';
import { useAtlasStore } from '../../store/useAtlasStore';
import { ConceptTreeNode } from './ConceptTreeNode';
import { BridgePortalNode } from './BridgePortalNode';
import { CrossLinkEdge } from './CrossLinkEdge';
import { OrganicBranchEdge } from './OrganicBranchEdge';

const nodeTypes: NodeTypes = {
  conceptTree: ConceptTreeNode,
  bridgePortal: BridgePortalNode,
};

const edgeTypes: EdgeTypes = {
  organicBranch: OrganicBranchEdge,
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
  const wheelClassifierRef = useRef(createWheelGestureClassifier());
  const [spaceHeld, setSpaceHeld] = useState(false);
  const [inputMode, setInputMode] = useState<CanvasInputMode>(() => loadInputMode());

  const handleModeChange = (mode: CanvasInputMode) => {
    setInputMode(mode);
    saveInputMode(mode);
  };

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

  // Unified capture-phase wheel handler:
  // 1) ctrlKey pinch -> sensitive cursor-centered zoom
  // 2) discrete mouse wheel (or Mouse mode) -> crisp cursor-centered zoom
  // 3) trackpad two-finger scroll (or Trackpad mode / Shift+wheel) -> 2D pan
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const onWheelCapture = (e: WheelEvent) => {
      const targetEl = e.target as HTMLElement | null;
      if (targetEl?.closest('.nowheel')) {
        if (e.ctrlKey) {
          e.preventDefault();
        }
        return;
      }

      e.preventDefault();
      e.stopPropagation();

      const { x, y, zoom } = getViewport();

      const zoomAroundCursor = (zoomFactor: number) => {
        const nextZoom = Math.min(1.8, Math.max(0.12, zoom * zoomFactor));
        const rect = el.getBoundingClientRect();
        const cursorX = e.clientX - rect.left;
        const cursorY = e.clientY - rect.top;
        const scaleRatio = nextZoom / zoom;
        const nextX = cursorX - (cursorX - x) * scaleRatio;
        const nextY = cursorY - (cursorY - y) * scaleRatio;
        setViewport({ x: nextX, y: nextY, zoom: nextZoom }, { duration: 0 });
      };

      // 1. Trackpad pinch-to-zoom or Ctrl+wheel
      if (e.ctrlKey) {
        const rawDelta = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
        const clampedDelta = Math.max(-50, Math.min(50, rawDelta));
        zoomAroundCursor(Math.pow(2, -clampedDelta * 0.022));
        return;
      }

      // 2. Discrete mouse wheel zoom (without Shift)
      const wheelEvent = e as WheelEvent & WheelLikeEvent;
      const shouldMouseZoom =
        !e.shiftKey &&
        (inputMode === 'mouse' ||
          (inputMode === 'auto' && wheelClassifierRef.current.classify(wheelEvent) === 'mouse'));

      if (shouldMouseZoom && e.deltaY !== 0) {
        const rawStep = e.deltaMode === 1 ? e.deltaY / 3 : e.deltaY / 100;
        const clampedStep = Math.max(-2, Math.min(2, rawStep));
        const step =
          Math.abs(clampedStep) < 0.6 ? Math.sign(e.deltaY) * 0.85 : clampedStep;
        zoomAroundCursor(Math.pow(2, -step * 0.24));
        return;
      }

      // 3. Trackpad two-finger scroll pan (or Shift+wheel horizontal pan)
      const deltaNormalize = e.deltaMode === 1 ? 20 : 1;
      let deltaX = e.deltaX * deltaNormalize;
      let deltaY = e.deltaY * deltaNormalize;
      if (e.shiftKey && deltaX === 0) {
        deltaX = deltaY;
        deltaY = 0;
      }
      setViewport(
        { x: x - deltaX * 0.9, y: y - deltaY * 0.9, zoom },
        { duration: 0 },
      );
    };

    el.addEventListener('wheel', onWheelCapture, { capture: true, passive: false });
    return () => {
      el.removeEventListener('wheel', onWheelCapture, { capture: true });
    };
  }, [getViewport, setViewport, inputMode]);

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
        'relative w-full h-screen overscroll-none touch-none',
        theme === 'botanical'
          ? 'botanical-paper-bg'
          : 'bg-slate-50 dark:bg-[#0b1120]',
        spaceHeld ? 'space-panning cursor-grab active:cursor-grabbing' : '',
      ].join(' ')}
    >
      {theme === 'botanical' && (
        <div className="pointer-events-none fixed inset-0 botanical-grain z-0" />
      )}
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
        panOnScroll={false}
        zoomOnScroll={false}
        zoomOnPinch={false}
        proOptions={{ hideAttribution: true }}
        onPaneClick={() => {
          if (!activeTour) {
            selectNode(null);
          }
        }}
      >
        {theme !== 'botanical' && (
          <Background
            variant={BackgroundVariant.Dots}
            gap={22}
            size={1.4}
            color={theme === 'dark' ? '#1e293b' : '#cbd5e1'}
          />
        )}
        <Controls position="bottom-left" showInteractive={false} />
        {!activeTour && (
          <MiniMap
            position="bottom-right"
            pannable
            zoomable
            className="hidden sm:block"
            bgColor={
              theme === 'botanical'
                ? '#efe4d4'
                : theme === 'dark'
                  ? '#0f172a'
                  : '#ffffff'
            }
            maskColor={
              theme === 'botanical'
                ? 'rgba(116, 94, 71, 0.38)'
                : theme === 'dark'
                  ? 'rgba(11, 17, 32, 0.72)'
                  : 'rgba(241, 245, 249, 0.72)'
            }
            nodeColor={(node) => {
              if (node.type === 'bridgePortal') {
                return theme === 'botanical' ? '#8f755a' : '#94a3b8';
              }
              const data = node.data as ConceptNodeData | undefined;
              if (!data?.concept) {
                return theme === 'botanical' ? '#49523f' : '#38bdf8';
              }
              const meta = getPillarMeta(data.concept.pillarId);
              return theme === 'botanical' ? meta.botanicalHex : meta.accentHex;
            }}
          />
        )}
      </ReactFlow>

      {/* Compact Mouse vs Trackpad Input Switcher next to Controls */}
      {!activeTour && (
        <div className="fixed bottom-4 left-16 z-10 hidden sm:inline-flex items-center rounded-xl bg-white/90 dark:bg-slate-900/90 botanical:bg-[#f4eadc]/92 border border-slate-200 dark:border-slate-700/80 botanical:border-[#bfa789] p-0.5 shadow-sm backdrop-blur-md text-[11px] font-semibold">
          {(
            [
              { id: 'auto', label: UI_TEXT.inputModeAuto },
              { id: 'mouse', label: UI_TEXT.inputModeMouse },
              { id: 'trackpad', label: UI_TEXT.inputModeTrackpad },
            ] as const
          ).map(({ id, label }) => (
            <button
              key={id}
              type="button"
              onClick={() => handleModeChange(id)}
              className={[
                'px-2 py-1 rounded-lg transition-colors cursor-pointer',
                inputMode === id
                  ? 'bg-sky-500 text-slate-950 botanical:bg-[#49523f] botanical:text-[#f5ede0] shadow-sm'
                  : 'text-slate-500 dark:text-slate-400 botanical:text-[#63513e] hover:text-slate-800 dark:hover:text-slate-200 botanical:hover:text-[#352b20]',
              ].join(' ')}
            >
              {t(label, locale)}
            </button>
          ))}
        </div>
      )}

      {/* Bottom subtle usage hint when nothing is open */}
      {!selectedNodeId && !activeTour && (
        <div className="pointer-events-none fixed bottom-4 left-1/2 -translate-x-1/2 z-10 hidden xl:flex items-center px-3.5 py-1.5 rounded-full text-xs bg-white/85 dark:bg-slate-900/85 botanical:bg-[#f4eadc]/90 border border-slate-200 dark:border-slate-800 botanical:border-[#bfa789] text-slate-600 dark:text-slate-300 botanical:text-[#4e3f30] backdrop-blur-md shadow-sm">
          {t(UI_TEXT.hintBar, locale)}
        </div>
      )}
    </div>
  );
}
