import { useState } from 'react';
import { GitCommit, GitMerge, GitBranch, RotateCcw } from 'lucide-react';
import type { Locale } from '../../../types/atlas';

interface GitDagSimulatorProps {
  locale: Locale;
}

type DagMode = 'diverged' | 'merged' | 'rebased';

export function GitDagSimulator({ locale }: GitDagSimulatorProps) {
  const [mode, setMode] = useState<DagMode>('diverged');
  const [extraMain, setExtraMain] = useState(false);

  const reset = () => {
    setMode('diverged');
    setExtraMain(false);
  };

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50/80 dark:bg-slate-900/70 p-3.5 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-1.5">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            disabled={extraMain}
            onClick={() => {
              setExtraMain(true);
              setMode('diverged');
            }}
            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/30 disabled:opacity-40 cursor-pointer"
          >
            <GitCommit className="w-3.5 h-3.5" />
            <span>+main C3</span>
          </button>
          <button
            type="button"
            onClick={() => setMode('merged')}
            className={[
              'inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold cursor-pointer border',
              mode === 'merged'
                ? 'bg-emerald-500 text-slate-950 border-emerald-400'
                : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
            ].join(' ')}
          >
            <GitMerge className="w-3.5 h-3.5" />
            <span>Merge</span>
          </button>
          <button
            type="button"
            onClick={() => setMode('rebased')}
            className={[
              'inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold cursor-pointer border',
              mode === 'rebased'
                ? 'bg-violet-500 text-white border-violet-400'
                : 'bg-violet-500/15 text-violet-700 dark:text-violet-300 border-violet-500/30',
            ].join(' ')}
          >
            <GitBranch className="w-3.5 h-3.5" />
            <span>Rebase</span>
          </button>
        </div>
        <button
          type="button"
          onClick={reset}
          className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Commit DAG SVG */}
      <div className="rounded-lg bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 p-2 overflow-x-auto">
        <svg viewBox="0 0 420 115" className="w-full h-28">
          {/* Base main commits C1 -> C2 (-> C3) */}
          <line x1="40" y1="36" x2="120" y2="36" stroke="#38bdf8" strokeWidth="2.5" />
          {(extraMain || mode !== 'diverged') && (
            <line x1="120" y1="36" x2="200" y2="36" stroke="#38bdf8" strokeWidth="2.5" />
          )}

          {mode !== 'rebased' && (
            <>
              <path d="M 120 36 C 145 36, 155 82, 180 82" fill="none" stroke="#a855f7" strokeWidth="2.5" />
              <line x1="180" y1="82" x2="250" y2="82" stroke="#a855f7" strokeWidth="2.5" />
            </>
          )}

          {mode === 'merged' && (
            <>
              <line x1="200" y1="36" x2="320" y2="36" stroke="#10b981" strokeWidth="2.5" />
              <path d="M 250 82 C 285 82, 290 36, 320 36" fill="none" stroke="#10b981" strokeWidth="2.5" />
              <circle cx="320" cy="36" r="13" fill="#10b981" />
              <text x="320" y="40" textAnchor="middle" fill="#020617" fontSize="10" fontWeight="bold">
                M1
              </text>
              <text x="320" y="15" textAnchor="middle" fill="#10b981" fontSize="9" fontWeight="bold">
                main (HEAD)
              </text>
            </>
          )}

          {mode === 'rebased' && (
            <>
              <line x1="200" y1="36" x2="275" y2="36" stroke="#a855f7" strokeWidth="2.5" />
              <line x1="275" y1="36" x2="350" y2="36" stroke="#a855f7" strokeWidth="2.5" />
              <circle cx="275" cy="36" r="13" fill="#a855f7" />
              <text x="275" y="40" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="bold">
                F1&apos;
              </text>
              <circle cx="350" cy="36" r="13" fill="#a855f7" />
              <text x="350" y="40" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="bold">
                F2&apos;
              </text>
              <text x="350" y="15" textAnchor="middle" fill="#c084fc" fontSize="9" fontWeight="bold">
                feature (linear!)
              </text>
            </>
          )}

          {/* C1, C2 */}
          <circle cx="40" cy="36" r="13" fill="#0284c7" />
          <text x="40" y="40" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="bold">C1</text>

          <circle cx="120" cy="36" r="13" fill="#0284c7" />
          <text x="120" y="40" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="bold">C2</text>

          {(extraMain || mode !== 'diverged') && (
            <>
              <circle cx="200" cy="36" r="13" fill="#0284c7" />
              <text x="200" y="40" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="bold">C3</text>
            </>
          )}

          {mode !== 'rebased' && (
            <>
              <circle cx="180" cy="82" r="12" fill="#9333ea" />
              <text x="180" y="86" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="bold">F1</text>
              <circle cx="250" cy="82" r="12" fill="#9333ea" />
              <text x="250" y="86" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="bold">F2</text>
            </>
          )}
        </svg>
      </div>

      <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
        {mode === 'diverged' &&
          (locale === 'tr'
            ? '`main` ve `feature` dalları `C2`den ayrıldı. Merge veya Rebase seçerek DAG farkını gör.'
            : '`main` and `feature` diverged from `C2`. Click Merge or Rebase to see how the DAG updates.')}
        {mode === 'merged' &&
          (locale === 'tr'
            ? 'Merge: İki ebeveynli `M1` commit’i oluşturuldu; eski `F1/F2` hash’leri hiç değişmedi.'
            : 'Merge: Created two-parent commit `M1`; original `F1/F2` commit hashes remain untouched.')}
        {mode === 'rebased' &&
          (locale === 'tr'
            ? 'Rebase: `F1` ve `F2`, `C3`ün ucuna yeni hash’lerle (`F1\'`, `F2\'`) taşındı -> düz tarihçe!'
            : 'Rebase: Replayed `F1/F2` onto `C3` with brand-new hashes (`F1\'`, `F2\'`) -> clean linear history!')}
      </p>
    </div>
  );
}
