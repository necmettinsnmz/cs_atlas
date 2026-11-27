import { useState } from 'react';
import type { Locale } from '../../../types/atlas';

interface NeuralNetSimulatorProps {
  locale: Locale;
}

export function NeuralNetSimulator({ locale }: NeuralNetSimulatorProps) {
  const [x1, setX1] = useState(0.8);
  const [x2, setX2] = useState(0.4);
  const [w1, setW1] = useState(1.5);
  const [w2, setW2] = useState(-1.0);

  const z1 = Number((x1 * w1 + x2 * w2 + 0.1).toFixed(2));
  const h1 = Math.max(0, z1); // ReLU
  const z2 = Number((x1 * -0.5 + x2 * 1.8).toFixed(2));
  const h2 = Math.max(0, z2); // ReLU

  const outRaw = h1 * 1.4 + h2 * 1.1 - 0.6;
  const prob = 1 / (1 + Math.exp(-outRaw));
  const pct = Math.round(prob * 100);

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50/80 dark:bg-slate-900/70 p-3.5 space-y-3">
      <div className="grid grid-cols-2 gap-2.5 text-[11px]">
        <label className="space-y-1">
          <div className="flex justify-between font-mono">
            <span>x₁</span>
            <strong>{x1.toFixed(1)}</strong>
          </div>
          <input
            type="range"
            min={0}
            max={1}
            step={0.1}
            value={x1}
            onChange={(e) => setX1(Number(e.target.value))}
            className="w-full accent-fuchsia-500 cursor-pointer"
          />
        </label>

        <label className="space-y-1">
          <div className="flex justify-between font-mono">
            <span>x₂</span>
            <strong>{x2.toFixed(1)}</strong>
          </div>
          <input
            type="range"
            min={0}
            max={1}
            step={0.1}
            value={x2}
            onChange={(e) => setX2(Number(e.target.value))}
            className="w-full accent-fuchsia-500 cursor-pointer"
          />
        </label>

        <label className="space-y-1">
          <div className="flex justify-between font-mono">
            <span>w₁ (Weight)</span>
            <strong>{w1.toFixed(1)}</strong>
          </div>
          <input
            type="range"
            min={-2}
            max={2}
            step={0.2}
            value={w1}
            onChange={(e) => setW1(Number(e.target.value))}
            className="w-full accent-sky-500 cursor-pointer"
          />
        </label>

        <label className="space-y-1">
          <div className="flex justify-between font-mono">
            <span>w₂ (Weight)</span>
            <strong>{w2.toFixed(1)}</strong>
          </div>
          <input
            type="range"
            min={-2}
            max={2}
            step={0.2}
            value={w2}
            onChange={(e) => setW2(Number(e.target.value))}
            className="w-full accent-sky-500 cursor-pointer"
          />
        </label>
      </div>

      {/* 3-Layer Activation Summary */}
      <div className="grid grid-cols-3 gap-2 text-center text-[11px] font-mono">
        <div className="rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-2">
          <div className="text-[10px] text-slate-400">Input</div>
          <div className="font-bold text-slate-800 dark:text-slate-100">
            [{x1.toFixed(1)}, {x2.toFixed(1)}]
          </div>
        </div>
        <div className="rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-2">
          <div className="text-[10px] text-slate-400">Hidden (ReLU)</div>
          <div className="font-bold text-fuchsia-600 dark:text-fuchsia-300">
            [{h1.toFixed(2)}, {h2.toFixed(2)}]
          </div>
        </div>
        <div className="rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-2">
          <div className="text-[10px] text-slate-400">Sigmoid</div>
          <div className="font-bold text-emerald-600 dark:text-emerald-400">{pct}%</div>
        </div>
      </div>

      <div className="space-y-1">
        <div className="flex justify-between text-[11px] font-semibold text-slate-600 dark:text-slate-300">
          <span>{locale === 'tr' ? 'Çıktı Olasılığı (Sigmoid):' : 'Output Probability:'}</span>
          <span className="font-mono">{pct}%</span>
        </div>
        <div className="h-2.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-fuchsia-500 to-emerald-400 transition-all duration-150"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>
    </div>
  );
}
