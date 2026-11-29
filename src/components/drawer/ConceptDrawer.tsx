import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  X,
  Lightbulb,
  Wrench,
  AlertTriangle,
  Sparkles,
  ArrowRight,
  ChevronRight,
  Layers,
  Scale,
  Star,
  CheckCircle2,
  Bookmark,
  Circle,
  StickyNote,
  Check,
  Terminal,
  Maximize2,
  Minimize2,
  Compass,
  Ban,
} from 'lucide-react';
import { NODE_MAP, QUIZ_MAP, getAncestors } from '../../data';
import { getPillarMeta } from '../../lib/pillars';
import { t, UI_TEXT } from '../../lib/i18n';
import { useAtlasStore } from '../../store/useAtlasStore';
import { PillarIcon } from '../canvas/PillarIcon';
import { VisualRenderer } from '../visuals/VisualRenderer';
import { RichText } from '../common/RichText';
import { QuickCheckCard } from './QuickCheckCard';

const DRAWER_WIDTH_KEY = 'cs-atlas-drawer-width';
const DEFAULT_DRAWER_WIDTH = 540;
const MIN_DRAWER_WIDTH = 440;
const EXPANDED_DRAWER_WIDTH = 840;

function clampDrawerWidth(width: number): number {
  const maxAllowed =
    typeof window !== 'undefined'
      ? Math.max(MIN_DRAWER_WIDTH, Math.min(1080, window.innerWidth - 48))
      : 1080;
  return Math.max(MIN_DRAWER_WIDTH, Math.min(maxAllowed, Math.round(width)));
}

function loadDrawerWidth(): number {
  try {
    const raw = window.localStorage.getItem(DRAWER_WIDTH_KEY);
    if (raw) {
      const parsed = Number(raw);
      if (Number.isFinite(parsed) && parsed > 0) {
        return clampDrawerWidth(parsed);
      }
    }
  } catch {
    // Ignore storage restriction errors
  }
  return DEFAULT_DRAWER_WIDTH;
}

function renderParagraphs(text: string) {
  return text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map((paragraph, idx) => (
      <p key={idx} className="text-sm leading-7 text-slate-700 dark:text-slate-200">
        <RichText text={paragraph} />
      </p>
    ));
}

