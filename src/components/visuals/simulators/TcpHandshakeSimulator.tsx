import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, RotateCcw, AlertTriangle } from 'lucide-react';
import type { Locale } from '../../../types/atlas';

interface TcpHandshakeSimulatorProps {
  locale: Locale;
}

export function TcpHandshakeSimulator({ locale }: TcpHandshakeSimulatorProps) {
  const [step, setStep] = useState<0 | 1 | 2 | 3>(0);
  const [simulateLoss, setSimulateLoss] = useState(false);
  const [droppedOnce, setDroppedOnce] = useState(false);

  const advance = () => {
    if (step === 0 && simulateLoss && !droppedOnce) {
      setDroppedOnce(true);
      return;
    }
    setDroppedOnce(false);
    setStep((s) => (s < 3 ? ((s + 1) as 0 | 1 | 2 | 3) : 3));
  };

  const reset = () => {
    setStep(0);
    setDroppedOnce(false);
  };

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50/80 dark:bg-slate-900/70 p-3.5 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label className="inline-flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300 cursor-pointer">
          <input
            type="checkbox"
            checked={simulateLoss}
            onChange={(e) => {
              setSimulateLoss(e.target.checked);
              reset();
            }}
            className="accent-rose-500"
          />
          <span>{locale === 'tr' ? 'Paket Kaybı Simüle Et' : 'Simulate Packet Loss'}</span>
        </label>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={step === 3}
            onClick={advance}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-cyan-500 text-slate-950 disabled:opacity-40 cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" />
            <span>
              {droppedOnce
                ? locale === 'tr'
                  ? 'Tekrar Gönder (Retry)'
                  : 'Retransmit SYN'
                : step === 3
                  ? locale === 'tr'
                    ? 'Bağlandı'
                    : 'Established'
                  : locale === 'tr'
                    ? 'Paket Gönder'
                    : 'Send Next'}
            </span>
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

      {/* Client <-> Server Diagram */}
      <div className="rounded-lg bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 p-3 space-y-2.5">
        <div className="flex justify-between text-xs font-display font-bold">
          <span className="text-sky-600 dark:text-sky-400">Client (Browser)</span>
          <span className="text-emerald-600 dark:text-emerald-400">Server (:443)</span>
        </div>

        <div className="space-y-2 font-mono text-[11px]">
          {droppedOnce && (
            <div className="flex items-center justify-center gap-1.5 py-1 px-2 rounded bg-rose-500/15 text-rose-600 dark:text-rose-300 border border-rose-500/30">
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>
                {locale === 'tr'
                  ? 'SYN paketi ağda kayboldu! TCP Timeout sonrası yeniden gönderecek.'
                  : 'SYN packet dropped! TCP times out and retransmits.'}
              </span>
            </div>
          )}

          {step >= 1 && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center justify-between px-2.5 py-1 rounded bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/30"
            >
              <span>1. SYN (seq=100)</span>
              <span>──────────▶</span>
            </motion.div>
          )}

          {step >= 2 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center justify-between px-2.5 py-1 rounded bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30"
            >
              <span>◀──────────</span>
              <span>2. SYN-ACK (ack=101, seq=300)</span>
            </motion.div>
          )}

          {step >= 3 && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center justify-between px-2.5 py-1 rounded bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30"
            >
              <span>3. ACK (ack=301) — ESTABLISHED ✓</span>
              <span>──────────▶</span>
            </motion.div>
          )}

          {step === 0 && !droppedOnce && (
            <div className="text-center text-slate-400 py-2">
              {locale === 'tr'
                ? '3-Way Handshake başlatmak için "Paket Gönder"e tıkla.'
                : 'Click "Send Next" to start the 3-Way Handshake.'}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
