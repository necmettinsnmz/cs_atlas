import { ChevronLeft, ChevronRight, BookOpen, X, Route } from 'lucide-react';
import { GUIDED_TOURS } from '../../data';
import { t, UI_TEXT } from '../../lib/i18n';
import { useAtlasStore } from '../../store/useAtlasStore';
import { RichText } from '../common/RichText';

export function TourOverlay() {
  const activeTour = useAtlasStore((s) => s.activeTour);
  const locale = useAtlasStore((s) => s.locale);
  const nextTourStep = useAtlasStore((s) => s.nextTourStep);
  const prevTourStep = useAtlasStore((s) => s.prevTourStep);
  const stopTour = useAtlasStore((s) => s.stopTour);
  const focusNode = useAtlasStore((s) => s.focusNode);

  if (!activeTour) return null;

  const tour = GUIDED_TOURS.find((gt) => gt.id === activeTour.tourId);
  if (!tour) return null;

  const step = tour.steps[activeTour.stepIndex];
  if (!step) return null;

  const isFirst = activeTour.stepIndex === 0;
  const isLast = activeTour.stepIndex === tour.steps.length - 1;

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-30 w-[calc(100%-1.5rem)] max-w-2xl">
      <div className="rounded-2xl bg-white/95 dark:bg-slate-900/95 botanical:bg-[#f6ede0]/95 border border-sky-500/40 botanical:border-[#bfa688] shadow-2xl backdrop-blur-md p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-sky-600 dark:text-sky-400">
            <Route className="w-4 h-4" />
            <span>{t(tour.title, locale)}</span>
          </div>
          <button
            type="button"
            onClick={stopTour}
            className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
          >
            <span>{t(UI_TEXT.tourExit, locale)}</span>
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="mt-2">
          <h4 className="font-display font-bold text-base text-slate-900 dark:text-white">
            <RichText text={t(step.title, locale)} />
          </h4>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            <RichText text={t(step.narrative, locale)} />
          </p>
        </div>

        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2">
          {/* Progress dots */}
          <div className="flex items-center gap-1.5">
            {tour.steps.map((s, idx) => (
              <span
                key={s.nodeId}
                className={[
                  'h-1.5 rounded-full transition-all',
                  idx === activeTour.stepIndex
                    ? 'w-6 bg-sky-400'
                    : idx < activeTour.stepIndex
                      ? 'w-2.5 bg-sky-500/60'
                      : 'w-2 bg-slate-300 dark:bg-slate-700',
                ].join(' ')}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => focusNode(step.nodeId)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>{t(UI_TEXT.tourOpenDetail, locale)}</span>
            </button>

            <button
              type="button"
              disabled={isFirst}
              onClick={prevTourStep}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-medium border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>{t(UI_TEXT.tourPrev, locale)}</span>
            </button>

            <button
              type="button"
              onClick={isLast ? stopTour : nextTourStep}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold bg-sky-500 hover:bg-sky-400 text-slate-950 cursor-pointer"
            >
              <span>{isLast ? t(UI_TEXT.tourExit, locale) : t(UI_TEXT.tourNext, locale)}</span>
              {!isLast && <ChevronRight className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
