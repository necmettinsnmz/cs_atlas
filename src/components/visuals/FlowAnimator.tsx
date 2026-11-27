import { useEffect, useState } from 'react';
import { Play, Pause, RotateCcw, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import type { FlowEdgeSpec, FlowNodeSpec, FlowStep, Locale } from '../../types/atlas';
import { t, UI_TEXT } from '../../lib/i18n';
import { RichText } from '../common/RichText';

interface FlowAnimatorProps {
  nodes: FlowNodeSpec[];
  edges: FlowEdgeSpec[];
  steps: FlowStep[];
  locale: Locale;
  accentHex: string;
}

export function FlowAnimator({
  nodes,
  edges,
  steps,
  locale,
  accentHex,
}: FlowAnimatorProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    setStepIndex(0);
    setPlaying(false);
  }, [steps]);

  useEffect(() => {
    if (!playing || steps.length <= 1) return;
    const id = window.setInterval(() => {
      setStepIndex((prev) => {
        if (prev >= steps.length - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1800);
    return () => window.clearInterval(id);
  }, [playing, steps.length]);

  const currentStep = steps[stepIndex] ?? steps[0];
  if (!currentStep) return null;

  const activeNodes = new Set(currentStep.activeNodeIds);
  const activeEdges = new Set(currentStep.activeEdgeIds ?? []);

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50/80 dark:bg-slate-900/70 p-3.5 space-y-3">
      {/* Node chain visualization */}
      <div className="flex flex-wrap items-center justify-center gap-2 py-2">
        {nodes.map((node, idx) => {
          const isActive = activeNodes.has(node.id);
          const outgoingEdge = edges.find((e) => e.from === node.id);
          const isEdgeActive = outgoingEdge ? activeEdges.has(outgoingEdge.id) : false;

          return (
            <div key={node.id} className="flex items-center gap-2">
              <div
                className={[
                  'px-3 py-2 rounded-xl border text-xs font-semibold transition-all duration-300 text-center min-w-[96px]',
                  isActive
                    ? 'scale-105 shadow-md text-slate-950 dark:text-white'
                    : 'bg-white dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400',
                ].join(' ')}
                style={
                  isActive
                    ? {
                        borderColor: accentHex,
                        backgroundColor: `${accentHex}24`,
                        boxShadow: `0 0 14px ${accentHex}33`,
                      }
                    : undefined
                }
              >
                {t(node.label, locale)}
              </div>

              {idx < nodes.length - 1 && (
                <div className="flex flex-col items-center">
                  <ArrowRight
                    className="w-4 h-4 transition-colors duration-300"
                    style={{ color: isEdgeActive ? accentHex : '#64748b' }}
                  />
                  {outgoingEdge?.label && (
                    <span className="text-[9px] font-mono text-slate-400">
                      {t(outgoingEdge.label, locale)}
                    </span>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Active step narration */}
      <div className="rounded-lg bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700/80 p-3">
        <div className="flex items-center justify-between text-xs font-semibold">
          <span style={{ color: accentHex }}>{t(currentStep.label, locale)}</span>
          <span className="font-mono text-[11px] text-slate-400">
            {t(UI_TEXT.flowStep, locale)} {stepIndex + 1}/{steps.length}
          </span>
        </div>
        <p className="mt-1 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
          <RichText text={t(currentStep.description, locale)} />
        </p>
      </div>

      {/* Playback controls */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              if (stepIndex >= steps.length - 1 && !playing) {
                setStepIndex(0);
              }
              setPlaying((p) => !p);
            }}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 text-white dark:bg-sky-500 dark:text-slate-950 cursor-pointer"
          >
            {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{playing ? t(UI_TEXT.flowPause, locale) : t(UI_TEXT.flowPlay, locale)}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setStepIndex(0);
            }}
            title={t(UI_TEXT.flowReset, locale)}
            className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            disabled={stepIndex === 0}
            onClick={() => {
              setPlaying(false);
              setStepIndex((i) => Math.max(0, i - 1));
            }}
            className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 disabled:opacity-35 cursor-pointer"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            disabled={stepIndex === steps.length - 1}
            onClick={() => {
              setPlaying(false);
              setStepIndex((i) => Math.min(steps.length - 1, i + 1));
            }}
            className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 disabled:opacity-35 cursor-pointer"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
