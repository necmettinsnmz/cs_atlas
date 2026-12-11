# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-12-11

### Added
- **200-Node Expansion Across Depth 4 & Depth 5 (`src/data/pillars/expansion/**`, `src/data/index.ts`):** Expanded CS Atlas from 151 to **200 bilingual concepts** across all 9 pillars and 5 depths by adding **30 new Depth-4** concepts (e.g., `sat-smt-solvers`, `segment-tree-fenwick`, `zero-copy-io-uring`, `epoll-kqueue-reactor`, `passkeys-webauthn-fido2`, `flamegraphs-ebpf-profiling`) and **19 new Depth-5** frontier concepts (`bidirectional-a-star-contraction`, `inline-caches-deoptimization`, `paged-attention-vllm`, `lock-free-ring-buffer`, `work-stealing-schedulers`, `xdp-kernel-bypass`, `anycast-ddos-scrubbing`, `lsm-compaction-write-amp`, `distributed-truetime-spanner`, `speculative-decoding-moe`, `progressive-delivery-argo`, etc.), complete with full Intuition & unified Engineering prose, visuals, code snippets, and verified cross-links.
- **Depth-5 & Two-Stage Layout Tests (`atlasIntegrity.test.ts`, `treeLayout.test.ts`):** Enforced `ALL_NODES.length >= 200` and `pillarsWithDepth5.size === 9`, Depth-5 monotonic Y-layout ordering, and `precomputedLayout` parity.

### Performance
- **Two-Stage Memoized Dagre Layout (`treeLayout.ts`, `AtlasCanvas.tsx`):** Extracted `computeTreeLayout` so `dagre.layout(g)` runs only when `expandedIds` changes—selection, starring, status updates, tours, and language switches reuse cached coordinates without re-laying out the graph.
- **Viewport Virtualization & Zoom LOD (`AtlasCanvas.tsx`, `OrganicBranchEdge.tsx`, `branchPath.ts`):** Enabled React Flow `onlyRenderVisibleElements`, wrapped `OrganicBranchEdge` in `memo(...)`, and added zoom-level Detail Scaling (`zoom < 0.42`) skipping shadow/twig SVG paths when zoomed out alongside lighter Depth-5 branch tapering.
- **GPU Compositor Cleanup & Lazy Simulators (`ConceptTreeNode.tsx`, `index.css`, `VisualRenderer.tsx`):** Removed expensive `backdrop-blur-md` cards and `mix-blend-mode: multiply` paper grain blending, added `.atlas-dense` transition bypass above 45 nodes + CSS `[contain:layout_style]`, and split all 13 interactive simulators into on-demand `React.lazy` chunks.

## [0.9.0] - 2026-12-01

### Changed
- **Auto-Reset to Intuition Mode (`useAtlasStore.ts`, `ConceptDrawer.tsx`):** Every `selectNode` and `focusNode` navigation now automatically resets `readingMode` to `'intuition'` and scrolls the drawer body back to the top so each newly opened topic starts cleanly from Intuition regardless of the previous tab state.
- **Unified Flowing Engineering Deep Dive (`ConceptDrawer.tsx`, `i18n.ts`):** Removed the 3-card numbered subtopic split (`renderEngineeringSubtopics`) and switched Engineering `Technical Deep Dive` back to a cohesive unified narrative prose layout matching Intuition's reading flow.
- **151-Node Pedagogical Depth & Accessibility Overhaul (`src/data/**`):** Expanded both `intuition.explanation` (3–4 paragraphs, `>= 950` TR / `>= 850` EN chars) and `engineering.explanation` (3–4 paragraphs, `>= 1,450` TR / `>= 1,250` EN chars) across all 151 bilingual concepts, teaching core subtopics progressively while explaining technical terms, acronyms, and mechanisms inline for non-specialist readers.
- **Dagre SVG Directed Flow Diagrams (`FlowAnimator.tsx`, `osAndNet4.ts`):** Rebuilt `FlowAnimator` from a flat flexbox chain into a true `@dagrejs/dagre` directed SVG graph supporting branching paths, cyclic back-arcs routed cleanly underneath nodes, dynamic `ranksep` sizing based on edge-label width, layered Z-ordering (edges -> nodes -> label pills), and clickable step progress dots; fixed node ordering on `bgp-internet-backbone`.

