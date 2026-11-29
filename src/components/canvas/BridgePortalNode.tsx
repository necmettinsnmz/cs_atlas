import { memo } from 'react';
import { Handle, Position, type NodeProps, type Node } from '@xyflow/react';
import { ArrowUpRight } from 'lucide-react';
import type { BridgePortalData } from '../../lib/treeLayout';
import { getPillarMeta } from '../../lib/pillars';
import { t, UI_TEXT } from '../../lib/i18n';
import { useAtlasStore } from '../../store/useAtlasStore';

type BridgePortalNodeType = Node<BridgePortalData, 'bridgePortal'>;

function BridgePortalNodeInner({ data }: NodeProps<BridgePortalNodeType>) {
  const { targetConcept, locale } = data;
  const theme = useAtlasStore((s) => s.theme);
  const focusNode = useAtlasStore((s) => s.focusNode);
  const meta = getPillarMeta(targetConcept.pillarId);
  const isBotanical = theme === 'botanical';

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        focusNode(targetConcept.id);
      }}
      className={
        isBotanical
          ? 'nodrag nopan w-full h-full rounded-2xl border border-dashed border-[#8d745a] bg-[#f4eadc]/95 hover:bg-[#faf2e6] px-3 py-2 text-left shadow-md transition-all hover:scale-[1.03] cursor-pointer flex items-center justify-between gap-2'
          : 'nodrag nopan w-full h-full rounded-xl border border-dashed border-slate-400 dark:border-slate-500 bg-white/90 dark:bg-slate-900/90 hover:bg-slate-50 dark:hover:bg-slate-800 px-3 py-2 text-left shadow-md transition-all hover:scale-[1.03] cursor-pointer flex items-center justify-between gap-2'
      }
    >
      <Handle
        id="portal-top"
        type="target"
        position={Position.Top}
        className="!w-1.5 !h-1.5 !opacity-0 !pointer-events-none"
      />
      <Handle
        id="portal-left"
        type="target"
        position={Position.Left}
        className="!w-1.5 !h-1.5 !opacity-0 !pointer-events-none"
      />
      <Handle
        id="portal-right"
        type="target"
        position={Position.Right}
        className="!w-1.5 !h-1.5 !opacity-0 !pointer-events-none"
      />

      <div className="min-w-0">
        <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 botanical:text-[#6f5b46]">
          <span
            className="w-2 h-2 rounded-full shrink-0"
            style={{ backgroundColor: isBotanical ? meta.botanicalHex : meta.accentHex }}
          />
          <span className="truncate">{t(UI_TEXT.bridgePortalHint, locale)}</span>
        </div>
        <div className="font-display font-semibold text-xs text-slate-900 dark:text-slate-100 botanical:text-[#33291e] truncate mt-0.5">
          {t(targetConcept.title, locale)}
        </div>
      </div>

      <span
        className={
          isBotanical
            ? 'shrink-0 p-1 rounded-lg bg-[#3f4637] text-[#f3eadc]'
            : `shrink-0 p-1 rounded-lg ${meta.softBgClass} ${meta.textClass}`
        }
      >
        <ArrowUpRight className="w-3.5 h-3.5" />
      </span>
    </button>
  );
}

export const BridgePortalNode = memo(BridgePortalNodeInner);
