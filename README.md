<div align="center">

# CS Atlas

**An interactive visual map of Computer Science — bridging foundational intuition, academic curriculum, and production engineering across 200 bilingual concepts.**

**English** · [Türkçe](README.tr.md)

[![CI](https://github.com/necmettinsnmz/cs_atlas/actions/workflows/ci.yml/badge.svg)](https://github.com/necmettinsnmz/cs_atlas/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-3f4637.svg)](LICENSE)
![React 19](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178c6?logo=typescript&logoColor=white)
![Vite 6](https://img.shields.io/badge/Vite-6-646cff?logo=vite&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-28%20passing-6e9f18?logo=vitest&logoColor=white)

<br />

<img src="docs/screenshots/overview.jpg" alt="CS Atlas — Botanical Tree Canvas Overview" width="100%" />

</div>

---

## Overview

**CS Atlas** reimagines computer science education and engineering reference as a living, zoomable knowledge tree rather than a wall of static notes. Built around the **ACM/IEEE CS2023** core curriculum plus a dedicated **Engineering Craft & Industry Reality** pillar, it lets beginners build jargon-free mental models first and lets engineers drill straight into systems mechanics, tradeoffs, benchmarks, and real-world alternatives.

- **Two-Act Progressive Disclosure:** Every concept separates **Intuition** (*In One Sentence*, plain-language reasoning, everyday analogies, directed SVG flow animations, real-world examples & tool alternatives, prerequisites) from **Engineering** (unified narrative deep dive explaining terms inline, interactive simulators/comparisons, *Use When / Avoid When* decision guides, code snippets, tradeoffs, pitfalls, and cross-branch links) with zero content duplication and automatic reset to Intuition on node navigation.
- **200 Bilingual Concepts (`EN` / `TR`):** Instant hot-switching across `1` root node, `9` core pillars, `47` depth-2 fundamentals, `67` depth-3 internals, `57` depth-4 specialist topics, and `19` depth-5 production frontiers across all 9 pillars.

<div align="center">
  <img src="docs/screenshots/engineering-drawer.jpg" alt="CS Atlas — Engineering Mode Drawer with Decision Guide & Subtopics" width="100%" />
</div>

---

## Key Features

- **Custom Botanical & Dark/Light Canvas (`@xyflow/react` + `@dagrejs/dagre`):** Smooth top-down hierarchical tree layout with procedural tapered SVG tree branches ([branchPath.ts](src/lib/branchPath.ts)), ancestor lineage highlighting, smart parent re-centering on collapse, and adaptive cursor-centered wheel zoom vs. two-finger trackpad pan (`Auto / Mouse / Trackpad` mode switcher).
- **13 Interactive Simulators & Visual Engines:** Hands-on labs embedded inside Engineering mode — including `BigOSimulator`, `BinarySearchSimulator`, `StackQueueSimulator`, `HashTableSimulator`, `CpuCycleSimulator`, `TcpHandshakeSimulator`, `BTreeSimulator`, `DeadlockSimulator`, `VirtualMemorySimulator`, `GitDagSimulator`, `NeuralNetSimulator`, `PublicKeySimulator`, and `CanaryDeploySimulator` — alongside declarative `FlowAnimator` and `CompareVisual` diagrams.
- **4 End-to-End X-Ray System Tours:** Guided cross-branch walkthroughs connecting theory to hardware, OS, networking, and production delivery (*URL in Browser*, *Code to Electrical Signal*, *SQL Query to Disk Bytes*, *Idea to Production*).
- **68 Dual-Mode Quick Checks:** Separate **Intuition** (34) and **Engineering** (34) quizzes across all 9 pillars so foundational checks never spoil advanced technical mechanics prematurely.
- **9 Curriculum & Career Lenses + Search (`Ctrl+K`):** Filter the tree by university year (`1st–4th Year`), career track (`Backend & Systems`, `AI/ML`, `Industry Readiness`), or starred concepts, and search across English/Turkish titles, tags, or similar/substitute technologies (e.g., *Podman*, *Valkey*, *Linux*).
- **Local-First Study Tracking:** Bookmarking, 3-state progress (*Unmarked / Review / Learned*), auto-saved personal study notes (`localStorage`), and Zod-validated JSON Export/Import.

---

## Engineering Highlights

| Area | Implementation |
| --- | --- |
| **Schema & Content Integrity** | Enforced via [Zod](src/data/__tests__/atlasIntegrity.test.ts) tests validating all 200 bilingual nodes across 5 depths and 9 pillars, cross-link graph integrity, simulator bindings, 68 unique `(nodeId, mode)` quizzes, unified Engineering prose thresholds, and zero LaTeX/boilerplate leaks. |
| **Canvas Performance Engine** | React Flow viewport virtualization (`onlyRenderVisibleElements`), 2-stage memoized `computeTreeLayout` caching Dagre coordinates across selection/locale updates ([treeLayout.ts](src/lib/treeLayout.ts)), zoom-triggered Botanical LOD (`zoom < 0.42`), CSS containment, and `React.lazy` code-split simulators ([VisualRenderer.tsx](src/components/visuals/VisualRenderer.tsx)). |
| **Procedural Organic Branches** | Custom Bezier geometry ([branchPath.ts](src/lib/branchPath.ts)) computing depth-scaled tapered trunks, smooth multi-harmonic organic curves, offset drop shadows, and deterministic tangential Y-twigs rendered via `OrganicBranchEdge`. |
| **Browser Input Classification** | Stateful Chromium DPI/zoom-aware wheel vs. trackpad classifier ([inputMode.ts](src/lib/inputMode.ts)) tested against Chrome/Edge `wheelDeltaY` ratios and Firefox `deltaMode` events. |
| **Resizable Two-Act Drawer** | Persisted drag-resizable panel (`440px–1080px`) with scroll-reset mode transitions and inline `<RichText />` formatting ([ConceptDrawer.tsx](src/components/drawer/ConceptDrawer.tsx)). |

---

## Tech Stack

- **UI & Type Safety:** React 19, TypeScript 5.8, Tailwind CSS v4, Lucide Icons, Framer Motion
- **Graph Canvas & Layout:** React Flow (`@xyflow/react`), Dagre (`@dagrejs/dagre`)
- **State & Persistence:** Zustand, `localStorage` + Zod runtime validation
- **Tooling & Quality:** Vite 6, Vitest, Testing Library, GitHub Actions CI

---

## Quick Start

```bash
# 1. Clone the repository
git clone https://github.com/necmettinsnmz/cs_atlas.git
cd cs_atlas

# 2. Install dependencies
npm install

# 3. Start the development server (http://localhost:5173)
npm run dev

# 4. Run schema, graph layout, input heuristic, and state tests
npm run test

# 5. Typecheck and build for production
npm run build
```

---

## Project Structure

```text
src/
├── components/
│   ├── canvas/         # Custom tree nodes, bridge portals, organic branches & cross-links
│   ├── common/         # Shared UI primitives (RichText)
│   ├── drawer/         # Resizable two-act drawer, dual-mode QuickCheckCard & study notes
│   ├── hud/            # TopBar (Lenses, X-Ray Tours, EN/TR, Themes), Search & Progress modals
│   └── visuals/        # FlowAnimator, CompareVisual & 13 interactive simulators
├── data/
│   ├── pillars/        # 9 domain pillars + depth3/ & depth4/ bilingual concept modules
│   ├── lenses.ts       # 9 curriculum & career-path filter lenses
│   ├── quizzes.ts      # 68 dual-mode (34 Intuition + 34 Engineering) quick checks
│   ├── root.ts         # Root concept definition
│   ├── tours.ts        # 4 cross-branch X-Ray walkthroughs
│   └── __tests__/      # Zod & graph integrity test suite
├── lib/                # Organic branch geometry, Dagre layout, input heuristic, storage, i18n
├── store/              # Zustand store & persistence tests
└── types/              # Core TypeScript domain types
```

---

## Contributing & License

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) for commit conventions, bilingual content rules, and required pre-PR checks (`npm run test` & `npm run build`). Release history is tracked in [CHANGELOG.md](CHANGELOG.md).

Licensed under the [MIT License](LICENSE).
