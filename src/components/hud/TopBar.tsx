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
  Filter,
  Star,
  Award,
  TreePine,
} from 'lucide-react';
import { ALL_NODES, ATLAS_LENSES, GUIDED_TOURS, LENS_MAP } from '../../data';
import { t, UI_TEXT } from '../../lib/i18n';
import { useAtlasStore } from '../../store/useAtlasStore';
import { RichText } from '../common/RichText';

export function TopBar() {
  const locale = useAtlasStore((s) => s.locale);
  const theme = useAtlasStore((s) => s.theme);
  const showCrossLinks = useAtlasStore((s) => s.showCrossLinks);
  const activeTour = useAtlasStore((s) => s.activeTour);
  const activeLens = useAtlasStore((s) => s.activeLens);
  const starredIds = useAtlasStore((s) => s.starredIds);
  const statusById = useAtlasStore((s) => s.statusById);

  const setLocale = useAtlasStore((s) => s.setLocale);
  const toggleTheme = useAtlasStore((s) => s.toggleTheme);
  const toggleCrossLinks = useAtlasStore((s) => s.toggleCrossLinks);
  const setSearchOpen = useAtlasStore((s) => s.setSearchOpen);
  const setProgressOpen = useAtlasStore((s) => s.setProgressOpen);
  const setActiveLens = useAtlasStore((s) => s.setActiveLens);
  const collapseToOverview = useAtlasStore((s) => s.collapseToOverview);
  const expandAll = useAtlasStore((s) => s.expandAll);
  const startTour = useAtlasStore((s) => s.startTour);

  const [toursOpen, setToursOpen] = useState(false);
  const [lensOpen, setLensOpen] = useState(false);
  const toursMenuRef = useRef<HTMLDivElement>(null);
  const lensMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!toursOpen && !lensOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (toursMenuRef.current && !toursMenuRef.current.contains(e.target as Node)) {
        setToursOpen(false);
      }
      if (lensMenuRef.current && !lensMenuRef.current.contains(e.target as Node)) {
        setLensOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setToursOpen(false);
        setLensOpen(false);
      }
    };
    window.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [toursOpen, lensOpen]);

  const trackableCount = ALL_NODES.length - 1;
  const learnedCount = Object.values(statusById).filter((st) => st === 'learned').length;
  const currentLens = LENS_MAP[activeLens];

  return (
    <header className="fixed top-3 left-3 right-3 z-30 pointer-events-none flex flex-wrap items-center justify-between gap-2">
      {/* Brand Pill */}
      <div className="pointer-events-auto flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-white/90 dark:bg-slate-900/90 botanical:bg-[#f4eadc]/92 border border-slate-200 dark:border-slate-800 botanical:border-[#bfa789] backdrop-blur-md shadow-lg">
        <div className="p-1.5 rounded-xl bg-sky-500/15 botanical:bg-[#3f4637] text-sky-600 dark:text-sky-400 botanical:text-[#e8d9c3]">
          <Compass className="w-5 h-5" />
        </div>
        <div className="leading-tight">
          <div className="font-display font-bold text-sm text-slate-900 dark:text-white botanical:text-[#2f261c] tracking-tight">
            {t(UI_TEXT.appTitle, locale)}
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 botanical:text-[#6a5743] hidden xl:block">
            {t(UI_TEXT.appSubtitle, locale)}
          </div>
        </div>
      </div>

      {/* Controls Pill */}
      <div className="pointer-events-auto flex flex-wrap items-center gap-1.5 px-2.5 py-1.5 rounded-2xl bg-white/90 dark:bg-slate-900/90 botanical:bg-[#f4eadc]/92 border border-slate-200 dark:border-slate-800 botanical:border-[#bfa789] backdrop-blur-md shadow-lg">
        {/* Search Trigger (Ctrl+K) */}
        <button
          type="button"
          onClick={() => setSearchOpen(true)}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 botanical:bg-[#e8dac5] botanical:hover:bg-[#dfd0b8] text-slate-700 dark:text-slate-200 botanical:text-[#3b3024] transition-colors cursor-pointer"
        >
          <Search className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">{t(UI_TEXT.searchTrigger, locale)}</span>
          <kbd className="hidden lg:inline-block px-1.5 py-0.5 text-[10px] font-mono rounded bg-white dark:bg-slate-900 botanical:bg-[#f7efe3] border border-slate-300 dark:border-slate-700 botanical:border-[#c5ae90] text-slate-500 botanical:text-[#6a5844]">
            Ctrl+K
          </kbd>
        </button>

        {/* Curriculum & Role Lens Dropdown */}
        <div className="relative" ref={lensMenuRef}>
          <button
            type="button"
            onClick={() => {
              setLensOpen((o) => !o);
              setToursOpen(false);
            }}
            className={[
              'inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer border',
              activeLens !== 'all'
                ? 'bg-violet-500 text-white border-violet-400 shadow-sm'
                : 'bg-violet-500/10 hover:bg-violet-500/20 text-violet-700 dark:text-violet-300 border-violet-500/30',
            ].join(' ')}
          >
            <Filter className="w-3.5 h-3.5" />
            <span className="max-w-[88px] 2xl:max-w-[130px] truncate">
              {activeLens === 'all' ? t(UI_TEXT.lensLabel, locale) : t(currentLens.title, locale)}
            </span>
            <ChevronDown className={`w-3 h-3 transition-transform ${lensOpen ? 'rotate-180' : ''}`} />
          </button>

          {lensOpen && (
            <div className="absolute right-0 mt-2 w-80 max-h-[75vh] overflow-y-auto atlas-scroll rounded-2xl bg-white dark:bg-[#11192c] border border-slate-200 dark:border-slate-700 shadow-2xl p-2 z-50 space-y-2">
              <div className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                {t(UI_TEXT.lensMenuTitle, locale)}
              </div>

              {(
                [
                  { cat: 'general', label: UI_TEXT.lensGeneralGroup },
                  { cat: 'semester', label: UI_TEXT.lensSemesterGroup },
                  { cat: 'role', label: UI_TEXT.lensRoleGroup },
                ] as const
              ).map((group) => (
                <div key={group.cat} className="space-y-0.5">
                  <div className="px-2.5 pt-1 text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                    {t(group.label, locale)}
                  </div>
                  {ATLAS_LENSES.filter((l) => l.category === group.cat).map((lens) => {
                    const isActive = activeLens === lens.id;
                    return (
                      <button
                        key={lens.id}
                        type="button"
                        onClick={() => {
                          setActiveLens(lens.id);
                          setLensOpen(false);
                        }}
                        className={[
                          'w-full text-left px-2.5 py-2 rounded-xl transition-colors cursor-pointer flex items-start justify-between gap-2',
                          isActive
                            ? 'bg-violet-500/15 border border-violet-500/40'
                            : 'hover:bg-slate-100 dark:hover:bg-slate-800/80 border border-transparent',
                        ].join(' ')}
                      >
                        <div className="min-w-0">
                          <div className="font-display font-semibold text-xs text-slate-900 dark:text-slate-100">
                            {t(lens.title, locale)}
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2">
                            {t(lens.description, locale)}
                          </div>
                        </div>
                        {isActive && <Check className="w-4 h-4 text-violet-400 shrink-0 mt-0.5" />}
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* X-Ray Guided Tours Dropdown */}
        <div className="relative" ref={toursMenuRef}>
          <button
            type="button"
            onClick={() => {
              setToursOpen((o) => !o);
              setLensOpen(false);
            }}
            className={[
              'inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer',
              activeTour
                ? 'bg-sky-500 text-white shadow-sm'
                : 'bg-sky-500/15 hover:bg-sky-500/25 text-sky-700 dark:text-sky-300 border border-sky-500/30',
            ].join(' ')}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{t(UI_TEXT.tourBtn, locale)}</span>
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

        {/* Progress & Bookmarks Modal Trigger */}
        <button
          type="button"
          onClick={() => setProgressOpen(true)}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 transition-colors cursor-pointer"
        >
          <Award className="w-3.5 h-3.5" />
          <span className="hidden md:inline">{t(UI_TEXT.progressBtn, locale)}</span>
          <span className="font-mono text-[10px] opacity-90">
            {learnedCount}/{trackableCount}
          </span>
          {starredIds.size > 0 && (
            <span className="inline-flex items-center gap-0.5 text-amber-500 dark:text-amber-300 font-mono text-[10px]">
              <Star className="w-2.5 h-2.5 fill-current" />
              {starredIds.size}
            </span>
          )}
        </button>

        {/* X-Ray Cross-Links Toggle */}
        <button
          type="button"
          onClick={toggleCrossLinks}
          title={t(UI_TEXT.crossLinksTooltip, locale)}
          className={[
            'inline-flex items-center gap-1.5 px-2 py-1.5 rounded-xl text-xs font-medium transition-colors cursor-pointer border',
            showCrossLinks
              ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30'
              : 'bg-transparent text-slate-500 dark:text-slate-400 border-transparent hover:bg-slate-100 dark:hover:bg-slate-800',
          ].join(' ')}
        >
          <Network className="w-3.5 h-3.5" />
          <span className="hidden xl:inline">{t(UI_TEXT.crossLinksLabel, locale)}</span>
        </button>

        {/* Overview / Expand All */}
        <button
          type="button"
          onClick={collapseToOverview}
          title={t(UI_TEXT.overviewBtn, locale)}
          className="inline-flex items-center gap-1 px-2 py-1.5 rounded-xl text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
        >
          <Minimize2 className="w-3.5 h-3.5" />
          <span className="hidden xl:inline">{t(UI_TEXT.overviewBtn, locale)}</span>
        </button>
        <button
          type="button"
          onClick={expandAll}
          title={t(UI_TEXT.expandAllBtn, locale)}
          className="inline-flex items-center gap-1 px-2 py-1.5 rounded-xl text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
        >
          <Maximize2 className="w-3.5 h-3.5" />
          <span className="hidden xl:inline">{t(UI_TEXT.expandAllBtn, locale)}</span>
        </button>

        <div className="h-4 w-px bg-slate-200 dark:bg-slate-800 botanical:bg-[#c8b295] mx-0.5 hidden sm:block" />

        {/* TR / EN Segmented Switch */}
        <div className="flex items-center rounded-xl bg-slate-100 dark:bg-slate-800 botanical:bg-[#e8dac5] p-0.5 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setLocale('tr')}
            className={[
              'px-2 py-1 rounded-lg transition-colors cursor-pointer',
              locale === 'tr'
                ? 'bg-white dark:bg-slate-700 botanical:bg-[#3f4637] text-slate-900 dark:text-white botanical:text-[#f5ede0] shadow-sm'
                : 'text-slate-500 dark:text-slate-400 botanical:text-[#665441]',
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
                ? 'bg-white dark:bg-slate-700 botanical:bg-[#3f4637] text-slate-900 dark:text-white botanical:text-[#f5ede0] shadow-sm'
                : 'text-slate-500 dark:text-slate-400 botanical:text-[#665441]',
            ].join(' ')}
          >
            EN
          </button>
        </div>

        {/* Theme Toggle (Botanical -> Dark -> Light) */}
        <button
          type="button"
          aria-label="Toggle theme"
          title={
            theme === 'botanical'
              ? t(UI_TEXT.themeBotanical, locale)
              : theme === 'dark'
                ? t(UI_TEXT.themeDark, locale)
                : t(UI_TEXT.themeLight, locale)
          }
          onClick={toggleTheme}
          className="inline-flex items-center gap-1 p-1.5 rounded-xl text-slate-600 dark:text-slate-300 botanical:text-[#3f4637] hover:bg-slate-100 dark:hover:bg-slate-800 botanical:hover:bg-[#e5d6c1] transition-colors cursor-pointer"
        >
          {theme === 'botanical' ? (
            <TreePine className="w-4 h-4" />
          ) : theme === 'dark' ? (
            <Moon className="w-4 h-4" />
          ) : (
            <Sun className="w-4 h-4" />
          )}
        </button>
      </div>
    </header>
  );
}
