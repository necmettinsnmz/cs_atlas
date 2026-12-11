import { describe, expect, it } from 'vitest';
import { z } from 'zod';
import { ALL_NODES, ATLAS_LENSES, CONCEPT_QUIZZES, GUIDED_TOURS, NODE_MAP } from '../index';
import { SIMULATOR_IDS } from '../../types/atlas';

const BilingualSchema = z.object({
  tr: z.string().trim().min(1),
  en: z.string().trim().min(1),
});

const VisualSpecSchema = z.discriminatedUnion('type', [
  z.object({
    type: z.literal('simulator'),
    simulatorId: z.enum(SIMULATOR_IDS),
  }),
  z.object({
    type: z.literal('flow'),
    nodes: z.array(z.object({ id: z.string().min(1), label: BilingualSchema })).min(2),
    edges: z.array(
      z.object({
        id: z.string().min(1),
        from: z.string().min(1),
        to: z.string().min(1),
        label: BilingualSchema.optional(),
      }),
    ),
    steps: z
      .array(
        z.object({
          label: BilingualSchema,
          description: BilingualSchema,
          activeNodeIds: z.array(z.string().min(1)).min(1),
          activeEdgeIds: z.array(z.string()).optional(),
        }),
      )
      .min(2),
  }),
  z.object({
    type: z.literal('compare'),
    leftTitle: BilingualSchema,
    rightTitle: BilingualSchema,
    rows: z
      .array(
        z.object({
          aspect: BilingualSchema,
          left: BilingualSchema,
          right: BilingualSchema,
        }),
      )
      .min(2),
  }),
]);

const ConceptNodeSchema = z.object({
  id: z.string().min(1),
  parentId: z.string().min(1).nullable(),
  pillarId: z.enum([
    'root',
    'theory',
    'programming',
    'dsa',
    'architecture',
    'os',
    'networking',
    'databases',
    'ai-security',
    'industry',
  ]),
  depth: z.number().int().min(0),
  title: BilingualSchema,
  shortSummary: BilingualSchema,
  tags: z.array(z.string().min(1)).min(1),
  intuition: z.object({
    explanation: BilingualSchema,
    analogy: z.object({
      title: BilingualSchema,
      story: BilingualSchema,
    }),
  }),
  engineering: z.object({
    explanation: BilingualSchema,
    complexityOrMetrics: BilingualSchema.optional(),
    whenToUse: z
      .object({
        useWhen: BilingualSchema,
        avoidWhen: BilingualSchema,
      })
      .optional(),
    tradeoffs: BilingualSchema,
    pitfall: BilingualSchema,
  }),
  examples: z
    .array(
      z.object({
        name: z.string().min(1),
        category: z.string().min(1),
        usage: BilingualSchema,
        alternatives: z
          .array(
            z.object({
              name: z.string().min(1),
              note: BilingualSchema,
            }),
          )
          .min(1)
          .optional(),
      }),
    )
    .min(1),
  prerequisites: z.array(z.string()),
  crossLinks: z.array(
    z.object({
      targetId: z.string().min(1),
      relation: BilingualSchema,
    }),
  ),
  visual: VisualSpecSchema.optional(),
  keyTakeaways: z.array(BilingualSchema).min(1).optional(),
  codeSnippet: z
    .object({
      language: z.string().min(1),
      title: BilingualSchema,
      code: z.string().min(1),
    })
    .optional(),
});