export function ConceptDrawer() {
  const selectedNodeId = useAtlasStore((s) => s.selectedNodeId);
  const locale = useAtlasStore((s) => s.locale);
  const readingMode = useAtlasStore((s) => s.readingMode);
  const starredIds = useAtlasStore((s) => s.starredIds);
  const statusById = useAtlasStore((s) => s.statusById);
  const notesById = useAtlasStore((s) => s.notesById);
  const setReadingMode = useAtlasStore((s) => s.setReadingMode);
  const selectNode = useAtlasStore((s) => s.selectNode);
  const focusNode = useAtlasStore((s) => s.focusNode);
  const toggleStar = useAtlasStore((s) => s.toggleStar);
  const setNodeStatus = useAtlasStore((s) => s.setNodeStatus);
  const setNodeNote = useAtlasStore((s) => s.setNodeNote);

  const [drawerWidth, setDrawerWidth] = useState<number>(() => loadDrawerWidth());
  const [isResizing, setIsResizing] = useState(false);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 640 : true,
  );

  useEffect(() => {
    const onResize = () => {
      setIsDesktop(window.innerWidth >= 640);
      setDrawerWidth((prev) => clampDrawerWidth(prev));
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && useAtlasStore.getState().selectedNodeId && !useAtlasStore.getState().searchOpen) {
        selectNode(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectNode]);

  const startResize = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDesktop) return;
    e.preventDefault();
    setIsResizing(true);
    const prevUserSelect = document.body.style.userSelect;
    document.body.style.userSelect = 'none';
    let latestWidth = drawerWidth;

    const onPointerMove = (moveEvent: PointerEvent) => {
      latestWidth = clampDrawerWidth(window.innerWidth - moveEvent.clientX - 12);
      setDrawerWidth(latestWidth);
    };

    const onPointerUp = () => {
      setIsResizing(false);
      document.body.style.userSelect = prevUserSelect;
      try {
        window.localStorage.setItem(DRAWER_WIDTH_KEY, String(latestWidth));
      } catch {
        // Ignore storage error
      }
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
    };

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
  };

  const toggleExpandedWidth = () => {
    const isWide = drawerWidth >= EXPANDED_DRAWER_WIDTH - 40;
    const target = isWide
      ? DEFAULT_DRAWER_WIDTH
      : clampDrawerWidth(Math.min(EXPANDED_DRAWER_WIDTH, Math.round(window.innerWidth * 0.68)));
    setDrawerWidth(target);
    try {
      window.localStorage.setItem(DRAWER_WIDTH_KEY, String(target));
    } catch {
      // Ignore storage error
    }
  };

  const concept = selectedNodeId ? NODE_MAP[selectedNodeId] : undefined;
  const meta = concept ? getPillarMeta(concept.pillarId) : undefined;
  const ancestors = concept ? getAncestors(concept.id) : [];

  // Gather both outgoing and incoming cross-links for display
  const relatedCrossLinks = concept
    ? (() => {
        const seen = new Set<string>();
        const list: { targetId: string; relation: string }[] = [];
        for (const l of concept.crossLinks) {
          if (seen.has(l.targetId)) continue;
          seen.add(l.targetId);
          list.push({ targetId: l.targetId, relation: t(l.relation, locale) });
        }
        for (const other of Object.values(NODE_MAP)) {
          if (other.id === concept.id) continue;
          for (const l of other.crossLinks) {
            if (l.targetId !== concept.id || seen.has(other.id)) continue;
            seen.add(other.id);
            list.push({ targetId: other.id, relation: t(l.relation, locale) });
          }
        }
        return list;
      })()
    : [];

  const isWide = drawerWidth >= EXPANDED_DRAWER_WIDTH - 40;

  return (
    <AnimatePresence>
      {concept && meta && (
        <motion.aside
          key="concept-drawer"
          initial={{ x: '100%', opacity: 0.4 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: '100%', opacity: 0.4 }}
          transition={{ type: 'spring', stiffness: 320, damping: 32 }}
          style={isDesktop ? { width: `${drawerWidth}px` } : undefined}
          className={[
            'fixed top-3 right-3 bottom-3 z-40 w-[calc(100%-1.5rem)] rounded-2xl bg-white/95 dark:bg-[#0f172a]/95 botanical:bg-[#f6ede0]/96 border border-slate-200 dark:border-slate-700/80 botanical:border-[#bfa688] shadow-2xl backdrop-blur-xl flex flex-col overflow-hidden',
            isResizing ? 'ring-2 ring-sky-500/40' : '',
          ].join(' ')}
        >
          {/* Left-edge Horizontal Resize Handle (Desktop) */}
          <div
            role="separator"
            aria-orientation="vertical"
            aria-label="Resize concept drawer"
            onPointerDown={startResize}
            className="hidden sm:flex items-center justify-center absolute left-0 top-0 bottom-0 w-3 -ml-1 cursor-col-resize z-50 group"
          >
            <div className="w-1 h-12 rounded-full bg-slate-300/70 dark:bg-slate-600/70 botanical:bg-[#9b8265]/65 group-hover:bg-sky-500 botanical:group-hover:bg-[#3f4637] transition-colors" />
          </div>

          {/* Sticky Header */}
          <div className="px-5 pt-4 pb-3 border-b border-slate-200 dark:border-slate-800 botanical:border-[#d9c7af] space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                {/* Ancestor Breadcrumb */}
                <div className="flex flex-wrap items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400">
                  {ancestors.map((anc, idx) => (
                    <span key={anc.id} className="inline-flex items-center gap-1">
                      {idx > 0 && <ChevronRight className="w-3 h-3 opacity-60" />}
                      <button
                        type="button"
                        onClick={() => focusNode(anc.id)}
                        className="hover:text-sky-600 dark:hover:text-sky-400 transition-colors cursor-pointer truncate max-w-[140px]"
                      >
                        {t(anc.title, locale)}
                      </button>
                    </span>
                  ))}
                </div>

                {/* Title */}
                <div className="mt-1.5 flex items-center gap-2.5">
                  <span className={`p-2 rounded-xl shrink-0 ${meta.softBgClass} ${meta.textClass}`}>
                    <PillarIcon name={meta.iconName} className="w-5 h-5" />
                  </span>
                  <h2 className="font-display font-bold text-lg leading-tight text-slate-900 dark:text-white botanical:text-[#2e241a]">
                    {t(concept.title, locale)}
                  </h2>
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  aria-label={isWide ? t(UI_TEXT.drawerRestoreTooltip, locale) : t(UI_TEXT.drawerExpandTooltip, locale)}
                  title={isWide ? t(UI_TEXT.drawerRestoreTooltip, locale) : t(UI_TEXT.drawerExpandTooltip, locale)}
                  onClick={toggleExpandedWidth}
                  className="hidden sm:inline-flex p-1.5 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  {isWide ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                </button>
                <button
                  type="button"
                  aria-label="Close drawer"
                  onClick={() => selectNode(null)}
                  className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Personalization Toolbar: Star + Learning Status */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => toggleStar(concept.id)}
                className={[
                  'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors cursor-pointer',
                  starredIds.has(concept.id)
                    ? 'bg-amber-500/15 border-amber-500/40 text-amber-600 dark:text-amber-300'
                    : 'bg-slate-100 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-amber-400',
                ].join(' ')}
              >
                <Star
                  className={`w-3.5 h-3.5 ${starredIds.has(concept.id) ? 'fill-amber-400 text-amber-400' : ''}`}
                />
                <span>
                  {starredIds.has(concept.id)
                    ? t(UI_TEXT.starredAction, locale)
                    : t(UI_TEXT.starAction, locale)}
                </span>
              </button>

              <div className="inline-flex items-center rounded-lg bg-slate-100 dark:bg-slate-800/90 p-0.5 text-[11px] font-semibold">
                {(
                  [
                    { id: 'none', label: UI_TEXT.statusNone, Icon: Circle, activeCls: 'bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200' },
                    { id: 'review', label: UI_TEXT.statusReview, Icon: Bookmark, activeCls: 'bg-amber-500/20 text-amber-700 dark:text-amber-300' },
                    { id: 'learned', label: UI_TEXT.statusLearned, Icon: CheckCircle2, activeCls: 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300' },
                  ] as const
                ).map(({ id, label, Icon, activeCls }) => {
                  const currentStatus = statusById[concept.id] ?? 'none';
                  const active = currentStatus === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setNodeStatus(concept.id, id)}
                      className={[
                        'inline-flex items-center gap-1 px-2 py-1 rounded-md transition-colors cursor-pointer',
                        active ? `${activeCls} shadow-sm` : 'text-slate-500 dark:text-slate-400',
                      ].join(' ')}
                    >
                      <Icon className="w-3 h-3" />
                      <span>{t(label, locale)}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Intuition vs Engineering Segmented Toggle */}
            <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800/90 botanical:bg-[#e8dac6] text-xs font-semibold">
              <button
                type="button"
                onClick={() => setReadingMode('intuition')}
                className={[
                  'inline-flex items-center justify-center gap-1.5 py-2 rounded-lg transition-all cursor-pointer',
                  readingMode === 'intuition'
                    ? 'bg-white dark:bg-slate-900 botanical:bg-[#3f4637] text-amber-600 dark:text-amber-300 botanical:text-[#f4ead8] shadow-sm'
                    : 'text-slate-500 dark:text-slate-400 botanical:text-[#62503d] hover:text-slate-800 dark:hover:text-slate-200',
                ].join(' ')}
              >
                <Lightbulb className="w-3.5 h-3.5" />
                <span>{t(UI_TEXT.intuitionTab, locale)}</span>
              </button>
              <button
                type="button"
                onClick={() => setReadingMode('engineering')}
                className={[
                  'inline-flex items-center justify-center gap-1.5 py-2 rounded-lg transition-all cursor-pointer',
                  readingMode === 'engineering'
                    ? 'bg-white dark:bg-slate-900 botanical:bg-[#3f4637] text-sky-600 dark:text-sky-300 botanical:text-[#f4ead8] shadow-sm'
                    : 'text-slate-500 dark:text-slate-400 botanical:text-[#62503d] hover:text-slate-800 dark:hover:text-slate-200',
                ].join(' ')}
              >
                <Wrench className="w-3.5 h-3.5" />
                <span>{t(UI_TEXT.engineeringTab, locale)}</span>
              </button>
            </div>
          </div>

          {/* Scrollable Body */}
          <div className="flex-1 overflow-y-auto atlas-scroll px-5 py-4 space-y-5">
            {readingMode === 'intuition' ? (
              <>
                {/* TL;DR Summary (Intuition Mode Only) */}
                <div
                  className="rounded-xl p-3.5 border text-sm leading-relaxed text-slate-800 dark:text-slate-100"
                  style={{
                    borderColor: `${meta.accentHex}40`,
                    backgroundColor: `${meta.accentHex}10`,
                  }}
                >
                  <div
                    className="text-[10px] font-bold uppercase tracking-wider mb-1"
                    style={{ color: meta.accentHex }}
                  >
                    {t(UI_TEXT.tldrLabel, locale)}
                  </div>
                  <RichText text={t(concept.shortSummary, locale)} />
                </div>

                {/* Multi-Paragraph Intuition Explanation */}
                <section className="space-y-3">
                  {renderParagraphs(t(concept.intuition.explanation, locale))}
                </section>

                {/* Everyday Analogy Card */}
                <section className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-bold text-amber-700 dark:text-amber-300">
                    <Lightbulb className="w-4 h-4 shrink-0" />
                    <span>
                      {t(UI_TEXT.analogyLabel, locale)}: {t(concept.intuition.analogy.title, locale)}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                    <RichText text={t(concept.intuition.analogy.story, locale)} />
                  </p>
                </section>

                {/* Embedded Interactive Visual / Simulator */}
                {concept.visual && (
                  <section className="space-y-2">
                    <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                      <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                      <span>{t(UI_TEXT.visualLabLabel, locale)}</span>
                    </div>
                    <VisualRenderer
                      visual={concept.visual}
                      locale={locale}
                      accentHex={meta.accentHex}
                    />
                  </section>
                )}

                {/* Real-World Tech Examples (Intuition Mode Only) */}
                {concept.examples.length > 0 && (
                  <section className="space-y-2.5">
                    <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                      <Layers className="w-3.5 h-3.5" />
                      <span>{t(UI_TEXT.examplesLabel, locale)}</span>
                    </div>
                    <div className="grid grid-cols-1 gap-2">
                      {concept.examples.map((ex) => (
                        <div
                          key={ex.name}
                          className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60 p-3"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-display font-bold text-xs text-slate-900 dark:text-white">
                              {ex.name}
                            </span>
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-slate-200/80 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                              {ex.category}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                            <RichText text={t(ex.usage, locale)} />
                          </p>
                          {ex.alternatives && ex.alternatives.length > 0 && (
                            <div className="mt-2.5 pt-2 border-t border-slate-200/80 dark:border-slate-800/90 space-y-1.5">
                              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                {t(UI_TEXT.alternativesLabel, locale)}
                              </div>
                              <ul className="space-y-1">
                                {ex.alternatives.map((alt) => (
                                  <li
                                    key={alt.name}
                                    className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5 text-[11px] leading-relaxed text-slate-600 dark:text-slate-300"
                                  >
                                    <span className="inline-flex items-center px-1.5 py-0.5 rounded-md font-semibold text-[10px] bg-slate-200/80 dark:bg-slate-800 text-slate-800 dark:text-slate-100 shrink-0">
                                      {alt.name}
                                    </span>
                                    <span>
                                      <RichText text={t(alt.note, locale)} />
                                    </span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {/* Prerequisites (Intuition Mode Only) */}
                {concept.prerequisites.length > 0 && (
                  <section className="space-y-2">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {t(UI_TEXT.prerequisitesLabel, locale)}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {concept.prerequisites.map((preId) => {
                        const preNode = NODE_MAP[preId];
                        if (!preNode) return null;
                        const preMeta = getPillarMeta(preNode.pillarId);
                        return (
                          <button
                            key={preId}
                            type="button"
                            onClick={() => focusNode(preId)}
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border transition-transform hover:scale-105 cursor-pointer ${preMeta.badgeClass}`}
                          >
                            <span>{t(preNode.title, locale)}</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                        );
                      })}
                    </div>
                  </section>
                )}
              </>
            ) : (
              <>
                {/* Engineering Deep Dive — Multi-Paragraph Step-by-Step Guide */}
                <section className="space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                    <Wrench className="w-3.5 h-3.5" />
                    <span>{t(UI_TEXT.deepDiveLabel, locale)}</span>
                  </div>
                  <div className="space-y-3">
                    {renderParagraphs(t(concept.engineering.explanation, locale))}
                  </div>
                </section>

                {/* Complexity / Metrics */}
                {concept.engineering.complexityOrMetrics && (
                  <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100/80 dark:bg-slate-800/80 px-3.5 py-2.5">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {t(UI_TEXT.metricsLabel, locale)}
                    </div>
                    <div className="mt-0.5 font-mono text-xs font-semibold text-slate-900 dark:text-sky-300">
                      {t(concept.engineering.complexityOrMetrics, locale)}
                    </div>
                  </div>
                )}

                {/* Engineering Decision Guide (Use When / Avoid When) */}
                {concept.engineering.whenToUse && (
                  <section className="space-y-2">
                    <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                      <Compass className="w-3.5 h-3.5 text-teal-500" />
                      <span>{t(UI_TEXT.whenToUseLabel, locale)}</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 space-y-1">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                          <span>{t(UI_TEXT.useWhenLabel, locale)}</span>
                        </div>
                        <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                          <RichText text={t(concept.engineering.whenToUse.useWhen, locale)} />
                        </p>
                      </div>
                      <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 space-y-1">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-amber-700 dark:text-amber-300">
                          <Ban className="w-3.5 h-3.5 shrink-0" />
                          <span>{t(UI_TEXT.avoidWhenLabel, locale)}</span>
                        </div>
                        <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                          <RichText text={t(concept.engineering.whenToUse.avoidWhen, locale)} />
                        </p>
                      </div>
                    </div>
                  </section>
                )}

                {/* Practical Code Snippet */}
                {concept.codeSnippet && (
                  <section className="rounded-xl border border-slate-200 dark:border-slate-700/80 overflow-hidden bg-slate-950 text-slate-100">
                    <div className="flex items-center justify-between px-3 py-2 bg-slate-900 border-b border-slate-800 text-[11px]">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-slate-200">
                        <Terminal className="w-3.5 h-3.5 text-emerald-400" />
                        <span>
                          {t(UI_TEXT.codeSnippetLabel, locale)}: {t(concept.codeSnippet.title, locale)}
                        </span>
                      </span>
                      <span className="px-1.5 py-0.5 rounded bg-slate-800 font-mono text-[10px] text-sky-300 uppercase">
                        {concept.codeSnippet.language}
                      </span>
                    </div>
                    <pre className="p-3 text-[11px] font-mono leading-relaxed overflow-x-auto text-emerald-300">
                      <code>{concept.codeSnippet.code}</code>
                    </pre>
                  </section>
                )}

                {/* Embedded Interactive Visual / Simulator */}
                {concept.visual && (
                  <section className="space-y-2">
                    <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                      <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                      <span>{t(UI_TEXT.visualLabLabel, locale)}</span>
                    </div>
                    <VisualRenderer
                      visual={concept.visual}
                      locale={locale}
                      accentHex={meta.accentHex}
                    />
                  </section>
                )}

                {/* Key Takeaways */}
                {concept.keyTakeaways && concept.keyTakeaways.length > 0 && (
                  <section className="rounded-xl border border-sky-500/30 bg-sky-500/5 dark:bg-sky-500/10 p-3.5 space-y-2">
                    <div className="text-xs font-bold uppercase tracking-wider text-sky-700 dark:text-sky-300">
                      {t(UI_TEXT.keyTakeawaysLabel, locale)}
                    </div>
                    <ul className="space-y-1.5">
                      {concept.keyTakeaways.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-200 leading-relaxed"
                        >
                          <Check className="w-3.5 h-3.5 text-sky-500 shrink-0 mt-0.5" />
                          <span>
                            <RichText text={t(item, locale)} />
                          </span>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}

                {/* Tradeoffs */}
                <div className="rounded-xl border border-indigo-500/30 bg-indigo-500/10 p-3.5 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-700 dark:text-indigo-300">
                    <Scale className="w-3.5 h-3.5" />
                    <span>{t(UI_TEXT.tradeoffsLabel, locale)}</span>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                    <RichText text={t(concept.engineering.tradeoffs, locale)} />
                  </p>
                </div>

                {/* Common Pitfall Warning */}
                <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-3.5 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-rose-700 dark:text-rose-300">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>{t(UI_TEXT.pitfallLabel, locale)}</span>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                    <RichText text={t(concept.engineering.pitfall, locale)} />
                  </p>
                </div>
              </>
            )}

            {/* Shared Footer Sections */}
            {relatedCrossLinks.length > 0 && (
              <section className="space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                  {t(UI_TEXT.relatedLinksLabel, locale)}
                </div>
                <div className="space-y-1.5">
                  {relatedCrossLinks.map((link) => {
                    const target = NODE_MAP[link.targetId];
                    if (!target) return null;
                    const targetMeta = getPillarMeta(target.pillarId);
                    return (
                      <button
                        key={link.targetId}
                        type="button"
                        onClick={() => focusNode(link.targetId)}
                        className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-amber-400/60 bg-slate-50/70 dark:bg-slate-900/60 text-left transition-colors cursor-pointer"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span
                              className="w-2 h-2 rounded-full shrink-0"
                              style={{ backgroundColor: targetMeta.accentHex }}
                            />
                            <span className="font-display font-semibold text-xs text-slate-900 dark:text-slate-100 truncate">
                              {t(target.title, locale)}
                            </span>
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate pl-3.5">
                            {link.relation}
                          </div>
                        </div>
                        <ArrowRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      </button>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Quick Check Intuition Quiz */}
            {QUIZ_MAP[concept.id] && (
              <QuickCheckCard
                quiz={QUIZ_MAP[concept.id]}
                locale={locale}
                currentStatus={statusById[concept.id] ?? 'none'}
                onMarkLearned={() => setNodeStatus(concept.id, 'learned')}
              />
            )}

            {/* Personal Note */}
            <section className="space-y-1.5 pb-2">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="concept-personal-note"
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400"
                >
                  <StickyNote className="w-3.5 h-3.5 text-sky-500" />
                  <span>{t(UI_TEXT.personalNoteLabel, locale)}</span>
                </label>
                {Boolean(notesById[concept.id]?.trim()) && (
                  <span className="text-[10px] font-medium text-emerald-600 dark:text-emerald-400">
                    ✓ {t(UI_TEXT.noteSavedBadge, locale)}
                  </span>
                )}
              </div>
              <textarea
                id="concept-personal-note"
                rows={3}
                value={notesById[concept.id] ?? ''}
                onChange={(e) => setNodeNote(concept.id, e.target.value)}
                placeholder={t(UI_TEXT.personalNotePlaceholder, locale)}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50/80 dark:bg-slate-900/70 px-3 py-2 text-xs text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/40 resize-y"
              />
            </section>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
