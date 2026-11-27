import { useState } from 'react';
import { Lock, AlertOctagon, CheckCircle2, RotateCcw, StepForward } from 'lucide-react';
import type { Locale } from '../../../types/atlas';

interface DeadlockSimulatorProps {
  locale: Locale;
}

export function DeadlockSimulator({ locale }: DeadlockSimulatorProps) {
  const [ordered, setOrdered] = useState(false);
  const [tick, setTick] = useState<0 | 1 | 2 | 3>(0);

  const reset = () => setTick(0);

  // Unordered: A takes Lock1, B takes Lock2 -> Circular Wait Deadlock at tick 2
  // Ordered: A takes Lock1, B waits for Lock1 -> A finishes Lock1+Lock2 -> B finishes cleanly
  const lock1Holder =
    tick === 0 ? null : !ordered ? 'A' : tick <= 2 ? 'A' : 'B';
  const lock2Holder =
    tick === 0 ? null : !ordered ? 'B' : tick === 2 ? 'A' : tick === 3 ? 'B' : null;

  const isDeadlocked = !ordered && tick >= 2;
  const isComplete = ordered && tick === 3;

  const statusText = (() => {
    if (tick === 0) {
      return locale === 'tr'
        ? 'Thread A ve Thread B hem Lock 1 hem Lock 2’ye ihtiyaç duyuyor.'
        : 'Thread A and Thread B both need Lock 1 and Lock 2.';
    }
    if (!ordered) {
      if (tick === 1) {
        return locale === 'tr'
          ? 'Adım 1: Thread A -> Lock 1 aldı. Thread B -> Lock 2 aldı.'
          : 'Tick 1: Thread A grabs Lock 1; Thread B grabs Lock 2.';
      }
      return locale === 'tr'
        ? 'DEADLOCK! A, Lock 2’yi; B, Lock 1’i bekliyor — ikisi de sonsuza dek dondu!'
        : 'DEADLOCK! A waits on Lock 2 while B waits on Lock 1 — frozen forever!';
    }
    if (tick === 1) {
      return locale === 'tr'
        ? 'Sabit Sıra (1 → 2): A, Lock 1’i aldı; B de önce Lock 1’i bekler (Lock 2’yi kilitlemez!).'
        : 'Ordered (1 → 2): A grabs Lock 1; B waits on Lock 1 instead of grabbing Lock 2.';
    }
    if (tick === 2) {
      return locale === 'tr'
        ? 'Adım 2: A, Lock 2’yi de aldı, işini bitirdi ve kilitleri bıraktı.'
        : 'Tick 2: A acquires Lock 2, completes safely, and releases both locks.';
    }
    return locale === 'tr'
      ? 'TAMAMLANDI ✓ Thread B sırayla Lock 1 ve Lock 2’yi alıp kilitlenmeden bitti!'
      : 'COMPLETE ✓ Thread B acquires Lock 1 & Lock 2 with zero deadlock!';
  })();

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50/80 dark:bg-slate-900/70 p-3.5 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex rounded-lg bg-slate-200/80 dark:bg-slate-800 p-0.5 text-[11px] font-semibold">
          <button
            type="button"
            onClick={() => {
              setOrdered(false);
              setTick(0);
            }}
            className={[
              'px-2 py-1 rounded-md cursor-pointer transition-colors',
              !ordered
                ? 'bg-white dark:bg-slate-700 text-rose-600 dark:text-rose-300 shadow-sm'
                : 'text-slate-500',
            ].join(' ')}
          >
            {locale === 'tr' ? 'Sırasız (Deadlock)' : 'Unordered'}
          </button>
          <button
            type="button"
            onClick={() => {
              setOrdered(true);
              setTick(0);
            }}
            className={[
              'px-2 py-1 rounded-md cursor-pointer transition-colors',
              ordered
                ? 'bg-white dark:bg-slate-700 text-emerald-600 dark:text-emerald-300 shadow-sm'
                : 'text-slate-500',
            ].join(' ')}
          >
            {locale === 'tr' ? 'Sabit Sıra 1→2' : 'Lock Order 1→2'}
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={isDeadlocked || isComplete}
            onClick={() => setTick((t) => (t < 3 ? ((t + 1) as 0 | 1 | 2 | 3) : 3))}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-rose-500 text-white disabled:opacity-40 cursor-pointer"
          >
            <StepForward className="w-3.5 h-3.5" />
            <span>{locale === 'tr' ? 'Adım İlerle' : 'Step'}</span>
          </button>
          <button
            type="button"
            onClick={reset}
            className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/80 p-2.5 text-xs space-y-1">
          <div className="font-bold text-sky-600 dark:text-sky-400">Thread A</div>
          <div className="text-[11px] font-mono text-slate-500">
            {ordered ? 'lock(1) -> lock(2)' : 'lock(1) -> lock(2)'}
          </div>
          <div className="text-[11px] font-semibold text-slate-700 dark:text-slate-200">
            {isDeadlocked
              ? locale === 'tr'
                ? '⏳ Lock 2 bekliyor'
                : '⏳ Waiting Lock 2'
              : ordered && tick >= 2
                ? '✓ Done'
                : tick === 1
                  ? '🔒 Lock 1'
                  : 'Idle'}
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/80 p-2.5 text-xs space-y-1">
          <div className="font-bold text-violet-600 dark:text-violet-400">Thread B</div>
          <div className="text-[11px] font-mono text-slate-500">
            {ordered ? 'lock(1) -> lock(2)' : 'lock(2) -> lock(1)'}
          </div>
          <div className="text-[11px] font-semibold text-slate-700 dark:text-slate-200">
            {isDeadlocked
              ? locale === 'tr'
                ? '⏳ Lock 1 bekliyor'
                : '⏳ Waiting Lock 1'
              : ordered && tick === 1
                ? locale === 'tr'
                  ? '⏳ Lock 1 bekliyor'
                  : '⏳ Waiting Lock 1'
                : ordered && tick === 3
                  ? '✓ Done'
                  : tick === 1 && !ordered
                    ? '🔒 Lock 2'
                    : 'Idle'}
          </div>
        </div>
      </div>

      {/* Locks row */}
      <div className="grid grid-cols-2 gap-2.5">
        {[
          { name: 'Lock 1', holder: lock1Holder },
          { name: 'Lock 2', holder: lock2Holder },
        ].map((lk) => (
          <div
            key={lk.name}
            className="flex items-center justify-between px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
          >
            <span className="inline-flex items-center gap-1 font-mono font-bold text-slate-700 dark:text-slate-200">
              <Lock className="w-3 h-3 text-amber-500" />
              {lk.name}
            </span>
            <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
              {lk.holder ? `Held by ${lk.holder}` : 'Free'}
            </span>
          </div>
        ))}
      </div>

      <div
        className={[
          'flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium border',
          isDeadlocked
            ? 'bg-rose-500/15 border-rose-500/40 text-rose-700 dark:text-rose-300'
            : isComplete
              ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-700 dark:text-emerald-300'
              : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300',
        ].join(' ')}
      >
        {isDeadlocked ? (
          <AlertOctagon className="w-4 h-4 shrink-0" />
        ) : isComplete ? (
          <CheckCircle2 className="w-4 h-4 shrink-0" />
        ) : null}
        <span>{statusText}</span>
      </div>
    </div>
  );
}