### Fixed & Added
- **LaTeX `$` & Escaped `\$` Placeholder Cleanup (`src/data/**`):** Removed all raw LaTeX `$...$` strings (e.g., `$G = (V, E)$`, `$2^k$`, `$(T_1, ..., T_n)$`) and escaped `\$` currency literals, replacing math notation with backticks and Unicode symbols.
- **Regression Guards (`atlasIntegrity.test.ts`, `personalization.test.ts`):** Updated integrity tests to allow optional `visual` definitions while validating flow graph node/edge integrity, enforcing unified expanded prose minimums, forbidding `**Heading:**` box prefixes, blocking stray `\$`/LaTeX `$...$` placeholders, and testing `readingMode` auto-reset on node switching.

## [0.8.1] - 2026-11-29

### Changed
- **Commercial Canvas Presentation & Meta (`AtlasCanvas.tsx`, `i18n.ts`, `index.html`):** Removed the bottom-center personal usage hint pill so the canvas renders cleanly like a production product, updated `<html lang="en">`, and added a concise English SEO `<meta name="description">`.
- **English Default & `EN | TR` Switcher Order (`useAtlasStore.ts`, `TopBar.tsx`):** Switched the default first-visit locale to `'en'` (`cs-atlas-locale-v2` persistence + live `document.documentElement.lang` synchronization) and placed `EN` on the left and `TR` on the right in the top bar toggle.
- **Rich Inline Formatting in Engineering Subheadings (`ConceptDrawer.tsx`):** Rendered numbered subtopic headings through `<RichText />` so inline code tokens like `` `O(1)` `` format properly without raw backticks.

## [0.8.0] - 2026-11-29

### Changed
- **Strict Two-Act Sezgi vs Engineering Mode Separation (`ConceptDrawer.tsx`, `i18n.ts`):** Split the concept drawer into two zero-overlap pedagogical acts with only `Kişisel Notum` and header controls shared across tabs:
  - **Sezgi (Sıfırdan) Tab:** `Tek Cümlede Öz`, multi-paragraph foundational intuition (with zero engineering spoilers), `Günlük Hayat Analojisi`, `flow` step-by-step visuals, `Güncel & Popüler Örnekler` (+ `Benzer / İkame Araçlar`), `Önce Bilmen Gerekenler`, mode-specific `Sezgi Kontrolü`, and a bottom CTA button switching cleanly to Mühendis Modu and scrolling to top.
  - **Mühendis Modu Tab:** Starts directly with numbered, topic-specific subtopic cards (`01`/`02`/`03`), followed by `compare`/`simulator` visuals, `Karar Rehberi (whenToUse)`, `Pratik Kod / Komut`, `Akılda Kalacak Önemli Noktalar`, `Ödünleşimler`, `Bunu Bilmezsen Ne Olur?`, `Diğer Dallarla İlişkisi (X-Ray)`, mode-specific `Mühendislik Kontrolü`, and a bottom CTA back to Sezgi.
- **151-Node Content & Subheading Overhaul (`src/data/**`):** Rewrote `intuition.explanation` and `engineering.explanation` (TR & EN) across all 151 nodes so every Engineering paragraph carries a genuine, unique, topic-specific subheading (`**Alt Başlık:** ...`), removing all generic boilerplate headers (`Temel Mekanizma:`, `Perde Arkasında Adım Adım:`, `Ölçek ve Pratik Etki:`, etc.).

### Added
- **Dual-Mode Quizzes (`src/types/atlas.ts`, `src/data/quizzes.ts`, `QuickCheckCard.tsx`):** Added `mode: 'intuition' | 'engineering'` to `ConceptQuiz` and authored 34 new `intuition` quizzes alongside the 34 `engineering` quizzes (68 total across all 9 pillars) so Sezgi mode never spoils Engineering-only topics like De Morgan's Law.
- **Pedagogical Subheading & Dual-Quiz Integrity Gates (`src/data/__tests__/atlasIntegrity.test.ts`):** Enforced `>= 68` unique `(nodeId, mode)` quizzes across all 9 pillars, `/^\*\*[^*]+:\*\*\s+\S+/` formatting on every Engineering paragraph across all 151 nodes, and zero forbidden generic headers.

## [0.7.1] - 2026-11-29

### Improved
- **Organic Branch Polish (`src/lib/branchPath.ts`, `OrganicBranchEdge.tsx`):** Removed the pale centerline highlight that visually split branches, added multi-harmonic natural organic curvature and slight bark-width imperfection even on vertical center limbs, and replaced straight perpendicular twigs with graceful tangentially forking curved Y-twigs with soft rounded tips.
- **Clearer Theme Toggle Icon (`TopBar.tsx`):** Replaced the bell-like `TreePine` icon with `Leaf` for the Botanical theme indicator.

