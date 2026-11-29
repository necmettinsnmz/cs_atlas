import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X, ArrowRight } from 'lucide-react';
import { ALL_NODES } from '../../data';
import { getPillarMeta } from '../../lib/pillars';
import { t, UI_TEXT } from '../../lib/i18n';
import { useAtlasStore } from '../../store/useAtlasStore';
import { PillarIcon } from '../canvas/PillarIcon';

export function SearchModal() {
  const searchOpen = useAtlasStore((s) => s.searchOpen);
  const locale = useAtlasStore((s) => s.locale);
  const setSearchOpen = useAtlasStore((s) => s.setSearchOpen);
  const focusNode = useAtlasStore((s) => s.focusNode);

  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  // Global Ctrl+K / Cmd+K shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(!useAtlasStore.getState().searchOpen);
      } else if (e.key === 'Escape' && useAtlasStore.getState().searchOpen) {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [setSearchOpen]);

  useEffect(() => {
    if (searchOpen) {
      setQuery('');
      setActiveIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [searchOpen]);

  const normalizeSearch = (text: string) =>
    text
      .toLocaleLowerCase('tr-TR')
      .replace(/ı/g, 'i')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');

  const results = useMemo(() => {
    const q = normalizeSearch(query.trim());
    if (!q) {
      return ALL_NODES.filter((n) => n.depth >= 1).slice(0, 12);
    }
    return ALL_NODES.filter((node) => {
      const haystack = normalizeSearch(
        [
          node.title.tr,
          node.title.en,
          node.shortSummary.tr,
          node.shortSummary.en,
          ...node.tags,
          ...node.examples.flatMap((ex) => [
            ex.name,
            ...(ex.alternatives ?? []).flatMap((alt) => [alt.name, alt.note.tr, alt.note.en]),
          ]),
        ].join(' '),
      );
      return haystack.includes(q);
    }).slice(0, 14);
  }, [query]);

  if (!searchOpen) return null;

  const handleSelect = (id: string) => {
    focusNode(id);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-slate-950/60 backdrop-blur-sm"
      onClick={() => setSearchOpen(false)}
    >
      <div
        className="w-full max-w-xl rounded-2xl bg-white dark:bg-[#11192c] botanical:bg-[#f6ede0] border border-slate-200 dark:border-slate-700 botanical:border-[#bfa688] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-200 dark:border-slate-800">
          <Search className="w-4 h-4 text-slate-400 shrink-0" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') {
                e.preventDefault();
                setActiveIndex((i) => Math.min(i + 1, Math.max(0, results.length - 1)));
              } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setActiveIndex((i) => Math.max(i - 1, 0));
              } else if (e.key === 'Enter' && results[activeIndex]) {
                e.preventDefault();
                handleSelect(results[activeIndex].id);
              }
            }}
            placeholder={t(UI_TEXT.searchPlaceholder, locale)}
            className="w-full bg-transparent text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none"
          />
          <span className="shrink-0 text-[11px] font-mono text-slate-400">
            {results.length} {t(UI_TEXT.searchResultsCount, locale)}
          </span>
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto atlas-scroll p-2 space-y-1">
          {results.length === 0 ? (
            <div className="py-10 text-center text-sm text-slate-500 dark:text-slate-400">
              {t(UI_TEXT.noSearchResults, locale)}
            </div>
          ) : (
            results.map((node, idx) => {
              const meta = getPillarMeta(node.pillarId);
              const isActive = idx === activeIndex;
              return (
                <button
                  key={node.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => handleSelect(node.id)}
                  className={[
                    'w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left transition-colors cursor-pointer',
                    isActive
                      ? 'bg-sky-500/10 dark:bg-sky-500/15'
                      : 'hover:bg-slate-100 dark:hover:bg-slate-800/60',
                  ].join(' ')}
                >
                  <div className="flex items-start gap-2.5 min-w-0">
                    <span className={`p-1.5 rounded-lg shrink-0 mt-0.5 ${meta.softBgClass} ${meta.textClass}`}>
                      <PillarIcon name={meta.iconName} className="w-3.5 h-3.5" />
                    </span>
                    <div className="min-w-0">
                      <div className="font-display font-semibold text-sm text-slate-900 dark:text-slate-100 truncate">
                        {t(node.title, locale)}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                        {t(node.shortSummary, locale)}
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
