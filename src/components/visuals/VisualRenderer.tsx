import { lazy, Suspense } from 'react';
import type { Locale, VisualSpec } from '../../types/atlas';
import { FlowAnimator } from './FlowAnimator';
import { CompareVisual } from './CompareVisual';

const BigOSimulator = lazy(() =>
  import('./simulators/BigOSimulator').then((m) => ({ default: m.BigOSimulator })),
);
const BinarySearchSimulator = lazy(() =>
  import('./simulators/BinarySearchSimulator').then((m) => ({ default: m.BinarySearchSimulator })),
);
const StackQueueSimulator = lazy(() =>
  import('./simulators/StackQueueSimulator').then((m) => ({ default: m.StackQueueSimulator })),
);
const HashTableSimulator = lazy(() =>
  import('./simulators/HashTableSimulator').then((m) => ({ default: m.HashTableSimulator })),
);
const CpuCycleSimulator = lazy(() =>
  import('./simulators/CpuCycleSimulator').then((m) => ({ default: m.CpuCycleSimulator })),
);
const TcpHandshakeSimulator = lazy(() =>
  import('./simulators/TcpHandshakeSimulator').then((m) => ({ default: m.TcpHandshakeSimulator })),
);
const BTreeSimulator = lazy(() =>
  import('./simulators/BTreeSimulator').then((m) => ({ default: m.BTreeSimulator })),
);
const DeadlockSimulator = lazy(() =>
  import('./simulators/DeadlockSimulator').then((m) => ({ default: m.DeadlockSimulator })),
);
const VirtualMemorySimulator = lazy(() =>
  import('./simulators/VirtualMemorySimulator').then((m) => ({ default: m.VirtualMemorySimulator })),
);
const GitDagSimulator = lazy(() =>
  import('./simulators/GitDagSimulator').then((m) => ({ default: m.GitDagSimulator })),
);
const NeuralNetSimulator = lazy(() =>
  import('./simulators/NeuralNetSimulator').then((m) => ({ default: m.NeuralNetSimulator })),
);
const PublicKeySimulator = lazy(() =>
  import('./simulators/PublicKeySimulator').then((m) => ({ default: m.PublicKeySimulator })),
);
const CanaryDeploySimulator = lazy(() =>
  import('./simulators/CanaryDeploySimulator').then((m) => ({ default: m.CanaryDeploySimulator })),
);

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
    case 'simulator': {
      const renderSim = () => {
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
      };

      return (
        <Suspense
          fallback={
            <div className="rounded-xl border border-slate-200 dark:border-slate-700/80 botanical:border-[#d5c1a6] p-6 text-center text-xs text-slate-400">
              {locale === 'tr' ? 'Simülatör yükleniyor...' : 'Loading simulator...'}
            </div>
          }
        >
          {renderSim()}
        </Suspense>
      );
    }
  }
}
