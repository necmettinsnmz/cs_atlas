import { useState } from 'react';
import { Cpu, RotateCcw, StepForward } from 'lucide-react';
import type { Locale } from '../../../types/atlas';

interface CpuCycleSimulatorProps {
  locale: Locale;
}

const STAGES = [
  {
    id: 'fetch',
    label: { tr: '1. FETCH (Getir)', en: '1. FETCH' },
    detail: {
      tr: 'Program Counter (PC = 0x04) adresindeki `ADD R1, R2` komutu RAM/Cache’ten Instruction Register’a çekilir.',
      en: 'Fetches `ADD R1, R2` at Program Counter (PC = 0x04) from Cache into the Instruction Register.',
    },
    pc: '0x04',
    ir: 'ADD R1, R2',
    r1: '5',
    r2: '8',
  },
  {
    id: 'decode',
    label: { tr: '2. DECODE (Çöz)', en: '2. DECODE' },
    detail: {
      tr: 'Control Unit komutu çözer: "Toplama işlemi yapılacak, R1 (5) ve R2 (8) register’larını ALU’ya gönder."',
      en: 'Control Unit decodes opcode `ADD` and routes R1 (5) and R2 (8) into the ALU inputs.',
    },
    pc: '0x04',
    ir: 'OP=ADD | R1,R2',
    r1: '5',
    r2: '8',
  },
  {
    id: 'execute',
    label: { tr: '3. EXECUTE (Hesapla)', en: '3. EXECUTE' },
    detail: {
      tr: 'ALU devresi ikili toplama kapılarıyla `5 + 8 = 13` sonucunu üretir.',
      en: 'The ALU’s binary adder computes `5 + 8 = 13`.',
    },
    pc: '0x04',
    ir: 'ALU -> 13',
    r1: '5',
    r2: '8',
  },
  {
    id: 'writeback',
    label: { tr: '4. WRITEBACK (Kaydet)', en: '4. WRITEBACK' },
    detail: {
      tr: 'Sonuç (13) R1 register’ına yazılır ve PC sıradaki komuta (0x08) geçer!',
      en: 'Writes 13 back into R1 and advances Program Counter to 0x08!',
    },
    pc: '0x08',
    ir: 'DONE',
    r1: '13',
    r2: '8',
  },
] as const;

export function CpuCycleSimulator({ locale }: CpuCycleSimulatorProps) {
  const [stageIdx, setStageIdx] = useState(0);
  const current = STAGES[stageIdx];

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50/80 dark:bg-slate-900/70 p-3.5 space-y-3">
      <div className="flex items-center justify-between">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-600 dark:text-amber-400">
          <Cpu className="w-4 h-4" />
          <span>{current.label[locale]}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setStageIdx((s) => (s + 1) % STAGES.length)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-amber-500 text-slate-950 cursor-pointer"
          >
            <StepForward className="w-3.5 h-3.5" />
            <span>{locale === 'tr' ? 'Sonraki Döngü' : 'Next Stage'}</span>
          </button>
          <button
            type="button"
            onClick={() => setStageIdx(0)}
            className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* 4 Stage Pills */}
      <div className="grid grid-cols-4 gap-1.5">
        {STAGES.map((st, idx) => (
          <button
            key={st.id}
            type="button"
            onClick={() => setStageIdx(idx)}
            className={[
              'py-1.5 px-1 rounded-lg text-[10px] font-bold border transition-all cursor-pointer',
              idx === stageIdx
                ? 'bg-amber-500/20 border-amber-500 text-amber-700 dark:text-amber-300'
                : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-400',
            ].join(' ')}
          >
            {st.id.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Register readout */}
      <div className="grid grid-cols-4 gap-2 font-mono text-[11px]">
        <div className="rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-2 text-center">
          <div className="text-[10px] text-slate-400">PC</div>
          <div className="font-bold text-slate-900 dark:text-white">{current.pc}</div>
        </div>
        <div className="rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-2 text-center col-span-1">
          <div className="text-[10px] text-slate-400">IR</div>
          <div className="font-bold text-amber-600 dark:text-amber-300 truncate">{current.ir}</div>
        </div>
        <div className="rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-2 text-center">
          <div className="text-[10px] text-slate-400">R1</div>
          <div className="font-bold text-emerald-600 dark:text-emerald-400">{current.r1}</div>
        </div>
        <div className="rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-2 text-center">
          <div className="text-[10px] text-slate-400">R2</div>
          <div className="font-bold text-slate-900 dark:text-white">{current.r2}</div>
        </div>
      </div>

      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
        {current.detail[locale]}
      </p>
    </div>
  );
}
