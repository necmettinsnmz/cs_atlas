import type { BilingualText, CompareRow, Locale } from '../../types/atlas';
import { t } from '../../lib/i18n';

interface CompareVisualProps {
  leftTitle: BilingualText;
  rightTitle: BilingualText;
  rows: CompareRow[];
  locale: Locale;
}

export function CompareVisual({
  leftTitle,
  rightTitle,
  rows,
  locale,
}: CompareVisualProps) {
  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-700/80 overflow-hidden bg-white dark:bg-slate-900/70">
      <div className="grid grid-cols-2 border-b border-slate-200 dark:border-slate-800 text-xs font-display font-bold">
        <div className="px-3 py-2.5 bg-sky-500/10 text-sky-700 dark:text-sky-300 border-r border-slate-200 dark:border-slate-800">
          {t(leftTitle, locale)}
        </div>
        <div className="px-3 py-2.5 bg-violet-500/10 text-violet-700 dark:text-violet-300">
          {t(rightTitle, locale)}
        </div>
      </div>

      <div className="divide-y divide-slate-200 dark:divide-slate-800">
        {rows.map((row, idx) => (
          <div key={idx} className="text-xs">
            <div className="px-3 py-1 bg-slate-100/80 dark:bg-slate-800/70 text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {t(row.aspect, locale)}
            </div>
            <div className="grid grid-cols-2">
              <div className="p-2.5 text-slate-700 dark:text-slate-200 border-r border-slate-200 dark:border-slate-800 leading-relaxed">
                {t(row.left, locale)}
              </div>
              <div className="p-2.5 text-slate-700 dark:text-slate-200 leading-relaxed">
                {t(row.right, locale)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
