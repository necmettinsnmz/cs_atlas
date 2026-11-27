import {
  Compass,
  Sigma,
  Code2,
  GitBranch,
  Cpu,
  Layers,
  Globe,
  Database,
  ShieldCheck,
  Briefcase,
} from 'lucide-react';
import type { PillarMeta } from '../../lib/pillars';

interface PillarIconProps {
  name: PillarMeta['iconName'];
  className?: string;
}

export function PillarIcon({ name, className = 'w-4 h-4' }: PillarIconProps) {
  switch (name) {
    case 'Compass':
      return <Compass className={className} />;
    case 'Sigma':
      return <Sigma className={className} />;
    case 'Code2':
      return <Code2 className={className} />;
    case 'GitBranch':
      return <GitBranch className={className} />;
    case 'Cpu':
      return <Cpu className={className} />;
    case 'Layers':
      return <Layers className={className} />;
    case 'Globe':
      return <Globe className={className} />;
    case 'Database':
      return <Database className={className} />;
    case 'ShieldCheck':
      return <ShieldCheck className={className} />;
    case 'Briefcase':
      return <Briefcase className={className} />;
  }
}