## [0.7.0] - 2026-11-29

### Added
- **Botanical Parchment & Organic Tree-Branch Theme (Default 3rd Theme):** Added `'botanical'` alongside `'dark'` and `'light'` (`cs-atlas-theme-v2` persistence + 3-way `TreePine -> Moon -> Sun` switcher in `TopBar`), featuring warm radial parchment paper grain background, matte forest-olive node cards (`#3e4535`), warm cream `+N` expand pills, pastel earth-tone pillar icon accents (`botanicalHex`), and matching warm surfaces across `TopBar`, `ConceptDrawer`, `BridgePortalNode`, `CrossLinkEdge`, `MiniMap`, `SearchModal`, `ProgressModal`, and `TourOverlay`.
- **Custom Tapered Organic Branch Edges (`src/lib/branchPath.ts`, `OrganicBranchEdge.tsx`):** Replaced flat tree lines in Botanical mode with cubic Bézier tapered woody branch polygons tapering smoothly by tree depth (`14.5px -> 4.2px` trunk limbs down to `5.8px -> 1.9px` leaves), sunlit bark centerline highlights, deterministic mini-twigs on upper limbs, 60fps offset ground shadows, and ancestor-path highlighting on node selection.
- **Branch Geometry Tests:** Added `src/lib/__tests__/branchPath.test.ts` validating closed ribbon generation, zero-`dx` vertical edge safety, and deterministic twigs.

## [0.6.1] - 2026-11-28

### Fixed
- **Chrome Zoom / DPI Resilient Mouse-vs-Trackpad Auto-Detection (`src/lib/inputMode.ts`, `AtlasCanvas.tsx`):** Replaced strict `wheelDeltaY % 120` / `>= 100` thresholds with a Chromium 3x trackpad-ratio check plus zoomed mouse-delta support (`>= 48px`) and stateful gesture locking (`createWheelGestureClassifier`), preventing Chrome browser zoom or Windows scaling from misclassifying physical mouse wheel ticks as trackpad panning.

## [0.6.0] - 2026-11-28

### Added
- **Unified Mouse Wheel Zoom + Auto Trackpad Pan (`src/lib/inputMode.ts`, `AtlasCanvas.tsx`):** Automatically distinguishes discrete mouse-wheel notches (crisp cursor-centered zoom) from two-finger trackpad scroll streams (2D pan) and `ctrlKey` pinch-to-zoom, alongside a bottom-left `Auto / Mouse / Trackpad` override switcher persisted to `localStorage` and unit-tested in `src/lib/__tests__/inputMode.test.ts`.
- **Horizontally Resizable Slide-Over Drawer (`ConceptDrawer.tsx`):** Added left-edge drag handle (`440px–1080px`, `localStorage`-persisted) plus a 1-click header **Widen / Restore** toggle (`Maximize2`/`Minimize2`).
- **Focused Engineering Mode + Decision Guide (`whenToUse`):** Removed `In One Sentence`, `Real-World Examples`, and `Prerequisites` redundancy from **Engineering Mode**, added a structured 2-column **Engineering Decision Guide (*Use When / Avoid When*)**, and rendered `\n\n`-separated multi-paragraph explanations across both modes.
- **Deep Multi-Paragraph Pedagogical Rewrite Across All 151 Nodes:** Expanded `intuition.explanation` (2–3 clear beginner paragraphs) and `engineering.explanation` (3–4 structured step-by-step paragraphs explaining every technical term in plain engineering prose) plus `engineering.whenToUse` on every depth `>= 2` concept, enforced programmatically by `atlasIntegrity.test.ts`.

## [0.5.0] - 2026-11-27

