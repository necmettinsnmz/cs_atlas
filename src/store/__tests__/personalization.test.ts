import { beforeEach, describe, expect, it } from 'vitest';
import { CHILDREN_MAP, NODE_MAP } from '../../data';
import { buildAtlasGraph, type ConceptNodeData } from '../../lib/treeLayout';
import { PROGRESS_STORAGE_KEY } from '../../lib/progressStorage';
import { useAtlasStore } from '../useAtlasStore';

describe('Phase 3 Personalization & Lenses', () => {
  beforeEach(() => {
    window.localStorage.clear();
    useAtlasStore.getState().resetProgress();
    useAtlasStore.getState().setActiveLens('all');
  });

  it('persists stars, learning status, and personal notes to localStorage', () => {
    const store = useAtlasStore.getState();
    store.toggleStar('hash-tables');
    store.setNodeStatus('hash-tables', 'learned');
    store.setNodeStatus('tcp-udp', 'review');
    store.setNodeNote('hash-tables', 'O(1) average, watch out for collisions');

    const updated = useAtlasStore.getState();
    expect(updated.starredIds.has('hash-tables')).toBe(true);
    expect(updated.statusById['hash-tables']).toBe('learned');
    expect(updated.statusById['tcp-udp']).toBe('review');
    expect(updated.notesById['hash-tables']).toContain('O(1)');

    const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    expect(raw).not.toBeNull();
    expect(raw!).toContain('hash-tables');
  });

  it('supports JSON export -> reset -> import round-trip and rejects invalid JSON safely', () => {
    const store = useAtlasStore.getState();
    store.toggleStar('dns');
    store.setNodeStatus('dns', 'learned');
    store.setNodeNote('dns', 'UDP port 53 + TTL caching');

    const exported = useAtlasStore.getState().exportProgressJson();
    useAtlasStore.getState().resetProgress();

    expect(useAtlasStore.getState().starredIds.size).toBe(0);
    expect(Object.keys(useAtlasStore.getState().statusById)).toHaveLength(0);

    const bad = useAtlasStore.getState().importProgressJson('{ invalid json');
    expect(bad.ok).toBe(false);

    const ok = useAtlasStore.getState().importProgressJson(exported);
    expect(ok.ok).toBe(true);

    const restored = useAtlasStore.getState();
    expect(restored.starredIds.has('dns')).toBe(true);
    expect(restored.statusById['dns']).toBe('learned');
    expect(restored.notesById['dns']).toBe('UDP port 53 + TTL caching');
  });

  it('dims non-matching branches and propagates lensMatchCount to collapsed parent pillars', () => {
    const { nodes } = buildAtlasGraph({
      nodeMap: NODE_MAP,
      childrenMap: CHILDREN_MAP,
      expandedIds: new Set(['root']),
      selectedNodeId: null,
      showCrossLinks: true,
      activeTour: null,
      locale: 'tr',
      activeLens: 'role-ai',
      starredIds: new Set(),
      statusById: {},
    });

    const byId = Object.fromEntries(nodes.map((n) => [n.id, n.data as ConceptNodeData]));
    // AI & Security and Architecture match role-ai; OS has 0 matches in role-ai
    expect(byId['ai-security'].isLensDimmed).toBe(false);
    expect(byId['ai-security'].lensMatchCount).toBeGreaterThan(0);
    expect(byId['architecture'].isLensDimmed).toBe(false);
    expect(byId['os'].isLensDimmed).toBe(true);
    expect(byId['os'].lensMatchCount).toBe(0);
  });

  it('re-centers camera on parent branch when collapsing a child branch', () => {
    const store = useAtlasStore.getState();

    // Expand 'dsa' -> centers subtree on 'dsa'
    store.toggleExpand('dsa');
    expect(useAtlasStore.getState().expandedIds.has('dsa')).toBe(true);
    expect(useAtlasStore.getState().cameraRequest).toMatchObject({
      targetId: 'dsa',
      mode: 'subtree',
    });

    // Expand 'hash-tables' -> centers subtree on 'hash-tables'
    store.toggleExpand('hash-tables');
    expect(useAtlasStore.getState().cameraRequest).toMatchObject({
      targetId: 'hash-tables',
      mode: 'subtree',
    });

    // Collapse 'hash-tables' -> re-centers on parent branch 'dsa'
    store.toggleExpand('hash-tables');
    expect(useAtlasStore.getState().expandedIds.has('hash-tables')).toBe(false);
    expect(useAtlasStore.getState().cameraRequest).toMatchObject({
      targetId: 'dsa',
      mode: 'subtree',
    });

    // Collapse 'dsa' -> re-centers on parent branch 'root'
    store.toggleExpand('dsa');
    expect(useAtlasStore.getState().expandedIds.has('dsa')).toBe(false);
    expect(useAtlasStore.getState().cameraRequest).toMatchObject({
      targetId: 'root',
      mode: 'subtree',
    });
  });

  it('defaults locale to English ("en") and persists TR/EN toggles', () => {
    expect(useAtlasStore.getState().locale).toBe('en');

    useAtlasStore.getState().setLocale('tr');
    expect(useAtlasStore.getState().locale).toBe('tr');
    expect(window.localStorage.getItem('cs-atlas-locale-v2')).toBe('tr');
    expect(document.documentElement.lang).toBe('tr');

    useAtlasStore.getState().setLocale('en');
    expect(useAtlasStore.getState().locale).toBe('en');
    expect(window.localStorage.getItem('cs-atlas-locale-v2')).toBe('en');
    expect(document.documentElement.lang).toBe('en');
  });

  it('resets readingMode to intuition whenever selectNode or focusNode switches nodes', () => {
    const store = useAtlasStore.getState();

    store.selectNode('caching-redis');
    expect(useAtlasStore.getState().readingMode).toBe('intuition');

    store.setReadingMode('engineering');
    expect(useAtlasStore.getState().readingMode).toBe('engineering');

    store.selectNode('dns');
    expect(useAtlasStore.getState().selectedNodeId).toBe('dns');
    expect(useAtlasStore.getState().readingMode).toBe('intuition');

    store.setReadingMode('engineering');
    expect(useAtlasStore.getState().readingMode).toBe('engineering');

    store.focusNode('virtual-memory');
    expect(useAtlasStore.getState().selectedNodeId).toBe('virtual-memory');
    expect(useAtlasStore.getState().readingMode).toBe('intuition');
  });
});
