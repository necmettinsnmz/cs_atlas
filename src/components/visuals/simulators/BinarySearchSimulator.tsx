import { useState } from 'react';
import { RotateCcw, StepForward } from 'lucide-react';
import type { Locale } from '../../../types/atlas';

const SORTED_ARRAY = [4, 9, 13, 18, 23, 29, 34, 41, 47, 55, 62, 71, 79, 88, 95];

interface BinarySearchSimulatorProps {
  locale: Locale;
}

export function BinarySearchSimulator({ locale }: BinarySearchSimulatorProps) {
  const [target, setTarget] = useState(71);
  const [step, setStep] = useState(0);

  // Compute states deterministically at current step
  const linearIdx = Math.min(step, SORTED_ARRAY.length - 1);
  const linearFoundAt = SORTED_ARRAY.indexOf(target);
  const linearDone = linearFoundAt !== -1 && step >= linearFoundAt;

  let left = 0;
  let right = SORTED_ARRAY.length - 1;
  let mid = Math.floor((left + right) / 2);
  let binarySteps = 0;
  let binaryFound = false;

  for (let s = 0; s <= step; s++) {
    if (left > right) break;
    mid = Math.floor((left + right) / 2);
    binarySteps = s + 1;
    if (SORTED_ARRAY[mid] === target) {
      binaryFound = true;
      break;
    }
    if (s < step) {
      if (SORTED_ARRAY[mid] < target) {
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }
  }

  const allDone = linearDone && binaryFound;

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50/80 dark:bg-slate-900/70 p-3.5 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs">
          <span className="font-semibold text-slate-700 dark:text-slate-200">
            {locale === 'tr' ? 'Hedef Sayı:' : 'Target:'}
          </span>
          <select
            value={target}
            onChange={(e) => {
              setTarget(Number(e.target.value));
              setStep(0);
            }}
            className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-2 py-1 font-mono text-xs text-slate-900 dark:text-slate-100"
          >
            {SORTED_ARRAY.map((val) => (
              <option key={val} value={val}>
                {val}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={allDone}
            onClick={() => setStep((s) => s + 1)}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500 text-slate-950 disabled:opacity-40 cursor-pointer"
          >
            <StepForward className="w-3.5 h-3.5" />
            <span>{locale === 'tr' ? '1 Adım İlerle' : 'Next Step'}</span>
          </button>
          <button
            type="button"
            onClick={() => setStep(0)}
            className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Binary Search Row */}
      <div className="space-y-1">
        <div className="flex justify-between text-[11px] font-semibold">
          <span className="text-emerald-600 dark:text-emerald-400">
            Binary Search — O(log n)
          </span>
          <span className="font-mono text-slate-500 dark:text-slate-400">
            {binarySteps} {locale === 'tr' ? 'adım' : 'steps'}{' '}
            {binaryFound ? (locale === 'tr' ? '✓ Bulundu' : '✓ Found') : ''}
          </span>
        </div>
        <div
          className="grid gap-1"
          style={{ gridTemplateColumns: 'repeat(15, minmax(0, 1fr))' }}
        >
          {SORTED_ARRAY.map((num, idx) => {
            const inRange = idx >= left && idx <= right;
            const isMid = idx === mid;
            return (
              <div
                key={num}
                className={[
                  'py-1.5 rounded text-center font-mono text-[10px] font-semibold border transition-all',
                  isMid && binaryFound
                    ? 'bg-emerald-500 text-slate-950 border-emerald-400 scale-105'
                    : isMid
                      ? 'bg-sky-500 text-slate-950 border-sky-400'
                      : inRange
                        ? 'bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-600 text-slate-800 dark:text-slate-100'
                        : 'bg-slate-200/50 dark:bg-slate-900/40 border-transparent text-slate-400 opacity-35',
                ].join(' ')}
              >
                {num}
              </div>
            );
          })}
        </div>
      </div>

      {/* Linear Search Row */}
      <div className="space-y-1">
        <div className="flex justify-between text-[11px] font-semibold">
          <span className="text-rose-600 dark:text-rose-400">
            Linear Search — O(n)
          </span>
          <span className="font-mono text-slate-500 dark:text-slate-400">
            {Math.min(step + 1, linearFoundAt + 1)} {locale === 'tr' ? 'adım' : 'steps'}{' '}
            {linearDone ? (locale === 'tr' ? '✓ Bulundu' : '✓ Found') : ''}
          </span>
        </div>
        <div
          className="grid gap-1"
          style={{ gridTemplateColumns: 'repeat(15, minmax(0, 1fr))' }}
        >
          {SORTED_ARRAY.map((num, idx) => {
            const checkedLimit = Math.min(linearIdx, linearFoundAt);
            const isCurrent = idx === checkedLimit;
            const isPast = idx < checkedLimit;
            return (
              <div
                key={num}
                className={[
                  'py-1.5 rounded text-center font-mono text-[10px] font-semibold border transition-all',
                  isCurrent && linearDone
                    ? 'bg-emerald-500 text-slate-950 border-emerald-400'
                    : isCurrent
                      ? 'bg-rose-500 text-white border-rose-400'
                      : isPast
                        ? 'bg-rose-500/15 border-rose-500/30 text-rose-400'
                        : 'bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300',
                ].join(' ')}
              >
                {num}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
