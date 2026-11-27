import {
  Compass,
  Search,
  Sparkles,
  Network,
  Minimize2,
  Maximize2,
  Sun,
  Moon,
} from 'lucide-react';
import { t, UI_TEXT } from '../../lib/i18n';
import { useAtlasStore } from '../../store/useAtlasStore';

export function TopBar() {
  const locale = useAtlasStore((s) => s.locale);
  const theme = useAtlasStore((s) => s.theme);
  const showCrossLinks = useAtlasStore((s) => s.showCrossLinks);
  const activeTour = useAtlasStore((s) => s.activeTour);
  const setLocale = useAtlasStore((s) => s.setLocale);
  const toggleTheme = useAtlasStore((s) => s.toggleTheme);
  const toggleCrossLinks = useAtlasStore((s) => s.toggleCrossLinks);
  const setSearchOpen = useAtlasStore((s) => s.setSearchOpen);
  const collapseToOverview = useAtlasStore((s) => s.collapseToOverview);
  const expandAll = useAtlasStore((s) => s.expandAll);
  const startTour = useAtlasStore((s) => s.startTour);

  return (
    <header className="fixed top-3 left-3 right-3 z-30 pointer-events-none flex flex-wrap items-center justify-between gap-2">
      {/* Brand Pill */}
      <div className="pointer-events-auto flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-white/90 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 backdrop-blur-md shadow-lg">
        <div className="p-1.5 rounded-xl bg-sky-500/15 text-sky-600 dark:text-sky-400">
          <Compass className="w-5 h-5" />
        </div>
        <div className="leading-tight">
          <div className="font-display font-bold text-sm text-slate-900 dark:text-white tracking-tight">
            {t(UI_TEXT.appTitle, locale)}
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 hidden sm:block">
            {t(UI_TEXT.appSubtitle, locale)}
          </div>
        </div>
      </div>

      {/* Controls Pill */}
      <div className="pointer-events-auto flex flex-wrap items-center gap-1.5 px-2.5 py-1.5 rounded-2xl bg-white/90 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 backdrop-blur-md shadow-lg">
        {/* Search Trigger (Ctrl+K) */}
        <button
          type="button"
          onClick={() => setSearchOpen(true)}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-medium bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
        >
          <Search className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">{t(UI_TEXT.searchTrigger, locale)}</span>
          <kbd className="hidden md:inline-block px-1.5 py-0.5 text-[10px] font-mono rounded bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-500">
            Ctrl+K
          </kbd>
        </button>

        {/* X-Ray Guided Tour */}
        <button
          type="button"
          onClick={() => startTour('url-journey')}
          className={[
            'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer',
            activeTour
              ? 'bg-sky-500 text-white shadow-sm'
              : 'bg-sky-500/15 hover:bg-sky-500/25 text-sky-700 dark:text-sky-300 border border-sky-500/30',
          ].join(' ')}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>{t(UI_TEXT.tourBtn, locale)}</span>
        </button>

        {/* X-Ray Cross-Links Toggle */}
        <button
          type="button"
          onClick={toggleCrossLinks}
          title={t(UI_TEXT.crossLinksTooltip, locale)}
          className={[
            'inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium transition-colors cursor-pointer border',
            showCrossLinks
              ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30'
              : 'bg-transparent text-slate-500 dark:text-slate-400 border-transparent hover:bg-slate-100 dark:hover:bg-slate-800',
          ].join(' ')}
        >
          <Network className="w-3.5 h-3.5" />
          <span className="hidden lg:inline">{t(UI_TEXT.crossLinksLabel, locale)}</span>
        </button>

        <div className="h-4 w-px bg-slate-200 dark:bg-slate-800 mx-0.5 hidden sm:block" />

        {/* Overview / Expand All */}
        <button
          type="button"
          onClick={collapseToOverview}
          title={t(UI_TEXT.overviewBtn, locale)}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
        >
          <Minimize2 className="w-3.5 h-3.5" />
          <span className="hidden md:inline">{t(UI_TEXT.overviewBtn, locale)}</span>
        </button>
        <button
          type="button"
          onClick={expandAll}
          title={t(UI_TEXT.expandAllBtn, locale)}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
        >
          <Maximize2 className="w-3.5 h-3.5" />
          <span className="hidden md:inline">{t(UI_TEXT.expandAllBtn, locale)}</span>
        </button>

        <div className="h-4 w-px bg-slate-200 dark:bg-slate-800 mx-0.5" />

        {/* TR / EN Segmented Switch */}
        <div className="flex items-center rounded-xl bg-slate-100 dark:bg-slate-800 p-0.5 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setLocale('tr')}
            className={[
              'px-2 py-1 rounded-lg transition-colors cursor-pointer',
              locale === 'tr'
                ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-500 dark:text-slate-400',
            ].join(' ')}
          >
            TR
          </button>
          <button
            type="button"
            onClick={() => setLocale('en')}
            className={[
              'px-2 py-1 rounded-lg transition-colors cursor-pointer',
              locale === 'en'
                ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-500 dark:text-slate-400',
            ].join(' ')}
          >
            EN
          </button>
        </div>

        {/* Theme Toggle */}
        <button
          type="button"
          aria-label="Toggle theme"
          onClick={toggleTheme}
          className="p-1.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
        >
          {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
      </div>
    </header>
  );
}
