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

export { GUIDED_TOURS } from './tours';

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
