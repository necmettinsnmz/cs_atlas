# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0] - 2026-11-27

### Added
- **Project Architecture:** Initialized React 19 + TypeScript + Vite 6 + Tailwind CSS v4 + React Flow v12 + Dagre + Framer Motion + Zustand + Zod application.
- **Bilingual CS Taxonomy (51 Nodes):** Added root node, 8 core Computer Science pillars, and 42 concepts with full Turkish and English content (`shortSummary`, `intuition`, `analogy`, `engineering`, `tradeoffs`, `pitfall`, `examples`, `prerequisites`, and `crossLinks`).
- **Top-to-Bottom Tree & X-Ray Cross-Links:** Progressive Top-to-Bottom (`rankdir: 'TB'`) Dagre tree layout with animated cross-branch edges and non-overlapping `BridgePortalNode` jump cards for collapsed branches.
- **Slide-Over Concept Drawer:** Non-navigating side drawer with ancestor breadcrumbs, **Intuition ↔ Engineering** toggle, formatted rich inline text (`RichText`), real-world tech examples, and clickable cross-links.
- **Visual Engine & 6 Interactive Simulators:** `FlowAnimator`, `CompareVisual`, `BigOSimulator`, `BinarySearchSimulator`, `StackQueueSimulator`, `HashTableSimulator`, `CpuCycleSimulator`, and `TcpHandshakeSimulator`.
- **Guided X-Ray Tour & Search:** 7-step *"What happens when you type a URL?"* tour (`TourOverlay`) and `Ctrl+K` bilingual/tool search (`SearchModal`).
- **Themes & Verification:** Dark Atlas (default) and Light Mode toggle, Zod data integrity tests (`atlasIntegrity.test.ts`), and layout/portal overlap tests (`treeLayout.test.ts`).