### Added
- **9th Pillar — Engineering Craft & Industry (+24 Beginner-First Nodes → 151 Total Nodes):** Added `src/data/pillars/industry.ts` covering Software Roles (*Frontend/Backend/Mobile, DevOps/SRE/Platform, Data/AI/AppSec*), Engineering Culture (*Code Review & PRs, Design Docs & RFC/ADR, Technical Debt, Blameless Postmortems*), Developer Tooling (*Terminal & CLI Pipes, CI/CD & Safe Deploys, Observability Logs/Metrics/Traces, Systematic Debugging & Flamegraphs, Feature Flags, OpenTelemetry*), Production Reality (*Capacity Estimation, SLI/SLO/SLA & Error Budgets, Open-Source Licenses & Build vs Buy*), and Modern Tech Shifts (*AI-Assisted Engineering vs Vibe Coding, Cloud FinOps & Simplicity*).
- **Real-World Tool Alternatives (`alternatives` / İkame Araçlar):** Extended `RealWorldExample` schema, `ConceptDrawer`, and `SearchModal` indexing so major tools display explained substitutes (e.g. *Linux ↔ Windows/macOS/FreeBSD, Docker ↔ Podman/containerd, PostgreSQL ↔ MySQL/SQLite/DuckDB, Redis ↔ Valkey/Memcached, GitHub ↔ GitLab/Bitbucket/Gitea, NGINX ↔ HAProxy/Caddy, Kafka ↔ RabbitMQ/NATS/SQS, Gemini ↔ Claude/GPT/open-weight models*).
- **13th Interactive Simulator (`CanaryDeploySimulator`):** Wired into `cicd-deployment`, letting learners compare **Big Bang**, **Blue-Green**, and **Canary (0–100%)**, inject a hidden `v2` bug, watch blast radius, and trigger 1-click **Instant Rollback**.
- **4th Guided X-Ray Tour (`feature-to-prod`):** 6-step walkthrough *"From Idea to Production: How Real Teams Ship"*.
- **Industry Readiness Lens & 4 New Quizzes:** Added `role-industry` lens (9 lenses total) and 4 quick-check quizzes covering CI/CD Canary, `p99` latency, `99.9%` Error Budget, and Blameless Postmortems (34 quizzes total across all 9 pillars).
- **Space + Drag 360° Canvas Panning:** Added `overscroll-none touch-none` compositor styling and global **Spacebar + drag** pointer panning in `AtlasCanvas.tsx` (bypassing Windows Precision Touchpad wheel axis-locking).

## [0.4.0] - 2026-11-27

### Added
- **Depth-4 Deepening (+25 Concepts → 127 Total Nodes):** Added `src/data/pillars/depth4/` covering A* Heuristics, ReDoS Defense, DI/IoC, V8 Hidden Classes & Inline Caching, Distributed Sagas & Outbox, Robin Hood & SwissTable, Radix/Patricia Trees, Knapsack & Edit Distance, False Sharing Padding, Spectre Side-Channels, FlashAttention Tiling, Futex vs Spinlock, HugePages/CoW/`mmap`, eBPF/XDP, BGP/RPKI, BBR Congestion Control, Exponential Backoff + Jitter, Composite/Covering Indexes, Write Skew & SSI, CDC/Debezium, Bloom Filters, Post-Quantum ECC (ML-KEM), OWASP SQLi/XSS/CSRF, LoRA/Quantization, and HNSW Hybrid Search + Reranking.
- **Structured Takeaways & Code Snippets:** Added optional `keyTakeaways` checklist and `codeSnippet` blocks to `ConceptNode` and `ConceptDrawer`, including flagship depth-2 concepts (`big-o`, `hash-tables`, `db-indexing`, `acid-transactions`).
- **Trackpad Panning & Responsive Pinch Zoom:** Configured `panOnScroll` (two-finger scroll pans horizontally & vertically without zooming) and added a high-sensitivity cursor-centered pinch-to-zoom handler (`ctrlKey` wheel).
- **Upper-Branch Collapse Centering:** Collapsing an expanded branch now smoothly re-centers the viewport on its parent branch and visible siblings (`mode: 'subtree'`).

## [0.3.0] - 2026-11-27

### Added
- **Personalization & Local Persistence:** Added concept bookmarking (`starredIds`), 3-state progress tracking (`Unmarked` / `Review` / `Learned`), and auto-saved personal study notes (`notesById`) persisted to `localStorage` (`src/lib/progressStorage.ts`).
- **Progress Modal & JSON Portability:** Added `ProgressModal` (`src/components/hud/ProgressModal.tsx`) showing overall completion, 8-pillar progress bars, filter tabs (*Starred / Review / Learned / Notes*), Zod-validated JSON Export/Import, and two-step Reset confirmation.
- **Curriculum & Career Role Lenses:** Added `src/data/lenses.ts` (`Year 1–4`, `Starred Only`, `Backend & Systems`, `AI & ML Engineer`) with smart canvas dimming and subtree match-count badges on collapsed parent nodes.
- **Quick Check Intuition Quizzes:** Added 30 bilingual conceptual self-check questions across all 8 pillars (`src/data/quizzes.ts` + `QuickCheckCard.tsx`) with instant feedback, explanations, and 1-click *"Mark as Learned"* action.
- **Automated Personalization Tests:** Added `src/store/__tests__/personalization.test.ts` plus lens and quiz Zod validation in `atlasIntegrity.test.ts`.

