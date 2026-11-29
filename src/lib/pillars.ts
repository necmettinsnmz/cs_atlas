import type { PillarId } from '../types/atlas';

export interface PillarMeta {
  id: PillarId | 'root';
  accentHex: string;
  botanicalHex: string;
  softBgClass: string;
  borderClass: string;
  textClass: string;
  badgeClass: string;
  ringClass: string;
  iconName:
    | 'Compass'
    | 'Sigma'
    | 'Code2'
    | 'GitBranch'
    | 'Cpu'
    | 'Layers'
    | 'Globe'
    | 'Database'
    | 'ShieldCheck'
    | 'Briefcase';
}

export const PILLAR_META: Record<PillarId | 'root', PillarMeta> = {
  root: {
    id: 'root',
    accentHex: '#38bdf8',
    botanicalHex: '#e2d2b5',
    softBgClass: 'bg-sky-500/10',
    borderClass: 'border-sky-500/50',
    textClass: 'text-sky-600 dark:text-sky-400',
    badgeClass: 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/30',
    ringClass: 'ring-sky-500/50',
    iconName: 'Compass',
  },
  theory: {
    id: 'theory',
    accentHex: '#8b5cf6',
    botanicalHex: '#cbbad9',
    softBgClass: 'bg-violet-500/10',
    borderClass: 'border-violet-500/50',
    textClass: 'text-violet-600 dark:text-violet-400',
    badgeClass: 'bg-violet-500/15 text-violet-700 dark:text-violet-300 border-violet-500/30',
    ringClass: 'ring-violet-500/50',
    iconName: 'Sigma',
  },
  programming: {
    id: 'programming',
    accentHex: '#3b82f6',
    botanicalHex: '#adc6d1',
    softBgClass: 'bg-blue-500/10',
    borderClass: 'border-blue-500/50',
    textClass: 'text-blue-600 dark:text-blue-400',
    badgeClass: 'bg-blue-500/15 text-blue-700 dark:text-blue-300 border-blue-500/30',
    ringClass: 'ring-blue-500/50',
    iconName: 'Code2',
  },
  dsa: {
    id: 'dsa',
    accentHex: '#10b981',
    botanicalHex: '#acc8ab',
    softBgClass: 'bg-emerald-500/10',
    borderClass: 'border-emerald-500/50',
    textClass: 'text-emerald-600 dark:text-emerald-400',
    badgeClass: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
    ringClass: 'ring-emerald-500/50',
    iconName: 'GitBranch',
  },
  architecture: {
    id: 'architecture',
    accentHex: '#f59e0b',
    botanicalHex: '#e2c493',
    softBgClass: 'bg-amber-500/10',
    borderClass: 'border-amber-500/50',
    textClass: 'text-amber-600 dark:text-amber-400',
    badgeClass: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30',
    ringClass: 'ring-amber-500/50',
    iconName: 'Cpu',
  },
  os: {
    id: 'os',
    accentHex: '#f43f5e',
    botanicalHex: '#dca99d',
    softBgClass: 'bg-rose-500/10',
    borderClass: 'border-rose-500/50',
    textClass: 'text-rose-600 dark:text-rose-400',
    badgeClass: 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30',
    ringClass: 'ring-rose-500/50',
    iconName: 'Layers',
  },
  networking: {
    id: 'networking',
    accentHex: '#06b6d4',
    botanicalHex: '#a1c7c0',
    softBgClass: 'bg-cyan-500/10',
    borderClass: 'border-cyan-500/50',
    textClass: 'text-cyan-600 dark:text-cyan-400',
    badgeClass: 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border-cyan-500/30',
    ringClass: 'ring-cyan-500/50',
    iconName: 'Globe',
  },
  databases: {
    id: 'databases',
    accentHex: '#6366f1',
    botanicalHex: '#b4bfd6',
    softBgClass: 'bg-indigo-500/10',
    borderClass: 'border-indigo-500/50',
    textClass: 'text-indigo-600 dark:text-indigo-400',
    badgeClass: 'bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border-indigo-500/30',
    ringClass: 'ring-indigo-500/50',
    iconName: 'Database',
  },
  'ai-security': {
    id: 'ai-security',
    accentHex: '#d946ef',
    botanicalHex: '#d7b0c1',
    softBgClass: 'bg-fuchsia-500/10',
    borderClass: 'border-fuchsia-500/50',
    textClass: 'text-fuchsia-600 dark:text-fuchsia-400',
    badgeClass: 'bg-fuchsia-500/15 text-fuchsia-700 dark:text-fuchsia-300 border-fuchsia-500/30',
    ringClass: 'ring-fuchsia-500/50',
    iconName: 'ShieldCheck',
  },
  industry: {
    id: 'industry',
    accentHex: '#14b8a6',
    botanicalHex: '#a9cab9',
    softBgClass: 'bg-teal-500/10',
    borderClass: 'border-teal-500/50',
    textClass: 'text-teal-600 dark:text-teal-400',
    badgeClass: 'bg-teal-500/15 text-teal-700 dark:text-teal-300 border-teal-500/30',
    ringClass: 'ring-teal-500/50',
    iconName: 'Briefcase',
  },
};

export function getPillarMeta(pillarId: PillarId | 'root'): PillarMeta {
  return PILLAR_META[pillarId];
}
