export type Locale = 'tr' | 'en';

export type ReadingMode = 'intuition' | 'engineering';

export type Theme = 'botanical' | 'dark' | 'light';

export type PillarId =
  | 'theory'
  | 'programming'
  | 'dsa'
  | 'architecture'
  | 'os'
  | 'networking'
  | 'databases'
  | 'ai-security'
  | 'industry';

export const SIMULATOR_IDS = [
  'big-o',
  'binary-search',
  'stack-queue',
  'hash-table',
  'cpu-cycle',
  'tcp-handshake',
  'btree',
  'deadlock',
  'virtual-memory',
  'git-dag',
  'neural-net',
  'public-key',
  'canary-deploy',
] as const;

export type SimulatorId = (typeof SIMULATOR_IDS)[number];

export interface BilingualText {
  tr: string;
  en: string;
}

export interface ToolAlternative {
  name: string;
  note: BilingualText;
}

export interface RealWorldExample {
  name: string;
  category: string;
  usage: BilingualText;
  alternatives?: ToolAlternative[];
}

export interface FlowNodeSpec {
  id: string;
  label: BilingualText;
}

export interface FlowEdgeSpec {
  id: string;
  from: string;
  to: string;
  label?: BilingualText;
}

export interface FlowStep {
  label: BilingualText;
  description: BilingualText;
  activeNodeIds: string[];
  activeEdgeIds?: string[];
}

export interface CompareRow {
  aspect: BilingualText;
  left: BilingualText;
  right: BilingualText;
}

export type VisualSpec =
  | {
      type: 'simulator';
      simulatorId: SimulatorId;
    }
  | {
      type: 'flow';
      nodes: FlowNodeSpec[];
      edges: FlowEdgeSpec[];
      steps: FlowStep[];
    }
  | {
      type: 'compare';
      leftTitle: BilingualText;
      rightTitle: BilingualText;
      rows: CompareRow[];
    };

export interface CrossLink {
  targetId: string;
  relation: BilingualText;
}

export interface ConceptNode {
  id: string;
  parentId: string | null;
  pillarId: PillarId | 'root';
  depth: number;
  title: BilingualText;
  shortSummary: BilingualText;
  tags: string[];
  intuition: {
    explanation: BilingualText;
    analogy: {
      title: BilingualText;
      story: BilingualText;
    };
  };
  engineering: {
    explanation: BilingualText;
    complexityOrMetrics?: BilingualText;
    whenToUse?: {
      useWhen: BilingualText;
      avoidWhen: BilingualText;
    };
    tradeoffs: BilingualText;
    pitfall: BilingualText;
  };
  examples: RealWorldExample[];
  prerequisites: string[];
  crossLinks: CrossLink[];
  visual?: VisualSpec;
  keyTakeaways?: BilingualText[];
  codeSnippet?: {
    language: string;
    title: BilingualText;
    code: string;
  };
}

export interface TourStep {
  nodeId: string;
  title: BilingualText;
  narrative: BilingualText;
}

export interface GuidedTour {
  id: string;
  title: BilingualText;
  description: BilingualText;
  steps: TourStep[];
}

export type LearningStatus = 'none' | 'review' | 'learned';

export type LensId =
  | 'all'
  | 'starred'
  | 'year-1'
  | 'year-2'
  | 'year-3'
  | 'year-4'
  | 'role-backend'
  | 'role-ai'
  | 'role-industry';

export interface AtlasLens {
  id: LensId;
  category: 'general' | 'semester' | 'role';
  title: BilingualText;
  description: BilingualText;
  nodeIds: string[];
}

export interface ConceptQuiz {
  nodeId: string;
  mode: ReadingMode;
  question: BilingualText;
  options: BilingualText[];
  correctIndex: number;
  explanation: BilingualText;
}

export interface UserProgressExport {
  version: 1;
  exportedAt: string;
  starredIds: string[];
  statusById: Record<string, Exclude<LearningStatus, 'none'>>;
  notesById: Record<string, string>;
}
