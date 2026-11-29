import { describe, expect, it } from 'vitest';
import { buildOrganicBranchGeometry } from '../branchPath';

describe('Organic Tapered Branch Geometry', () => {
  it('generates valid closed SVG ribbon and highlight paths without NaN', () => {
    const geom = buildOrganicBranchGeometry({
      id: 'tree-root-dsa',
      sourceX: 0,
      sourceY: 96,
      targetX: -280,
      targetY: 220,
      depth: 1,
    });

    expect(geom.branchPath.startsWith('M ')).toBe(true);
    expect(geom.branchPath.endsWith('Z')).toBe(true);
    expect(geom.branchPath).not.toContain('NaN');
    expect(geom.branchPath).not.toContain('Infinity');
    expect(geom.highlightPath.startsWith('M ')).toBe(true);
    expect(geom.twigPaths.length).toBeGreaterThanOrEqual(1);
    for (const twig of geom.twigPaths) {
      expect(twig.endsWith('Z')).toBe(true);
      expect(twig).not.toContain('NaN');
    }
  });

  it('handles strictly vertical center branches cleanly without degenerate normals', () => {
    const geom = buildOrganicBranchGeometry({
      id: 'tree-root-architecture',
      sourceX: 100,
      sourceY: 96,
      targetX: 100,
      targetY: 212,
      depth: 1,
    });

    expect(geom.branchPath.startsWith('M ')).toBe(true);
    expect(geom.branchPath.endsWith('Z')).toBe(true);
    expect(geom.branchPath).not.toContain('NaN');
    expect(geom.twigPaths).toHaveLength(0);
  });

  it('is deterministic for the same branch id and omits twigs at depth 3+', () => {
    const a = buildOrganicBranchGeometry({
      id: 'tree-db-indexing-btree-internals',
      sourceX: 200,
      sourceY: 300,
      targetX: 420,
      targetY: 430,
      depth: 3,
    });
    const b = buildOrganicBranchGeometry({
      id: 'tree-db-indexing-btree-internals',
      sourceX: 200,
      sourceY: 300,
      targetX: 420,
      targetY: 430,
      depth: 3,
    });

    expect(a.branchPath).toBe(b.branchPath);
    expect(a.twigPaths).toHaveLength(0);
  });
});