describe('CS Atlas Data Integrity', () => {
  it('contains unique IDs and a single root node', () => {
    const ids = ALL_NODES.map((n) => n.id);
    expect(new Set(ids).size).toBe(ids.length);

    const roots = ALL_NODES.filter((n) => n.parentId === null);
    expect(roots).toHaveLength(1);
    expect(roots[0].id).toBe('root');
  });

  it('validates every concept node against the bilingual Zod schema', () => {
    for (const node of ALL_NODES) {
      const parsed = ConceptNodeSchema.safeParse(node);
      if (!parsed.success) {
        throw new Error(`Invalid node "${node.id}": ${parsed.error.message}`);
      }
      if (node.visual?.type === 'flow') {
        const nodeIds = new Set(node.visual.nodes.map((n) => n.id));
        const edgeIds = new Set(node.visual.edges.map((e) => e.id));
        expect(node.visual.nodes.length, `Flow on "${node.id}" needs nodes`).toBeGreaterThanOrEqual(2);
        expect(node.visual.steps.length, `Flow on "${node.id}" needs steps`).toBeGreaterThanOrEqual(2);
        for (const edge of node.visual.edges) {
          expect(nodeIds.has(edge.from), `Flow edge "${edge.id}" invalid from "${edge.from}" in "${node.id}"`).toBe(true);
          expect(nodeIds.has(edge.to), `Flow edge "${edge.id}" invalid to "${edge.to}" in "${node.id}"`).toBe(true);
        }
        for (const step of node.visual.steps) {
          for (const id of step.activeNodeIds) {
            expect(nodeIds.has(id), `Flow step invalid node "${id}" in "${node.id}"`).toBe(true);
          }
          for (const id of step.activeEdgeIds ?? []) {
            expect(edgeIds.has(id), `Flow step invalid edge "${id}" in "${node.id}"`).toBe(true);
          }
        }
      }
    }
  });

  it('has valid parentId chains with accurate depth and no cycles', () => {
    for (const node of ALL_NODES) {
      if (node.parentId === null) {
        expect(node.depth).toBe(0);
        continue;
      }
      const parent = NODE_MAP[node.parentId];
      expect(parent, `Missing parent "${node.parentId}" for "${node.id}"`).toBeDefined();
      expect(node.depth).toBe(parent.depth + 1);

      // Cycle detection
      const seen = new Set<string>([node.id]);
      let curr = parent;
      while (curr) {
        expect(seen.has(curr.id)).toBe(false);
        seen.add(curr.id);
        curr = curr.parentId ? NODE_MAP[curr.parentId] : (undefined as never);
      }
    }
  });

  it('has valid prerequisites and crossLinks without self-references', () => {
    for (const node of ALL_NODES) {
      for (const preId of node.prerequisites) {
        expect(preId).not.toBe(node.id);
        expect(NODE_MAP[preId], `Broken prerequisite "${preId}" in "${node.id}"`).toBeDefined();
      }
      for (const link of node.crossLinks) {
        expect(link.targetId).not.toBe(node.id);
        expect(
          NODE_MAP[link.targetId],
          `Broken crossLink "${link.targetId}" in "${node.id}"`,
        ).toBeDefined();
      }
    }
  });

  it('has valid guided tours pointing to existing nodes', () => {
    expect(GUIDED_TOURS.length).toBeGreaterThanOrEqual(4);
    for (const tour of GUIDED_TOURS) {
      expect(tour.steps.length).toBeGreaterThanOrEqual(3);
      for (const step of tour.steps) {
        expect(NODE_MAP[step.nodeId], `Broken tour node "${step.nodeId}"`).toBeDefined();
      }
    }
  });

  it('meets v1.0.0 coverage: 200+ nodes, all 9 pillars at depth 3, 4 & 5, 13 simulators wired, and 20+ alternatives', () => {
    expect(ALL_NODES.length).toBeGreaterThanOrEqual(200);

    const pillarsWithDepth3 = new Set(
      ALL_NODES.filter((n) => n.depth === 3).map((n) => n.pillarId),
    );
    expect(pillarsWithDepth3.size).toBe(9);

    const pillarsWithDepth4 = new Set(
      ALL_NODES.filter((n) => n.depth === 4).map((n) => n.pillarId),
    );
    expect(pillarsWithDepth4.size).toBe(9);

    const pillarsWithDepth5 = new Set(
      ALL_NODES.filter((n) => n.depth === 5).map((n) => n.pillarId),
    );
    expect(pillarsWithDepth5.size).toBe(9);

    const usedSimulators = new Set(
      ALL_NODES.flatMap((n) =>
        n.visual?.type === 'simulator' ? [n.visual.simulatorId] : [],
      ),
    );
    for (const simId of SIMULATOR_IDS) {
      expect(usedSimulators.has(simId), `Unused simulator "${simId}"`).toBe(true);
    }

    const examplesWithAlternatives = ALL_NODES.flatMap((n) => n.examples).filter(
      (ex) => (ex.alternatives?.length ?? 0) > 0,
    );
    expect(examplesWithAlternatives.length).toBeGreaterThanOrEqual(20);
  });

  it('validates all curriculum/role lenses and quick-check quizzes', () => {
    expect(ATLAS_LENSES.length).toBeGreaterThanOrEqual(9);
    for (const lens of ATLAS_LENSES) {
      expect(lens.title.tr.trim().length).toBeGreaterThan(0);
      expect(lens.title.en.trim().length).toBeGreaterThan(0);
      for (const nodeId of lens.nodeIds) {
        expect(NODE_MAP[nodeId], `Unknown node "${nodeId}" in lens "${lens.id}"`).toBeDefined();
      }
    }

    const QuizSchema = z.object({
      nodeId: z.string().min(1),
      mode: z.enum(['intuition', 'engineering']),
      question: BilingualSchema,
      options: z.array(BilingualSchema).min(3),
      correctIndex: z.number().int().min(0),
      explanation: BilingualSchema,
    });

    expect(CONCEPT_QUIZZES.length).toBeGreaterThanOrEqual(68);
    const seenQuizKeys = new Set<string>();
    const intuitionPillars = new Set<string>();
    const engineeringPillars = new Set<string>();
    let intuitionCount = 0;
    let engineeringCount = 0;

    for (const quiz of CONCEPT_QUIZZES) {
      const parsed = QuizSchema.safeParse(quiz);
      expect(parsed.success, `Invalid quiz on "${quiz.nodeId}" (${quiz.mode})`).toBe(true);
      expect(quiz.correctIndex).toBeLessThan(quiz.options.length);
      const node = NODE_MAP[quiz.nodeId];
      expect(node, `Missing node "${quiz.nodeId}" for quiz`).toBeDefined();

      const key = `${quiz.nodeId}::${quiz.mode}`;
      expect(seenQuizKeys.has(key), `Duplicate quiz key "${key}"`).toBe(false);
      seenQuizKeys.add(key);

      if (quiz.mode === 'intuition') {
        intuitionCount += 1;
        intuitionPillars.add(node.pillarId);
      } else {
        engineeringCount += 1;
        engineeringPillars.add(node.pillarId);
      }
    }
    expect(intuitionCount).toBeGreaterThanOrEqual(34);
    expect(engineeringCount).toBeGreaterThanOrEqual(34);
    expect(intuitionPillars.size).toBe(9);
    expect(engineeringPillars.size).toBe(9);
  });

  it('enforces expanded multi-paragraph prose, unified engineering narrative, and zero LaTeX placeholders across all 200 nodes', () => {
    const splitParas = (s: string) =>
      s
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean);

    const stripCodeAndCurrency = (s: string) =>
      s
        .replace(/`[^`]*`/g, '')
        .replace(/\$\d+(?:[.,]\d+)?(?:\s*[–-]\s*\$\d+(?:[.,]\d+)?)?/g, '');

    const boxHeadingPrefixRegex = /^\*\*[^*]+:\*\*\s+/;
    const rawLatexRegex = /\$[^$\n]+\$/;
    const forbiddenHeaders = [
      'Temel Mekanizma:',
      'Perde Arkasında Adım Adım:',
      'Ölçek ve Pratik Etki:',
      'Pratikte ve Ölçekte:',
      'Core Mechanism:',
      'Under the Hood Step-by-Step:',
      'Scale & Practical Impact:',
    ];

    for (const node of ALL_NODES) {
      expect(
        splitParas(node.intuition.explanation.tr).length,
        `${node.id} intuition.tr paragraphs`,
      ).toBeGreaterThanOrEqual(3);
      expect(
        splitParas(node.intuition.explanation.en).length,
        `${node.id} intuition.en paragraphs`,
      ).toBeGreaterThanOrEqual(3);
      expect(
        node.intuition.explanation.tr.length,
        `${node.id} intuition.tr length`,
      ).toBeGreaterThanOrEqual(950);
      expect(
        node.intuition.explanation.en.length,
        `${node.id} intuition.en length`,
      ).toBeGreaterThanOrEqual(850);

      const engTrParas = splitParas(node.engineering.explanation.tr);
      const engEnParas = splitParas(node.engineering.explanation.en);

      expect(
        engTrParas.length,
        `${node.id} engineering.tr paragraphs`,
      ).toBeGreaterThanOrEqual(3);
      expect(
        engEnParas.length,
        `${node.id} engineering.en paragraphs`,
      ).toBeGreaterThanOrEqual(3);
      expect(
        node.engineering.explanation.tr.length,
        `${node.id} engineering.tr length`,
      ).toBeGreaterThanOrEqual(1450);
      expect(
        node.engineering.explanation.en.length,
        `${node.id} engineering.en length`,
      ).toBeGreaterThanOrEqual(1250);

      for (const para of engTrParas) {
        expect(
          boxHeadingPrefixRegex.test(para),
          `${node.id} engineering.tr should use unified prose without box heading prefix: "${para.slice(0, 60)}"`,
        ).toBe(false);
      }
      for (const para of engEnParas) {
        expect(
          boxHeadingPrefixRegex.test(para),
          `${node.id} engineering.en should use unified prose without box heading prefix: "${para.slice(0, 60)}"`,
        ).toBe(false);
      }

      for (const forbidden of forbiddenHeaders) {
        expect(
          node.engineering.explanation.tr.includes(forbidden),
          `${node.id} engineering.tr still contains forbidden generic header "${forbidden}"`,
        ).toBe(false);
        expect(
          node.engineering.explanation.en.includes(forbidden),
          `${node.id} engineering.en still contains forbidden generic header "${forbidden}"`,
        ).toBe(false);
      }

      const proseFields = [
        node.shortSummary.tr,
        node.shortSummary.en,
        node.intuition.explanation.tr,
        node.intuition.explanation.en,
        node.intuition.analogy.story.tr,
        node.intuition.analogy.story.en,
        node.engineering.explanation.tr,
        node.engineering.explanation.en,
        node.engineering.tradeoffs.tr,
        node.engineering.tradeoffs.en,
        node.engineering.pitfall.tr,
        node.engineering.pitfall.en,
        node.engineering.whenToUse?.useWhen.tr ?? '',
        node.engineering.whenToUse?.useWhen.en ?? '',
        node.engineering.whenToUse?.avoidWhen.tr ?? '',
        node.engineering.whenToUse?.avoidWhen.en ?? '',
      ];
      for (const field of proseFields) {
        expect(
          field.includes('\\$'),
          `${node.id} contains escaped \\$ placeholder`,
        ).toBe(false);
        expect(
          rawLatexRegex.test(stripCodeAndCurrency(field)),
          `${node.id} contains raw LaTeX $...$ outside code spans: "${field.slice(0, 120)}"`,
        ).toBe(false);
      }

      if (node.depth >= 2) {
        expect(
          node.engineering.whenToUse,
          `${node.id} missing engineering.whenToUse`,
        ).toBeDefined();
      }
    }
  });
});
