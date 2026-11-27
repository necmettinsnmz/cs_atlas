import { useEffect, useRef, useState } from 'react';
import {
  Compass,
  Search,
  Sparkles,
  Network,
  Minimize2,
  Maximize2,
  Sun,
  Moon,
  ChevronDown,
  Check,
  Route,
} from 'lucide-react';
import { GUIDED_TOURS } from '../../data';
import { t, UI_TEXT } from '../../lib/i18n';
import { useAtlasStore } from '../../store/useAtlasStore';
import { RichText } from '../common/RichText';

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

  const [toursOpen, setToursOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!toursOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setToursOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setToursOpen(false);
    };
    window.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [toursOpen]);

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

        {/* X-Ray Guided Tours Dropdown */}
        <div className="relative" ref={menuRef}>
          <button
            type="button"
            onClick={() => setToursOpen((o) => !o)}
            className={[
              'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer',
              activeTour
                ? 'bg-sky-500 text-white shadow-sm'
                : 'bg-sky-500/15 hover:bg-sky-500/25 text-sky-700 dark:text-sky-300 border border-sky-500/30',
            ].join(' ')}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t(UI_TEXT.tourBtn, locale)}</span>
            <ChevronDown className={`w-3 h-3 transition-transform ${toursOpen ? 'rotate-180' : ''}`} />
          </button>

          {toursOpen && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl bg-white dark:bg-[#11192c] border border-slate-200 dark:border-slate-700 shadow-2xl p-2 z-50 space-y-1">
              <div className="px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Route className="w-3.5 h-3.5 text-sky-400" />
                <span>{t(UI_TEXT.toursMenuTitle, locale)}</span>
              </div>
              {GUIDED_TOURS.map((tour) => {
                const isActive = activeTour?.tourId === tour.id;
                return (
                  <button
                    key={tour.id}
                    type="button"
                    onClick={() => {
                      startTour(tour.id);
                      setToursOpen(false);
                    }}
                    className={[
                      'w-full text-left px-3 py-2.5 rounded-xl transition-colors cursor-pointer flex items-start justify-between gap-2',
                      isActive
                        ? 'bg-sky-500/15 border border-sky-500/40'
                        : 'hover:bg-slate-100 dark:hover:bg-slate-800/80 border border-transparent',
                    ].join(' ')}
                  >
                    <div className="min-w-0">
                      <div className="font-display font-semibold text-xs text-slate-900 dark:text-slate-100 leading-snug">
                        <RichText text={t(tour.title, locale)} />
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-2">
                        {t(tour.description, locale)}
                      </div>
                      <div className="mt-1 inline-flex items-center px-1.5 py-0.5 rounded bg-sky-500/10 text-[10px] font-mono text-sky-600 dark:text-sky-300">
                        {tour.steps.length} {t(UI_TEXT.stepsCount, locale)}
                      </div>
                    </div>
                    {isActive && <Check className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />}
                  </button>
                );
              })}
            </div>
          )}
        </div>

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
