import type { ConceptNode } from '../types/atlas';
import { ROOT_NODE } from './root';
import { THEORY_NODES } from './pillars/theory';
import { PROGRAMMING_NODES } from './pillars/programming';
import { DSA_NODES } from './pillars/dsa';
import { ARCHITECTURE_NODES } from './pillars/architecture';
import { OS_NODES } from './pillars/os';
import { NETWORKING_NODES } from './pillars/networking';
import { DATABASES_NODES } from './pillars/databases';
import { AI_SECURITY_NODES } from './pillars/aiSecurity';
import { INDUSTRY_NODES } from './pillars/industry';
import { THEORY_AND_PROG_DEPTH3 } from './pillars/depth3/theoryAndProg';
import { DSA_AND_ARCH_DEPTH3 } from './pillars/depth3/dsaAndArch';
import { OS_AND_NET_DEPTH3 } from './pillars/depth3/osAndNet';
import { DB_AND_AI_DEPTH3 } from './pillars/depth3/dbAndAi';
import { THEORY_AND_PROG_DEPTH4 } from './pillars/depth4/theoryAndProg4';
import { DSA_AND_ARCH_DEPTH4 } from './pillars/depth4/dsaAndArch4';
import { OS_AND_NET_DEPTH4 } from './pillars/depth4/osAndNet4';
import { DB_AND_AI_DEPTH4 } from './pillars/depth4/dbAndAi4';
import { THEORY_AND_PROG_EXPANSION } from './pillars/expansion/theoryAndProgExp';
import { DSA_AND_ARCH_EXPANSION } from './pillars/expansion/dsaAndArchExp';
import { OS_AND_NET_EXPANSION } from './pillars/expansion/osAndNetExp';
import { DB_AND_AI_EXPANSION } from './pillars/expansion/dbAndAiExp';
import { INDUSTRY_EXPANSION } from './pillars/expansion/industryExp';

export { GUIDED_TOURS } from './tours';
export { ATLAS_LENSES, LENS_MAP, getLensMatchedIds } from './lenses';
export {
  CONCEPT_QUIZZES,
  QUIZ_MAP,
  INTUITION_QUIZ_MAP,
  ENGINEERING_QUIZ_MAP,
} from './quizzes';

export const ALL_NODES: ConceptNode[] = [
  ROOT_NODE,
  ...THEORY_NODES,
  ...PROGRAMMING_NODES,
  ...DSA_NODES,
  ...ARCHITECTURE_NODES,
  ...OS_NODES,
  ...NETWORKING_NODES,
  ...DATABASES_NODES,
  ...AI_SECURITY_NODES,
  ...INDUSTRY_NODES,
  ...THEORY_AND_PROG_DEPTH3,
  ...DSA_AND_ARCH_DEPTH3,
  ...OS_AND_NET_DEPTH3,
  ...DB_AND_AI_DEPTH3,
  ...THEORY_AND_PROG_DEPTH4,
  ...DSA_AND_ARCH_DEPTH4,
  ...OS_AND_NET_DEPTH4,
  ...DB_AND_AI_DEPTH4,
  ...THEORY_AND_PROG_EXPANSION,
  ...DSA_AND_ARCH_EXPANSION,
  ...OS_AND_NET_EXPANSION,
  ...DB_AND_AI_EXPANSION,
  ...INDUSTRY_EXPANSION,
];

export const NODE_MAP: Record<string, ConceptNode> = Object.fromEntries(
  ALL_NODES.map((node) => [node.id, node]),
);

export const CHILDREN_MAP: Record<string, string[]> = (() => {
  const map: Record<string, string[]> = {};
  for (const node of ALL_NODES) {
    if (!map[node.id]) {
      map[node.id] = [];
    }
    if (node.parentId) {
      if (!map[node.parentId]) {
        map[node.parentId] = [];
      }
      map[node.parentId].push(node.id);
    }
  }
  return map;
})();

export function getAncestors(nodeId: string): ConceptNode[] {
  const chain: ConceptNode[] = [];
  let current: ConceptNode | undefined = NODE_MAP[nodeId];
  const visited = new Set<string>();

  while (current) {
    if (visited.has(current.id)) break;
    visited.add(current.id);
    chain.unshift(current);
    current = current.parentId ? NODE_MAP[current.parentId] : undefined;
  }

  return chain;
}
