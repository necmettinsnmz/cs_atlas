import { useEffect, useState } from 'react';
import { HelpCircle, CheckCircle2, XCircle, RotateCcw } from 'lucide-react';
import type { ConceptQuiz, LearningStatus, Locale } from '../../types/atlas';
import { t, UI_TEXT } from '../../lib/i18n';
import { RichText } from '../common/RichText';

interface QuickCheckCardProps {
  quiz: ConceptQuiz;
  locale: Locale;
  currentStatus: LearningStatus;
  onMarkLearned: () => void;
}

export function QuickCheckCard({
  quiz,
  locale,
  currentStatus,
  onMarkLearned,
}: QuickCheckCardProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    setSelectedIndex(null);
  }, [quiz.nodeId, quiz.mode]);

  const isAnswered = selectedIndex !== null;
  const isCorrect = selectedIndex === quiz.correctIndex;
  const isIntuition = quiz.mode === 'intuition';

  return (
    <section
      className={[
        'rounded-xl border p-4 space-y-3',
        isIntuition
          ? 'border-amber-500/35 bg-amber-500/5 dark:bg-amber-500/10'
          : 'border-emerald-500/30 bg-emerald-500/5 dark:bg-emerald-500/10',
      ].join(' ')}
    >
      <div className="flex items-center justify-between gap-2">
        <div
          className={[
            'flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider',
            isIntuition
              ? 'text-amber-700 dark:text-amber-300'
              : 'text-emerald-700 dark:text-emerald-300',
          ].join(' ')}
        >
          <HelpCircle className="w-4 h-4 shrink-0" />
          <span>
            {t(
              isIntuition
                ? UI_TEXT.quickCheckIntuitionTitle
                : UI_TEXT.quickCheckEngineeringTitle,
              locale,
            )}
          </span>
        </div>
        {isAnswered && (
          <button
            type="button"
            onClick={() => setSelectedIndex(null)}
            className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span>{t(UI_TEXT.quickCheckRetry, locale)}</span>
          </button>
        )}
      </div>

      <p className="text-xs font-medium leading-relaxed text-slate-800 dark:text-slate-100">
        <RichText text={t(quiz.question, locale)} />
      </p>

      <div className="space-y-1.5">
        {quiz.options.map((opt, idx) => {
          const pickedThis = selectedIndex === idx;
          const isRightOption = idx === quiz.correctIndex;

          let btnStyle =
            'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/70 text-slate-700 dark:text-slate-200 hover:border-sky-400';
          if (isAnswered) {
            if (isRightOption) {
              btnStyle =
                'border-emerald-500 bg-emerald-500/15 text-emerald-800 dark:text-emerald-200 font-semibold';
            } else if (pickedThis) {
              btnStyle =
                'border-rose-500 bg-rose-500/15 text-rose-800 dark:text-rose-200';
            } else {
              btnStyle =
                'border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/30 text-slate-400 opacity-60';
            }
          }

          return (
            <button
              key={idx}
              type="button"
              disabled={isAnswered}
              onClick={() => setSelectedIndex(idx)}
              className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg border text-left text-xs transition-colors cursor-pointer disabled:cursor-default ${btnStyle}`}
            >
              <span>
                <RichText text={t(opt, locale)} />
              </span>
              {isAnswered && isRightOption && (
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              )}
              {isAnswered && pickedThis && !isRightOption && (
                <XCircle className="w-4 h-4 text-rose-500 shrink-0" />
              )}
            </button>
          );
        })}
      </div>

      {isAnswered && (
        <div
          className={[
            'rounded-lg p-3 text-xs space-y-2 border',
            isCorrect
              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-800 dark:text-emerald-200'
              : 'bg-rose-500/10 border-rose-500/30 text-rose-800 dark:text-rose-200',
          ].join(' ')}
        >
          <div className="font-bold">
            {isCorrect ? t(UI_TEXT.quickCheckCorrect, locale) : t(UI_TEXT.quickCheckWrong, locale)}
          </div>
          <p className="leading-relaxed text-slate-700 dark:text-slate-200">
            <RichText text={t(quiz.explanation, locale)} />
          </p>
          {isCorrect && currentStatus !== 'learned' && (
            <button
              type="button"
              onClick={onMarkLearned}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-emerald-500 text-slate-950 hover:bg-emerald-400 cursor-pointer"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{t(UI_TEXT.quickCheckMarkLearned, locale)}</span>
            </button>
          )}
        </div>
      )}
    </section>
  );
}
