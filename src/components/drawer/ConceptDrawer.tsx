import { useEffect } from 'react';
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
} from 'lucide-react';
import { NODE_MAP, getAncestors } from '../../data';
import { getPillarMeta } from '../../lib/pillars';
import { t, UI_TEXT } from '../../lib/i18n';
import { useAtlasStore } from '../../store/useAtlasStore';
import { PillarIcon } from '../canvas/PillarIcon';
import { VisualRenderer } from '../visuals/VisualRenderer';
import { RichText } from '../common/RichText';

export function ConceptDrawer() {
  const selectedNodeId = useAtlasStore((s) => s.selectedNodeId);
  const locale = useAtlasStore((s) => s.locale);
  const readingMode = useAtlasStore((s) => s.readingMode);
  const setReadingMode = useAtlasStore((s) => s.setReadingMode);
  const selectNode = useAtlasStore((s) => s.selectNode);
  const focusNode = useAtlasStore((s) => s.focusNode);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && useAtlasStore.getState().selectedNodeId && !useAtlasStore.getState().searchOpen) {
        selectNode(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectNode]);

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

  return (
    <AnimatePresence>
      {concept && meta && (
        <motion.aside
          key="concept-drawer"
          initial={{ x: '100%', opacity: 0.4 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: '100%', opacity: 0.4 }}
          transition={{ type: 'spring', stiffness: 320, damping: 32 }}
          className="fixed top-3 right-3 bottom-3 z-40 w-[calc(100%-1.5rem)] sm:w-[500px] lg:w-[540px] rounded-2xl bg-white/95 dark:bg-[#0f172a]/95 border border-slate-200 dark:border-slate-700/80 shadow-2xl backdrop-blur-xl flex flex-col overflow-hidden"
        >
          {/* Sticky Header */}
          <div className="px-5 pt-4 pb-3 border-b border-slate-200 dark:border-slate-800 space-y-3">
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
                  <h2 className="font-display font-bold text-lg leading-tight text-slate-900 dark:text-white">
                    {t(concept.title, locale)}
                  </h2>
                </div>
              </div>

              <button
                type="button"
                aria-label="Close drawer"
                onClick={() => selectNode(null)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Intuition vs Engineering Segmented Toggle */}
            <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800/90 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setReadingMode('intuition')}
                className={[
                  'inline-flex items-center justify-center gap-1.5 py-2 rounded-lg transition-all cursor-pointer',
                  readingMode === 'intuition'
                    ? 'bg-white dark:bg-slate-900 text-amber-600 dark:text-amber-300 shadow-sm'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200',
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
                    ? 'bg-white dark:bg-slate-900 text-sky-600 dark:text-sky-300 shadow-sm'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200',
                ].join(' ')}
              >
                <Wrench className="w-3.5 h-3.5" />
                <span>{t(UI_TEXT.engineeringTab, locale)}</span>
              </button>
            </div>
          </div>

          {/* Scrollable Body */}
          <div className="flex-1 overflow-y-auto atlas-scroll px-5 py-4 space-y-5">
            {/* TL;DR Summary */}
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

            {readingMode === 'intuition' ? (
              <>
                {/* Intuition Explanation */}
                <section className="space-y-2">
                  <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                    <RichText text={t(concept.intuition.explanation, locale)} />
                  </p>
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
              </>
            ) : (
              <>
                {/* Engineering Deep Dive */}
                <section className="space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                    <Wrench className="w-3.5 h-3.5" />
                    <span>{t(UI_TEXT.deepDiveLabel, locale)}</span>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                    <RichText text={t(concept.engineering.explanation, locale)} />
                  </p>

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
                </section>
              </>
            )}

            {/* Embedded Interactive Visual / Simulator */}
            {concept.visual && (
              <section className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                    <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                    <span>{t(UI_TEXT.visualLabLabel, locale)}</span>
                  </div>
                </div>
                <VisualRenderer
                  visual={concept.visual}
                  locale={locale}
                  accentHex={meta.accentHex}
                />
              </section>
            )}

            {/* Real-World Tech Examples */}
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
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Prerequisites */}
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

            {/* Cross-Links (X-Ray Relations) */}
            {relatedCrossLinks.length > 0 && (
              <section className="space-y-2 pb-2">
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
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
