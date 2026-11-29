# Contributing to CS Atlas

Thank you for your interest in contributing to **CS Atlas**! Please follow the guidelines below so the codebase and bilingual educational content stay consistent and verified.

## 1. Development Workflow

```bash
npm install
npm run dev
```

Before opening a pull request, both verification commands must exit cleanly with zero errors:

```bash
npm run test
npm run build
```

CI runs these checks automatically on every push and pull request to `main` via [`.github/workflows/ci.yml`](.github/workflows/ci.yml).

## 2. Commit Message Convention

Use [Conventional Commits](https://www.conventionalcommits.org/) with a single, clear focus per commit:

- `feat:` New feature, CS concept node, simulator, or guided tour
- `fix:` Bug fix, UI polish, or geometry/layout adjustment
- `docs:` Documentation updates (`README`, `CHANGELOG`, guides)
- `refactor:` Code restructuring without changing external behavior
- `test:` Adding or updating Vitest / integrity checks
- `chore:` Tooling, CI, or dependency maintenance

## 3. Content & Schema Standards

All educational nodes live under `src/data/` and are validated strictly by [`atlasIntegrity.test.ts`](src/data/__tests__/atlasIntegrity.test.ts):

- **Bilingual parity:** Every `ConceptNode`, `BridgeLink`, `GuidedTour`, `AtlasLens`, and `ConceptQuiz` must provide non-empty `tr` and `en` fields.
- **Strict Two-Act separation:**
  - `intuition.explanation` must build beginner-friendly mental models without engineering spoilers (`>= 2` paragraphs).
  - `engineering.explanation` must contain `>= 3` `\n\n`-separated paragraphs, each beginning with a unique, topic-specific subheading formatted as `**Subheading:** ...` (generic boilerplate headers are rejected by tests).
- **Decision guidance:** Every concept at `depth >= 2` must include `engineering.whenToUse`.
- Update [`CHANGELOG.md`](CHANGELOG.md) whenever adding user-facing features or fixes.
