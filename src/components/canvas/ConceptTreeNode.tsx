import { memo } from 'react';
import { Handle, Position, type NodeProps, type Node } from '@xyflow/react';
import { ChevronDown, ChevronUp, Sparkles, GitCompareArrows, Star, CheckCircle2, Bookmark } from 'lucide-react';
import type { ConceptNodeData } from '../../lib/treeLayout';
import { getPillarMeta } from '../../lib/pillars';
import { t, UI_TEXT } from '../../lib/i18n';
import { useAtlasStore } from '../../store/useAtlasStore';
import { PillarIcon } from './PillarIcon';
import { RichText } from '../common/RichText';

type ConceptTreeNodeType = Node<ConceptNodeData, 'conceptTree'>;

function ConceptTreeNodeInner({ data }: NodeProps<ConceptTreeNodeType>) {
  const {
    concept,
    locale,
    childCount,
    isExpanded,
    isSelected,
    isCrossLinked,
    isTourActive,
    isTourVisited,
    tourStepNumber,
    isStarred,
    learningStatus,
    isLensDimmed,
    lensMatchCount,
  } = data;

  const theme = useAtlasStore((s) => s.theme);
  const selectNode = useAtlasStore((s) => s.selectNode);
  const toggleExpand = useAtlasStore((s) => s.toggleExpand);
  const meta = getPillarMeta(concept.pillarId);

  const isBotanical = theme === 'botanical';
  const isRoot = concept.depth === 0;
  const hasSimulator = concept.visual?.type === 'simulator';
  const hasVisual = Boolean(concept.visual);

  return (
    <div
      onClick={(e) => {
        e.stopPropagation();
        selectNode(concept.id);
      }}
      className={[
        'group relative w-full h-full px-3.5 py-2.5 cursor-pointer select-none transition-colors duration-150 [contain:layout_style]',
        isBotanical
          ? 'rounded-2xl border bg-[#3e4535] hover:bg-[#464e3c] shadow-[0_12px_24px_-6px_rgba(38,26,15,0.45)] hover:shadow-[0_16px_30px_-6px_rgba(38,26,15,0.56)]'
          : 'rounded-xl border bg-white/95 dark:bg-[#11192c]/95 shadow-sm hover:shadow-lg',
        isLensDimmed ? 'opacity-30 hover:opacity-95' : '',
        isBotanical
          ? isSelected
            ? 'ring-2 ring-[#f3e6cf]/90 border-[#d6c2a3] shadow-[0_16px_32px_-6px_rgba(38,26,15,0.62)] scale-[1.02]'
            : isTourActive
              ? 'ring-2 ring-[#e5c17d] border-[#e5c17d] shadow-[0_0_24px_rgba(229,193,125,0.45)] scale-[1.03]'
              : isCrossLinked
                ? 'ring-2 ring-[#dfa972]/80 border-[#dfa972]/80'
                : isTourVisited
                  ? 'border-[#b9c69f]/70'
                  : 'border-[#5c654f]/75 hover:border-[#788367]'
          : isSelected
            ? `ring-2 ${meta.ringClass} border-transparent shadow-lg scale-[1.02]`
            : isTourActive
              ? 'ring-2 ring-sky-400 border-sky-400 shadow-[0_0_24px_rgba(56,189,248,0.35)] scale-[1.03]'
              : isCrossLinked
                ? 'ring-2 ring-amber-400/70 border-amber-400/70'
                : isTourVisited
                  ? 'border-sky-500/60 dark:border-sky-400/50'
                  : 'border-slate-200 dark:border-slate-700/80 hover:border-slate-300 dark:hover:border-slate-600',
      ].join(' ')}
    >
      {/* Accent stripe (left neon bar in Dark/Light; delicate top pastel earth hairline in Botanical) */}
      {isBotanical ? (
        <div
          className="absolute top-0 left-5 right-5 h-[2.5px] rounded-b-full opacity-75"
          style={{ backgroundColor: meta.botanicalHex }}
        />
      ) : (
        <div
          className="absolute left-0 top-2.5 bottom-2.5 w-1 rounded-r-full"
          style={{ backgroundColor: meta.accentHex }}
        />
      )}

      {/* Hierarchy Handles (Top-to-Bottom) */}
      {!isRoot && (
        <Handle
          id="top"
          type="target"
          position={Position.Top}
          className={
            isBotanical
              ? '!w-2 !h-2 !opacity-0 !pointer-events-none !-top-1'
              : '!w-2 !h-2 !border-0 !bg-slate-400/60 dark:!bg-slate-500/70 !-top-1'
          }
        />
      )}
      {childCount > 0 && (
        <Handle
          id="bottom"
          type="source"
          position={Position.Bottom}
          className={
            isBotanical
              ? '!w-2 !h-2 !opacity-0 !pointer-events-none !-bottom-1'
              : '!w-2 !h-2 !border-0 !bg-slate-400/60 dark:!bg-slate-500/70 !-bottom-1'
          }
        />
      )}

      {/* Cross-link / Tour Handles */}
      <Handle
        id="cross-left"
        type="source"
        position={Position.Left}
        className="!w-1.5 !h-1.5 !opacity-0 !pointer-events-none"
      />
      <Handle
        id="cross-left"
        type="target"
        position={Position.Left}
        className="!w-1.5 !h-1.5 !opacity-0 !pointer-events-none"
      />
      <Handle
        id="cross-right"
        type="source"
        position={Position.Right}
        className="!w-1.5 !h-1.5 !opacity-0 !pointer-events-none"
      />
      <Handle
        id="cross-right"
        type="target"
        position={Position.Right}
        className="!w-1.5 !h-1.5 !opacity-0 !pointer-events-none"
      />

      {/* Tour Step Badge */}
      {tourStepNumber !== undefined && (
        <div
          className={[
            'absolute -top-2.5 -right-2 px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wide shadow',
            isBotanical
              ? isTourActive
                ? 'bg-[#e5c17d] text-[#2b2217] animate-pulse'
                : 'bg-[#f1e5d3] text-[#3a2f23] border border-[#c7b396]'
              : isTourActive
                ? 'bg-sky-400 text-slate-950 animate-pulse'
                : 'bg-sky-500/90 text-white',
          ].join(' ')}
        >
          #{tourStepNumber}
        </div>
      )}

      <div className={[isBotanical ? 'pl-0.5' : 'pl-2', 'flex flex-col justify-between h-full'].join(' ')}>
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span
              className={
                isBotanical
                  ? 'shrink-0 p-1.5 rounded-lg border border-white/10'
                  : `shrink-0 p-1 rounded-md ${meta.softBgClass} ${meta.textClass}`
              }
              style={
                isBotanical
                  ? {
                      backgroundColor: `${meta.botanicalHex}22`,
                      color: meta.botanicalHex,
                    }
                  : undefined
              }
            >
              <PillarIcon name={meta.iconName} className="w-3.5 h-3.5" />
            </span>
            <h3
              className={
                isBotanical
                  ? 'font-display font-semibold text-[13px] leading-snug text-[#f4ecde] line-clamp-2'
                  : 'font-display font-semibold text-[13px] leading-snug text-slate-900 dark:text-slate-100 line-clamp-2'
              }
            >
              {t(concept.title, locale)}
            </h3>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            {isStarred && (
              <Star
                className={
                  isBotanical
                    ? 'w-3.5 h-3.5 text-[#e8bf68] fill-[#e8bf68]'
                    : 'w-3.5 h-3.5 text-amber-400 fill-amber-400'
                }
              />
            )}
            {learningStatus === 'learned' && (
              <CheckCircle2
                className={
                  isBotanical ? 'w-3.5 h-3.5 text-[#a4cfa0]' : 'w-3.5 h-3.5 text-emerald-500'
                }
              />
            )}
            {learningStatus === 'review' && (
              <Bookmark
                className={
                  isBotanical ? 'w-3.5 h-3.5 text-[#e4b472]' : 'w-3.5 h-3.5 text-amber-500'
                }
              />
            )}
            {hasSimulator ? (
              <span
                title={t(UI_TEXT.interactiveBadge, locale)}
                className={
                  isBotanical
                    ? 'inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full text-[10px] font-medium bg-[#e5c17d]/20 text-[#efd49d] border border-[#e5c17d]/35'
                    : 'inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full text-[10px] font-medium bg-amber-500/15 text-amber-600 dark:text-amber-300 border border-amber-500/30'
                }
              >
                <Sparkles className="w-2.5 h-2.5" />
              </span>
            ) : hasVisual ? (
              <span
                className={
                  isBotanical
                    ? 'text-[#b6af9e] pt-0.5'
                    : 'text-slate-400 dark:text-slate-500 pt-0.5'
                }
              >
                <GitCompareArrows className="w-3 h-3" />
              </span>
            ) : null}
          </div>
        </div>

        <p
          className={
            isBotanical
              ? 'pl-0.5 text-[11px] leading-tight text-[#d0c8b7] line-clamp-2 mt-1'
              : 'pl-0.5 text-[11px] leading-tight text-slate-500 dark:text-slate-400 line-clamp-2 mt-1'
          }
        >
          <RichText text={t(concept.shortSummary, locale)} />
        </p>
      </div>

      {/* Expand / Collapse Pill at Bottom Center */}
      {childCount > 0 && (
        <button
          type="button"
          aria-label={isExpanded ? t(UI_TEXT.collapseBranch, locale) : t(UI_TEXT.expandBranch, locale)}
          title={isExpanded ? t(UI_TEXT.collapseBranch, locale) : t(UI_TEXT.expandBranch, locale)}
          onClick={(e) => {
            e.stopPropagation();
            toggleExpand(concept.id);
          }}
          className={[
            'nodrag nopan absolute -bottom-3 left-1/2 -translate-x-1/2 z-10',
            'inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold',
            'border shadow-sm transition-transform hover:scale-110 cursor-pointer',
            isBotanical
              ? isExpanded
                ? 'bg-[#e7d6be] text-[#2e251b] border-[#b79d7e] shadow-md'
                : 'bg-[#f4ead9] text-[#3b2f23] border-[#c8b295] shadow-md'
              : isExpanded
                ? 'bg-slate-800 text-slate-100 border-slate-600 dark:bg-slate-700 dark:text-white'
                : 'bg-white text-slate-700 border-slate-300 dark:bg-slate-900 dark:text-slate-200 dark:border-slate-600',
          ].join(' ')}
        >
          {isExpanded ? (
            <>
              <ChevronUp className="w-3 h-3" />
              <span>{childCount}</span>
            </>
          ) : (
            <>
              <span>+{childCount}</span>
              {lensMatchCount > 0 && (
                <span
                  className={
                    isBotanical
                      ? 'px-1 rounded-full bg-[#49523f] text-[#f5ede0] text-[9px] font-bold'
                      : 'px-1 rounded-full bg-sky-500 text-slate-950 text-[9px] font-bold'
                  }
                >
                  {lensMatchCount}
                </span>
              )}
              <ChevronDown className="w-3 h-3" />
            </>
          )}
        </button>
      )}
    </div>
  );
}

export const ConceptTreeNode = memo(ConceptTreeNodeInner);
