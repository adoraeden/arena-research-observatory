# ARENA Research Observatory

The public-facing research archive for ARENA — Adaptive Intelligence Research Laboratory.

The Observatory documents research questions, experiment records, evidence, analysis, findings and publications. It is separate from the ARENA simulation engine.

## Current application stage

R1.6 — Release-quality review (interactive browser and performance verification pending); R1.7 documentation and R1.8 scientific-content routes merged.

The application uses Next.js App Router, React, TypeScript and CSS. The homepage and core archive routes are in place; the eight P1–P8 research-area pages, four indexed Phase 8 experiment detail pages and three publication-candidate detail pages are statically generated. P9–P12 remain visibly identified as planned roadmap phases.

The global search uses a compact index assembled at build time from the source-controlled research-area, experiment and publication registries. It supports deterministic text ranking, filters for content type, research area, method, status and reproducibility, and shareable GET query parameters. The index includes planned roadmap entries as a separate content type. It does not index full evidence documents, private paths, ignored experiment outputs or checkpoints.

R1.5 adds native SVG and accessible HTML-table figures to the four current Phase 8 experiment pages: supervised learning-rate results, imitation-dataset class counts, seed-level imitation-policy evaluation and Q-learning training-window resource results. Every figure identifies its canonical evidence source and retains the relevant limitations; no original engine artifacts are copied or modified.

R1.6 adds baseline security headers, environment-aware social metadata, canonical route metadata, generated robots and sitemap routes, and global reduced-motion handling. The release-quality review records which checks remain pending; no browser accessibility audit, performance measurement, preview deployment or production release is claimed. Set NEXT_PUBLIC_SITE_URL to the canonical HTTPS origin before release.

No standalone finding records are currently curated. The application must not invent missing runs, artifacts, findings or provenance.

## Research documentation

The Observatory maintains explanatory research documents separately from canonical evidence records:

- [Research History](docs/research-history.md) — ARENA's phase-by-phase development, Phase 8 research strands, Observatory history and unresolved provenance.
- [Mathematical Foundations](docs/mathematical-foundations.md) — simulation, artificial-life, evolutionary, neural-learning, imitation-learning, reinforcement-learning and statistical equations linked to implementation.
- [Observatory Roadmap](ROADMAP.md) — the Observatory's own roadmap, distinct from ARENA's P1–P12 roadmap.
- [Documentation Index](docs/README.md) — reading order and links to evidence, reproducibility and publication records.

The [ARENA Milestone Catalogue](evidence/arena-milestone-catalogue.md) remains the detailed source for phase grouping and milestone chronology. The mathematical reference explains code-backed formulas and labels theoretical definitions; it does not create new experiment claims.

The history, mathematical foundations and Observatory roadmap are also being published as dedicated website routes: /history, /mathematics and /roadmap.

## Requirements

- Node.js 22.x
- npm

## Local development

```powershell
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Quality commands

```powershell
npm run typecheck
npm run lint
npm run build
```

## Project boundaries

- The Observatory is an archive and explanation layer, not the ARENA simulation runtime.
- Existing evidence Markdown remains the canonical research record.
- Experiment records and separately identified execution runs are different entities.
- Reproducibility, validation, experiment execution and publication states must not be collapsed.
- Historical gaps must be presented as unknown or unavailable, not guessed.
- Do not expose private checkpoints, local ignored paths, credentials or restricted artifacts.

See `architecture/` for the approved information architecture, technical blueprint, visual direction and reference research. See `release/r1-release-review.md` for the release checklist, deployment prerequisites and rollback procedure.
