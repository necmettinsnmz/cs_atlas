import { useState } from 'react';
import type { Locale } from '../../../types/atlas';

interface BigOSimulatorProps {
  locale: Locale;
}

export function BigOSimulator({ locale }: BigOSimulatorProps) {
  const [n, setN] = useState(25);

  const items = [
    {
      label: 'O(1)',
      desc: locale === 'tr' ? 'Sabit' : 'Constant',
      ops: 1,
      color: '#10b981',
    },
    {
      label: 'O(log n)',
      desc: locale === 'tr' ? 'Logaritmik' : 'Logarithmic',
      ops: Math.max(1, Math.round(Math.log2(n))),
      color: '#38bdf8',
    },
    {
      label: 'O(n)',
      desc: locale === 'tr' ? 'Doğrusal' : 'Linear',
      ops: n,
      color: '#6366f1',
    },
    {
      label: 'O(n log n)',
      desc: locale === 'tr' ? 'Sıralama' : 'Linearithmic',
      ops: Math.max(1, Math.round(n * Math.log2(n))),
      color: '#f59e0b',
    },
    {
      label: 'O(n²)',
      desc: locale === 'tr' ? 'Karesel (İç içe döngü)' : 'Quadratic (Nested loop)',
      ops: n * n,
      color: '#f43f5e',
    },
  ];

  const maxOps = Math.max(100, n * n);

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50/80 dark:bg-slate-900/70 p-3.5 space-y-3">
      <div className="flex items-center justify-between gap-3">
        <label className="text-xs font-semibold text-slate-700 dark:text-slate-200">
          {locale === 'tr' ? 'Veri Boyutu (n):' : 'Input Size (n):'}{' '}
          <span className="font-mono text-emerald-600 dark:text-emerald-400">{n}</span>
        </label>
        <input
          type="range"
          min={2}
          max={100}
          value={n}
          onChange={(e) => setN(Number(e.target.value))}
          className="w-40 accent-emerald-500 cursor-pointer"
        />
      </div>

      <div className="space-y-2">
        {items.map((item) => {
          const pct = Math.min(100, Math.max(2, (item.ops / maxOps) * 100));
          return (
            <div key={item.label} className="space-y-1">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-mono font-semibold text-slate-800 dark:text-slate-100">
                  {item.label}{' '}
                  <span className="font-sans font-normal text-slate-500 dark:text-slate-400">
                    ({item.desc})
                  </span>
                </span>
                <span className="font-mono font-bold text-slate-700 dark:text-slate-200">
                  {item.ops.toLocaleString()} {locale === 'tr' ? 'işlem' : 'ops'}
                </span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-200"
                  style={{ width: `${pct}%`, backgroundColor: item.color }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
