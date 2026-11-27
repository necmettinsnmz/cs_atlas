import type { Locale, VisualSpec } from '../../types/atlas';
import { FlowAnimator } from './FlowAnimator';
import { CompareVisual } from './CompareVisual';
import { BigOSimulator } from './simulators/BigOSimulator';
import { BinarySearchSimulator } from './simulators/BinarySearchSimulator';
import { StackQueueSimulator } from './simulators/StackQueueSimulator';
import { HashTableSimulator } from './simulators/HashTableSimulator';
import { CpuCycleSimulator } from './simulators/CpuCycleSimulator';
import { TcpHandshakeSimulator } from './simulators/TcpHandshakeSimulator';
import { BTreeSimulator } from './simulators/BTreeSimulator';
import { DeadlockSimulator } from './simulators/DeadlockSimulator';
import { VirtualMemorySimulator } from './simulators/VirtualMemorySimulator';
import { GitDagSimulator } from './simulators/GitDagSimulator';
import { NeuralNetSimulator } from './simulators/NeuralNetSimulator';
import { PublicKeySimulator } from './simulators/PublicKeySimulator';
import { CanaryDeploySimulator } from './simulators/CanaryDeploySimulator';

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
        case 'btree':
          return <BTreeSimulator locale={locale} />;
        case 'deadlock':
          return <DeadlockSimulator locale={locale} />;
        case 'virtual-memory':
          return <VirtualMemorySimulator locale={locale} />;
        case 'git-dag':
          return <GitDagSimulator locale={locale} />;
        case 'neural-net':
          return <NeuralNetSimulator locale={locale} />;
        case 'public-key':
          return <PublicKeySimulator locale={locale} />;
        case 'canary-deploy':
          return <CanaryDeploySimulator locale={locale} />;
      }
  }
}
