import { describe, expect, it } from 'vitest';
import { CHILDREN_MAP, NODE_MAP } from '../../data';
import { buildAtlasGraph, computeTreeLayout, computeVisibleNodeIds } from '../treeLayout';

describe('Top-to-Bottom Tree Layout & Cross-Links', () => {
  it('shows only root + 9 pillars in initial collapsed state', () => {
    const visible = computeVisibleNodeIds(new Set(['root']), CHILDREN_MAP, 'root');
    expect(visible).toContain('root');
    expect(visible).toHaveLength(10); // 1 root + 9 pillars
  });

  it('places children strictly below parents in Top-to-Bottom (TB) layout', () => {
    const expanded = new Set(['root', 'dsa']);
    const { nodes } = buildAtlasGraph({
      nodeMap: NODE_MAP,
      childrenMap: CHILDREN_MAP,
      expandedIds: expanded,
      selectedNodeId: null,
      showCrossLinks: true,
      activeTour: null,
      locale: 'tr',
    });

    const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
    expect(byId['dsa'].position.y).toBeGreaterThan(byId['root'].position.y);
    expect(byId['big-o'].position.y).toBeGreaterThan(byId['dsa'].position.y);
    expect(byId['hash-tables'].position.y).toBeGreaterThan(byId['dsa'].position.y);
  });

  it('creates Bridge Portal nodes for cross-links pointing into collapsed branches', () => {
    // Expand only 'dsa', select 'hash-tables' which cross-links to collapsed 'caching-redis' & 'cryptography'
    const expanded = new Set(['root', 'dsa']);
    const { nodes, edges } = buildAtlasGraph({
      nodeMap: NODE_MAP,
      childrenMap: CHILDREN_MAP,
      expandedIds: expanded,
      selectedNodeId: 'hash-tables',
      showCrossLinks: true,
      activeTour: null,
      locale: 'tr',
    });

    const portalNodes = nodes.filter((n) => n.type === 'bridgePortal');
    const portalIds = portalNodes.map((n) => n.id);
    expect(portalIds).toContain('bridge-caching-redis');
    expect(portalIds).toContain('bridge-cryptography');

    // Ensure Bridge Portal nodes sit strictly below tree nodes without overlapping siblings
    const treeNodes = nodes.filter((n) => n.type === 'conceptTree');
    for (const portal of portalNodes) {
      for (const treeNode of treeNodes) {
        expect(portal.position.y).toBeGreaterThan(
          treeNode.position.y + (treeNode.height ?? 0),
        );
      }
    }

    const crossEdges = edges.filter((e) => e.type === 'crossLink');
    expect(crossEdges.length).toBeGreaterThanOrEqual(2);
  });

  it('connects cross-links directly when both branches are expanded (no portal needed)', () => {
    const expanded = new Set([
      'root',
      'dsa',
      'big-o',
      'hash-tables',
      'collision-resolution',
      'robin-hood-swisstable',
      'databases',
      'relational-sql',
      'normalization-joins',
      'ai-security',
      'industry',
      'dev-tooling',
      'cicd-deployment',
    ]);
    const { nodes, edges } = buildAtlasGraph({
      nodeMap: NODE_MAP,
      childrenMap: CHILDREN_MAP,
      expandedIds: expanded,
      selectedNodeId: 'hash-tables',
      showCrossLinks: true,
      activeTour: null,
      locale: 'en',
    });

    const portalIds = nodes.filter((n) => n.type === 'bridgePortal').map((n) => n.id);
    expect(portalIds).toHaveLength(0);

    const edgeIds = edges.map((e) => e.id);
    expect(edgeIds).toContain('cross-hash-tables-caching-redis');
    expect(edgeIds).toContain('cross-hash-tables-cryptography');
  });

  it('maintains strictly increasing Top-to-Bottom y coordinates down to depth 3', () => {
    const expanded = new Set([
      'root',
      'databases',
      'db-indexing',
      'dsa',
      'hash-tables',
    ]);
    const { nodes } = buildAtlasGraph({
      nodeMap: NODE_MAP,
      childrenMap: CHILDREN_MAP,
      expandedIds: expanded,
      selectedNodeId: null,
      showCrossLinks: true,
      activeTour: null,
      locale: 'tr',
    });

    const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
    expect(byId['databases'].position.y).toBeGreaterThan(byId['root'].position.y);
    expect(byId['db-indexing'].position.y).toBeGreaterThan(byId['databases'].position.y);
    expect(byId['btree-internals'].position.y).toBeGreaterThan(byId['db-indexing'].position.y);
    expect(byId['collision-resolution'].position.y).toBeGreaterThan(byId['hash-tables'].position.y);
  });

  it('maintains strictly increasing Top-to-Bottom y coordinates down to depth 4', () => {
    const expanded = new Set([
      'root',
      'databases',
      'db-indexing',
      'btree-internals',
    ]);
    const { nodes } = buildAtlasGraph({
      nodeMap: NODE_MAP,
      childrenMap: CHILDREN_MAP,
      expandedIds: expanded,
      selectedNodeId: null,
      showCrossLinks: true,
      activeTour: null,
      locale: 'tr',
    });

    const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
    expect(byId['databases'].position.y).toBeGreaterThan(byId['root'].position.y);
    expect(byId['db-indexing'].position.y).toBeGreaterThan(byId['databases'].position.y);
    expect(byId['btree-internals'].position.y).toBeGreaterThan(byId['db-indexing'].position.y);
    expect(byId['covering-composite-index'].position.y).toBeGreaterThan(
      byId['btree-internals'].position.y,
    );
  });

  it('maintains strictly increasing Top-to-Bottom y coordinates down to depth 5', () => {
    const expanded = new Set([
      'root',
      'dsa',
      'hash-tables',
      'collision-resolution',
      'robin-hood-swisstable',
    ]);
    const { nodes } = buildAtlasGraph({
      nodeMap: NODE_MAP,
      childrenMap: CHILDREN_MAP,
      expandedIds: expanded,
      selectedNodeId: null,
      showCrossLinks: true,
      activeTour: null,
      locale: 'tr',
    });

    const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
    expect(byId['robin-hood-swisstable'].position.y).toBeGreaterThan(
      byId['collision-resolution'].position.y,
    );
    expect(byId['simd-swiss-table-probing'].position.y).toBeGreaterThan(
      byId['robin-hood-swisstable'].position.y,
    );
  });

  it('produces identical graph output when reusing precomputedLayout across state changes', () => {
    const expanded = new Set(['root', 'dsa', 'hash-tables']);
    const precomputed = computeTreeLayout(NODE_MAP, CHILDREN_MAP, expanded);

    const direct = buildAtlasGraph({
      nodeMap: NODE_MAP,
      childrenMap: CHILDREN_MAP,
      expandedIds: expanded,
      selectedNodeId: 'hash-tables',
      showCrossLinks: true,
      activeTour: null,
      locale: 'en',
    });

    const cached = buildAtlasGraph({
      nodeMap: NODE_MAP,
      childrenMap: CHILDREN_MAP,
      expandedIds: expanded,
      selectedNodeId: 'hash-tables',
      showCrossLinks: true,
      activeTour: null,
      locale: 'en',
      precomputedLayout: precomputed,
    });

    expect(cached.nodes.map((n) => ({ id: n.id, position: n.position }))).toEqual(
      direct.nodes.map((n) => ({ id: n.id, position: n.position })),
    );
    expect(cached.edges.map((e) => e.id)).toEqual(direct.edges.map((e) => e.id));
  });
});