## [0.2.0] - 2026-11-27

### Added
- **102 Bilingual Nodes (Depth-3 Expansion):** Added 51 depth-3 concepts across all 8 pillars (`src/data/pillars/depth3/`) covering Boolean Algebra, BFS/DFS, Dijkstra/A*, Regex/NFA-DFA, Turing/Halting, SOLID, GC, Rust Ownership, AST/JIT, Git Internals, Monolith vs Microservices, Amortized Analysis, Sliding Window, Monotonic Stack, Hash Collisions, AVL/Red-Black, Trie, Quick/Merge/Timsort, Memoization/Tabulation, Two's Complement/IEEE 754, Branch Prediction, Cache Locality, DMA/Zero-Copy, SIMD, CUDA Warps, Interrupts/io_uring, Inodes, Event Loop, Mutex/Atomics, Page Table/TLB, Linux Namespaces/cgroups, IP/CIDR/NAT, DNS/Anycast, QUIC/HTTP3, REST/GraphQL/gRPC/WebSockets, Raft Consensus, Consistent Hashing, Rate Limiting/Circuit Breakers, Normalization/Joins, B+Tree Internals, Isolation/MVCC, WAL Recovery, Sharding/Replication, Cache Patterns, Public-Key Crypto, Argon2/Salt, OAuth2/JWT, Gradient Descent/Overfitting, Neural Forward Pass, Attention/KV-Cache, and RAG/Agents.
- **6 New Interactive Simulators (12 Total):** `BTreeSimulator`, `DeadlockSimulator`, `VirtualMemorySimulator`, `GitDagSimulator`, `NeuralNetSimulator`, and `PublicKeySimulator`.
- **2 New Guided X-Ray Tours (3 Total):** Added *"How Does `x = a + b` Become Electrical Signals?"* and *"How Does a SQL Query Reach Bytes on Disk?"* plus a multi-tour selector dropdown in `TopBar`.
- **Vendor Code Splitting:** Configured Vite `manualChunks` for `@xyflow/react`, `framer-motion`, and `lucide-react`.

### Fixed
- **Turkish Search Case-Folding:** Normalized `İ`/`ı` and combining marks in `SearchModal` so queries like `"imza"` match `"İmza"` reliably.
- **Card & Tour Rich Text:** Rendered inline code and bold formatting cleanly on tree node summaries (`ConceptTreeNode`), tour menu items (`TopBar`), and tour step titles (`TourOverlay`).

## [0.1.0] - 2026-11-27

### Added
- **Project Architecture:** Initialized React 19 + TypeScript + Vite 6 + Tailwind CSS v4 + React Flow v12 + Dagre + Framer Motion + Zustand + Zod application.
- **Bilingual CS Taxonomy (51 Nodes):** Added root node, 8 core Computer Science pillars, and 42 concepts with full Turkish and English content (`shortSummary`, `intuition`, `analogy`, `engineering`, `tradeoffs`, `pitfall`, `examples`, `prerequisites`, and `crossLinks`).
- **Top-to-Bottom Tree & X-Ray Cross-Links:** Progressive Top-to-Bottom (`rankdir: 'TB'`) Dagre tree layout with animated cross-branch edges and non-overlapping `BridgePortalNode` jump cards for collapsed branches.
- **Slide-Over Concept Drawer:** Non-navigating side drawer with ancestor breadcrumbs, **Intuition ↔ Engineering** toggle, formatted rich inline text (`RichText`), real-world tech examples, and clickable cross-links.
- **Visual Engine & 6 Interactive Simulators:** `FlowAnimator`, `CompareVisual`, `BigOSimulator`, `BinarySearchSimulator`, `StackQueueSimulator`, `HashTableSimulator`, `CpuCycleSimulator`, and `TcpHandshakeSimulator`.
- **Guided X-Ray Tour & Search:** 7-step *"What happens when you type a URL?"* tour (`TourOverlay`) and `Ctrl+K` bilingual/tool search (`SearchModal`).
- **Themes & Verification:** Dark Atlas (default) and Light Mode toggle, Zod data integrity tests (`atlasIntegrity.test.ts`), and layout/portal overlap tests (`treeLayout.test.ts`).
