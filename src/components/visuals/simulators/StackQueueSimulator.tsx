import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import type { Locale } from '../../../types/atlas';

interface StackQueueSimulatorProps {
  locale: Locale;
}

export function StackQueueSimulator({ locale }: StackQueueSimulatorProps) {
  const [stack, setStack] = useState<string[]>(['A', 'B']);
  const [queue, setQueue] = useState<string[]>(['A', 'B']);
  const [counter, setCounter] = useState(67); // 'C'

  const pushNext = () => {
    const label = String.fromCharCode(65 + ((counter - 65) % 26));
    setCounter((c) => c + 1);
    setStack((s) => (s.length >= 6 ? s : [...s, label]));
    setQueue((q) => (q.length >= 6 ? q : [...q, label]));
  };

  const popBoth = () => {
    setStack((s) => s.slice(0, -1)); // LIFO: remove top/end
    setQueue((q) => q.slice(1)); // FIFO: remove front
  };

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50/80 dark:bg-slate-900/70 p-3.5 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs text-slate-600 dark:text-slate-300">
          {locale === 'tr' ? 'Aynı veriyi ekle ve çıkar:' : 'Add & remove the same items:'}
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={pushNext}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-emerald-500 text-slate-950 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Push / Enqueue</span>
          </button>
          <button
            type="button"
            onClick={popBoth}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-rose-500 text-white cursor-pointer"
          >
            <Minus className="w-3.5 h-3.5" />
            <span>Pop / Dequeue</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {/* Stack (LIFO) */}
        <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/70 p-2.5">
          <div className="text-[11px] font-bold text-sky-600 dark:text-sky-400 mb-2">
            Stack (LIFO — {locale === 'tr' ? 'Son Giren İlk Çıkar' : 'Last-In First-Out'})
          </div>
          <div className="flex flex-col-reverse gap-1 min-h-[128px] justify-start">
            <AnimatePresence initial={false}>
              {stack.map((item, idx) => (
                <motion.div
                  key={`${item}-${idx}`}
                  initial={{ opacity: 0, y: -12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  className={[
                    'px-2.5 py-1 rounded text-xs font-mono font-bold text-center border',
                    idx === stack.length - 1
                      ? 'bg-sky-500/20 border-sky-500 text-sky-700 dark:text-sky-300'
                      : 'bg-slate-100 dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200',
                  ].join(' ')}
                >
                  {item} {idx === stack.length - 1 ? '← TOP' : ''}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Queue (FIFO) */}
        <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/70 p-2.5">
          <div className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 mb-2">
            Queue (FIFO — {locale === 'tr' ? 'İlk Giren İlk Çıkar' : 'First-In First-Out'})
          </div>
          <div className="flex flex-wrap items-center gap-1.5 min-h-[128px] content-start">
            <AnimatePresence initial={false}>
              {queue.map((item, idx) => (
                <motion.div
                  key={`${item}-${idx}`}
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, x: -16 }}
                  className={[
                    'px-2.5 py-1.5 rounded text-xs font-mono font-bold border',
                    idx === 0
                      ? 'bg-emerald-500/20 border-emerald-500 text-emerald-700 dark:text-emerald-300'
                      : 'bg-slate-100 dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200',
                  ].join(' ')}
                >
                  {idx === 0 ? 'OUT → ' : ''}
                  {item}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
