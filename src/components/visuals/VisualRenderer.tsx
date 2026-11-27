import type { Locale, VisualSpec } from '../../types/atlas';
import { FlowAnimator } from './FlowAnimator';
import { CompareVisual } from './CompareVisual';
import { BigOSimulator } from './simulators/BigOSimulator';
import { BinarySearchSimulator } from './simulators/BinarySearchSimulator';
import { StackQueueSimulator } from './simulators/StackQueueSimulator';
import { HashTableSimulator } from './simulators/HashTableSimulator';
import { CpuCycleSimulator } from './simulators/CpuCycleSimulator';
import { TcpHandshakeSimulator } from './simulators/TcpHandshakeSimulator';

interface VisualRendererProps {
  visual: VisualSpec;
  locale: Locale;
  accentHex: string;
}

export function VisualRenderer({ visual, locale, accentHex }: VisualRendererProps) {
  switch (visual.type) {
    case 'flow':
      return (
        <FlowAnimator
          nodes={visual.nodes}
          edges={visual.edges}
          steps={visual.steps}
          locale={locale}
          accentHex={accentHex}
        />
      );
    case 'compare':
      return (
        <CompareVisual
          leftTitle={visual.leftTitle}
          rightTitle={visual.rightTitle}
          rows={visual.rows}
          locale={locale}
        />
      );
    case 'simulator':
      switch (visual.simulatorId) {
        case 'big-o':
          return <BigOSimulator locale={locale} />;
        case 'binary-search':
          return <BinarySearchSimulator locale={locale} />;
        case 'stack-queue':
          return <StackQueueSimulator locale={locale} />;
        case 'hash-table':
          return <HashTableSimulator locale={locale} />;
        case 'cpu-cycle':
          return <CpuCycleSimulator locale={locale} />;
        case 'tcp-handshake':
          return <TcpHandshakeSimulator locale={locale} />;
      }
  }
}
