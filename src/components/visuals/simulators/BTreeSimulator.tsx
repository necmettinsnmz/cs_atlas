import { useState } from 'react';
import { Search, RotateCcw } from 'lucide-react';
import type { Locale } from '../../../types/atlas';

interface BTreeSimulatorProps {
  locale: Locale;
}

const LEAVES = [
  { id: 'leaf-0', range: '< 30', keys: [10, 18, 25] },
  { id: 'leaf-1', range: '30 – 59', keys: [30, 42, 55] },
  { id: 'leaf-2', range: '>= 60', keys: [60, 74, 88, 95] },
];

const ALL_KEYS = LEAVES.flatMap((l) => l.keys);

export function BTreeSimulator({ locale }: BTreeSimulatorProps) {
  const [target, setTarget] = useState(74);
  const [stage, setStage] = useState<'idle' | 'root' | 'leaf'>('idle');

  const leafIdx = target < 30 ? 0 : target < 60 ? 1 : 2;
  const targetLeaf = LEAVES[leafIdx];
  const fullScanCount = ALL_KEYS.indexOf(target) + 1;

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50/80 dark:bg-slate-900/70 p-3.5 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs">
          <span className="font-semibold text-slate-700 dark:text-slate-200">
            {locale === 'tr' ? 'Aranan ID:' : 'Lookup Key:'}
          </span>
          <select
            value={target}
            onChange={(e) => {
              setTarget(Number(e.target.value));
              setStage('idle');
            }}
            className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-2 py-1 font-mono text-xs text-slate-900 dark:text-slate-100"
          >
            {ALL_KEYS.map((k) => (
              <option key={k} value={k}>
                {k}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() =>
              setStage((s) => (s === 'idle' ? 'root' : s === 'root' ? 'leaf' : 'root'))
            }
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-indigo-500 text-white cursor-pointer"
          >
            <Search className="w-3.5 h-3.5" />
            <span>
              {stage === 'idle'
                ? locale === 'tr'
                  ? '1. Kökten Başla'
                  : '1. Check Root'
                : stage === 'root'
                  ? locale === 'tr'
                    ? '2. Yaprağa İn'
                    : '2. Jump to Leaf'
                  : locale === 'tr'
                    ? 'Tekrar Ara'
                    : 'Search Again'}
            </span>
          </button>
          <button
            type="button"
            onClick={() => setStage('idle')}
            className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Root Node */}
      <div className="flex flex-col items-center space-y-2.5 py-1">
        <div
          className={[
            'px-3.5 py-2 rounded-xl border text-xs font-mono font-bold transition-all',
            stage === 'root' || stage === 'leaf'
              ? 'border-indigo-500 bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 shadow-sm'
              : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200',
          ].join(' ')}
        >
          Root Page: [ 30 | 60 ]
        </div>

        <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
          {stage === 'idle'
            ? locale === 'tr'
              ? 'Kök sayfa yönlendiricisi 2 adımla doğru yaprağı seçer.'
              : 'Root page routes directly to the target leaf.'
            : `${target} ${target < 30 ? '< 30' : target < 60 ? '∈ [30, 60)' : '>= 60'} → ${targetLeaf.range}`}
        </div>

        {/* Linked Leaf Pages */}
        <div className="grid grid-cols-3 gap-2 w-full">
          {LEAVES.map((leaf, idx) => {
            const isTargetLeaf = stage === 'leaf' && idx === leafIdx;
            return (
              <div
                key={leaf.id}
                className={[
                  'rounded-lg border p-2 text-center transition-all',
                  isTargetLeaf
                    ? 'border-emerald-500 bg-emerald-500/15 shadow-sm scale-[1.03]'
                    : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/80 opacity-80',
                ].join(' ')}
              >
                <div className="text-[10px] font-semibold text-slate-400 mb-1">
                  Leaf {idx + 1} {idx < 2 ? '→' : ''}
                </div>
                <div className="flex flex-wrap justify-center gap-1">
                  {leaf.keys.map((k) => (
                    <span
                      key={k}
                      className={[
                        'px-1.5 py-0.5 rounded font-mono text-[10px] font-bold',
                        isTargetLeaf && k === target
                          ? 'bg-emerald-500 text-slate-950'
                          : 'bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300',
                      ].join(' ')}
                    >
                      {k}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex items-center justify-between rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-[11px]">
        <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
          B+Tree: 2 {locale === 'tr' ? 'sayfa sıçraması' : 'page hops'}
        </span>
        <span className="text-slate-500 dark:text-slate-400">
          Full Table Scan: {fullScanCount} {locale === 'tr' ? 'satır tarama' : 'rows scanned'}
        </span>
      </div>
    </div>
  );
}
