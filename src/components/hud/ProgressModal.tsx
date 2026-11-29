import { useEffect, useRef, useState } from 'react';
import {
  X,
  Star,
  CheckCircle2,
  Bookmark,
  StickyNote,
  Download,
  Upload,
  Trash2,
  ArrowRight,
} from 'lucide-react';
import { ALL_NODES, NODE_MAP } from '../../data';
import { getPillarMeta } from '../../lib/pillars';
import { t, UI_TEXT } from '../../lib/i18n';
import { useAtlasStore } from '../../store/useAtlasStore';
import { PillarIcon } from '../canvas/PillarIcon';

type BucketTab = 'starred' | 'review' | 'learned' | 'notes';

export function ProgressModal() {
  const progressOpen = useAtlasStore((s) => s.progressOpen);
  const locale = useAtlasStore((s) => s.locale);
  const starredIds = useAtlasStore((s) => s.starredIds);
  const statusById = useAtlasStore((s) => s.statusById);
  const notesById = useAtlasStore((s) => s.notesById);
  const setProgressOpen = useAtlasStore((s) => s.setProgressOpen);
  const focusNode = useAtlasStore((s) => s.focusNode);
  const exportProgressJson = useAtlasStore((s) => s.exportProgressJson);
  const importProgressJson = useAtlasStore((s) => s.importProgressJson);
  const resetProgress = useAtlasStore((s) => s.resetProgress);

  const [tab, setTab] = useState<BucketTab>('starred');
  const [confirmReset, setConfirmReset] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!progressOpen) return;
    setConfirmReset(false);
    setFeedback(null);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setProgressOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [progressOpen, setProgressOpen]);

  if (!progressOpen) return null;

  const trackableNodes = ALL_NODES.filter((n) => n.depth >= 1);
  const learnedCount = trackableNodes.filter((n) => statusById[n.id] === 'learned').length;
  const overallPct = Math.round((learnedCount / trackableNodes.length) * 100);
  const pillars = ALL_NODES.filter((n) => n.depth === 1);

  const starredList = Array.from(starredIds)
    .map((id) => NODE_MAP[id])
    .filter(Boolean);
  const reviewList = trackableNodes.filter((n) => statusById[n.id] === 'review');
  const learnedList = trackableNodes.filter((n) => statusById[n.id] === 'learned');
  const notesList = Object.entries(notesById)
    .filter(([, text]) => text.trim().length > 0)
    .map(([id, text]) => ({ node: NODE_MAP[id], text }))
    .filter((item) => Boolean(item.node));

  const handleExport = () => {
    const json = exportProgressJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cs-atlas-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const result = importProgressJson(text);
    setFeedback({
      ok: result.ok,
      text: result.ok ? t(UI_TEXT.importSuccessMsg, locale) : t(UI_TEXT.importErrorMsg, locale),
    });
    e.target.value = '';
  };

  const activeItems =
    tab === 'starred'
      ? starredList
      : tab === 'review'
        ? reviewList
        : tab === 'learned'
          ? learnedList
          : [];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm"
      onClick={() => setProgressOpen(false)}
    >
      <div
        className="w-full max-w-2xl max-h-[88vh] rounded-2xl bg-white dark:bg-[#11192c] botanical:bg-[#f6ede0] border border-slate-200 dark:border-slate-700 botanical:border-[#bfa688] shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
          <div>
            <h2 className="font-display font-bold text-base text-slate-900 dark:text-white">
              {t(UI_TEXT.progressModalTitle, locale)}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setProgressOpen(false)}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto atlas-scroll p-5 space-y-5">
          {/* Overall Progress */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/60 p-4 space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="text-slate-700 dark:text-slate-200">
                {t(UI_TEXT.overallProgress, locale)}
              </span>
              <span className="font-mono text-emerald-600 dark:text-emerald-400">
                {learnedCount} / {trackableNodes.length} ({overallPct}%)
              </span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-sky-500 to-emerald-400 transition-all duration-300"
                style={{ width: `${overallPct}%` }}
              />
            </div>

            {/* 8 Pillar Breakdown */}
            <div className="pt-2">
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                {t(UI_TEXT.byPillarProgress, locale)}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {pillars.map((pillar) => {
                  const pillarNodes = trackableNodes.filter((n) => n.pillarId === pillar.id);
                  const done = pillarNodes.filter((n) => statusById[n.id] === 'learned').length;
                  const pct = Math.round((done / pillarNodes.length) * 100);
                  const meta = getPillarMeta(pillar.pillarId);
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      onClick={() => focusNode(pillar.id)}
                      className="text-left rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 hover:border-slate-300 dark:hover:border-slate-700 p-2.5 space-y-1.5 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center justify-between gap-2 text-[11px]">
                        <span className="font-semibold text-slate-800 dark:text-slate-100 truncate">
                          {t(pillar.title, locale)}
                        </span>
                        <span className="font-mono text-slate-500 shrink-0">
                          {done}/{pillarNodes.length}
                        </span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{ width: `${pct}%`, backgroundColor: meta.accentHex }}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Filter Tabs */}
          <div className="space-y-2.5">
            <div className="grid grid-cols-4 gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setTab('starred')}
                className={[
                  'inline-flex items-center justify-center gap-1 py-1.5 rounded-lg cursor-pointer',
                  tab === 'starred'
                    ? 'bg-white dark:bg-slate-700 text-amber-600 dark:text-amber-300 shadow-sm'
                    : 'text-slate-500',
                ].join(' ')}
              >
                <Star className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{t(UI_TEXT.tabStarred, locale)}</span>
                <span className="font-mono text-[10px]">({starredList.length})</span>
              </button>
              <button
                type="button"
                onClick={() => setTab('review')}
                className={[
                  'inline-flex items-center justify-center gap-1 py-1.5 rounded-lg cursor-pointer',
                  tab === 'review'
                    ? 'bg-white dark:bg-slate-700 text-amber-600 dark:text-amber-300 shadow-sm'
                    : 'text-slate-500',
                ].join(' ')}
              >
                <Bookmark className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{t(UI_TEXT.tabReview, locale)}</span>
                <span className="font-mono text-[10px]">({reviewList.length})</span>
              </button>
              <button
                type="button"
                onClick={() => setTab('learned')}
                className={[
                  'inline-flex items-center justify-center gap-1 py-1.5 rounded-lg cursor-pointer',
                  tab === 'learned'
                    ? 'bg-white dark:bg-slate-700 text-emerald-600 dark:text-emerald-300 shadow-sm'
                    : 'text-slate-500',
                ].join(' ')}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{t(UI_TEXT.tabLearned, locale)}</span>
                <span className="font-mono text-[10px]">({learnedList.length})</span>
              </button>
              <button
                type="button"
                onClick={() => setTab('notes')}
                className={[
                  'inline-flex items-center justify-center gap-1 py-1.5 rounded-lg cursor-pointer',
                  tab === 'notes'
                    ? 'bg-white dark:bg-slate-700 text-sky-600 dark:text-sky-300 shadow-sm'
                    : 'text-slate-500',
                ].join(' ')}
              >
                <StickyNote className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{t(UI_TEXT.tabNotes, locale)}</span>
                <span className="font-mono text-[10px]">({notesList.length})</span>
              </button>
            </div>

            {tab !== 'notes' ? (
              activeItems.length === 0 ? (
                <div className="py-8 text-center text-xs text-slate-500 dark:text-slate-400">
                  {t(UI_TEXT.emptyBucket, locale)}
                </div>
              ) : (
                <div className="space-y-1.5">
                  {activeItems.map((node) => {
                    const meta = getPillarMeta(node.pillarId);
                    return (
                      <button
                        key={node.id}
                        type="button"
                        onClick={() => focusNode(node.id)}
                        className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/60 text-left cursor-pointer"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span className={`p-1.5 rounded-lg ${meta.softBgClass} ${meta.textClass}`}>
                            <PillarIcon name={meta.iconName} className="w-3.5 h-3.5" />
                          </span>
                          <span className="font-display font-semibold text-xs text-slate-900 dark:text-slate-100 truncate">
                            {t(node.title, locale)}
                          </span>
                        </div>
                        <ArrowRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      </button>
                    );
                  })}
                </div>
              )
            ) : notesList.length === 0 ? (
              <div className="py-8 text-center text-xs text-slate-500 dark:text-slate-400">
                {t(UI_TEXT.emptyBucket, locale)}
              </div>
            ) : (
              <div className="space-y-2">
                {notesList.map(({ node, text }) => {
                  const meta = getPillarMeta(node.pillarId);
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => focusNode(node.id)}
                      className="w-full text-left rounded-xl border border-slate-200 dark:border-slate-800 hover:border-sky-400/50 bg-slate-50/70 dark:bg-slate-900/50 p-3 space-y-1 cursor-pointer"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className={`font-display font-bold text-xs ${meta.textClass}`}>
                          {t(node.title, locale)}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-3 whitespace-pre-wrap">
                        {text}
                      </p>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Footer Actions: Export / Import / Reset */}
        <div className="px-5 py-3 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 bg-slate-50/80 dark:bg-slate-900/80">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleExport}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-900 text-white dark:bg-sky-500 dark:text-slate-950 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{t(UI_TEXT.exportJsonBtn, locale)}</span>
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              onChange={handleImportFile}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>{t(UI_TEXT.importJsonBtn, locale)}</span>
            </button>

            {feedback && (
              <span
                className={`text-xs font-medium ${
                  feedback.ok ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-500'
                }`}
              >
                {feedback.text}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              if (!confirmReset) {
                setConfirmReset(true);
                return;
              }
              resetProgress();
              setConfirmReset(false);
            }}
            className={[
              'inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold cursor-pointer transition-colors',
              confirmReset
                ? 'bg-rose-500 text-white'
                : 'text-rose-600 dark:text-rose-400 hover:bg-rose-500/10',
            ].join(' ')}
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>
              {confirmReset ? t(UI_TEXT.confirmResetBtn, locale) : t(UI_TEXT.resetProgressBtn, locale)}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
