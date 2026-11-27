import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import type { Locale } from '../../../types/atlas';

interface VirtualMemorySimulatorProps {
  locale: Locale;
}

const VIRTUAL_PAGES = [
  { id: 0, label: 'Page 0 (0x0000)', frame: 'Frame #7', initialInRam: true },
  { id: 1, label: 'Page 1 (0x1000)', frame: 'Frame #2', initialInRam: true },
  { id: 2, label: 'Page 2 (0x2000)', frame: 'Frame #9', initialInRam: false },
  { id: 3, label: 'Page 3 (0x3000)', frame: 'Frame #4', initialInRam: false },
];

export function VirtualMemorySimulator({ locale }: VirtualMemorySimulatorProps) {
  const [tlb, setTlb] = useState<number[]>([0]);
  const [ramPages, setRamPages] = useState<number[]>([0, 1]);
  const [lastOutcome, setLastOutcome] = useState<{
    pageId: number;
    type: 'tlb-hit' | 'pt-hit' | 'page-fault';
  } | null>(null);

  const accessPage = (pageId: number) => {
    if (tlb.includes(pageId)) {
      setLastOutcome({ pageId, type: 'tlb-hit' });
      return;
    }

    if (ramPages.includes(pageId)) {
      setTlb((prev) => [pageId, ...prev.filter((p) => p !== pageId)].slice(0, 2));
      setLastOutcome({ pageId, type: 'pt-hit' });
      return;
    }

    // Page Fault: load from SSD into RAM and cache translation in TLB
    setRamPages((prev) => [...prev, pageId]);
    setTlb((prev) => [pageId, ...prev.filter((p) => p !== pageId)].slice(0, 2));
    setLastOutcome({ pageId, type: 'page-fault' });
  };

  const reset = () => {
    setTlb([0]);
    setRamPages([0, 1]);
    setLastOutcome(null);
  };

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50/80 dark:bg-slate-900/70 p-3.5 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
          {locale === 'tr' ? 'Bir sanal sayfaya tıkla ve oku:' : 'Click a virtual page to read:'}
        </span>
        <button
          type="button"
          onClick={reset}
          className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {VIRTUAL_PAGES.map((p) => {
          const inTlb = tlb.includes(p.id);
          const inRam = ramPages.includes(p.id);
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => accessPage(p.id)}
              className="flex items-center justify-between px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-sky-400 text-left text-xs transition-colors cursor-pointer"
            >
              <div>
                <div className="font-mono font-bold text-slate-900 dark:text-white">
                  {p.label}
                </div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400">
                  {inRam ? `RAM → ${p.frame}` : 'SSD (On Disk)'}
                </div>
              </div>
              <span
                className={[
                  'px-1.5 py-0.5 rounded text-[9px] font-bold',
                  inTlb
                    ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-300'
                    : inRam
                      ? 'bg-sky-500/20 text-sky-600 dark:text-sky-300'
                      : 'bg-rose-500/20 text-rose-600 dark:text-rose-300',
                ].join(' ')}
              >
                {inTlb ? 'TLB' : inRam ? 'RAM' : 'DISK'}
              </span>
            </button>
          );
        })}
      </div>

      {lastOutcome && (
        <div
          className={[
            'rounded-lg px-3 py-2 text-xs border',
            lastOutcome.type === 'tlb-hit'
              ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-700 dark:text-emerald-300'
              : lastOutcome.type === 'pt-hit'
                ? 'bg-sky-500/15 border-sky-500/40 text-sky-700 dark:text-sky-300'
                : 'bg-rose-500/15 border-rose-500/40 text-rose-700 dark:text-rose-300',
          ].join(' ')}
        >
          {lastOutcome.type === 'tlb-hit' &&
            (locale === 'tr'
              ? `TLB HIT (~1 ns)! Page ${lastOutcome.pageId} çevirisi CPU içindeki TLB önbelleğinden anında geldi.`
              : `TLB HIT (~1 ns)! Page ${lastOutcome.pageId} translated straight from the CPU TLB cache.`)}
          {lastOutcome.type === 'pt-hit' &&
            (locale === 'tr'
              ? `Page Table HIT (~80 ns). Page ${lastOutcome.pageId} TLB’de yoktu; RAM’deki Page Table’dan okunup TLB’ye alındı (tekrar tıkla!).`
              : `Page Table HIT (~80 ns). Walked RAM Page Table for Page ${lastOutcome.pageId} and cached in TLB (click again!).`)}
          {lastOutcome.type === 'page-fault' &&
            (locale === 'tr'
              ? `PAGE FAULT (~50,000 ns)! Page ${lastOutcome.pageId} diskteydi; OS araya girip RAM’e yükledi ve TLB’yi güncelledi.`
              : `PAGE FAULT (~50,000 ns)! OS trapped, loaded Page ${lastOutcome.pageId} from SSD into RAM, and updated TLB.`)}
        </div>
      )}
    </div>
  );
}
