# ARENA Research Observatory

**[Open the Observatory preview](https://arena-research-observatory-g8foexar0-adora10.vercel.app)** — Vercel preview deployment; access is restricted to authorised team members. This is a preview, not a public production release.

The public-facing research archive for ARENA — Adaptive Intelligence Research Laboratory.

The Observatory documents research questions, experiment records, evidence, analysis, findings and publications. It is separate from the ARENA simulation engine.

## Current application stage

R1.6 — Release-quality review (interactive browser and performance verification pending); R1.7/R1.8 research-content work and R1.11 documentation governance merged.

The application uses Next.js App Router, React, TypeScript and CSS. Research and evidence Markdown supports GitHub-compatible inline/display mathematics rendered with KaTeX. The homepage and core archive routes are in place; the eight P1–P8 research-area pages, four indexed Phase 8 experiment detail pages and three publication-candidate detail pages are statically generated. P9–P12 remain visibly identified as planned roadmap phases.

The global search uses a compact index assembled at build time from the source-controlled research-area, experiment and publication registries. It supports deterministic text ranking, filters for content type, research area, method, status and reproducibility, and shareable GET query parameters. The index includes planned roadmap entries as a separate content type. It does not index full evidence documents, private paths, ignored experiment outputs or checkpoints.

R1.5 adds native SVG and accessible HTML-table figures to the four current Phase 8 experiment pages: supervised learning-rate results, imitation-dataset class counts, seed-level imitation-policy evaluation and Q-learning training-window resource results. Every figure identifies its canonical evidence source and retains the relevant limitations; no original engine artifacts are copied or modified.

R1.6 adds baseline security headers, environment-aware social metadata, canonical route metadata, generated robots and sitemap routes, and global reduced-motion handling. A protected Vercel preview is deployed and its HTTP responses, security headers and server-rendered HTML structure have been checked. Keyboard-only, screen-reader, rendered visual, responsive and performance checks remain pending. No production release is claimed. Set NEXT_PUBLIC_SITE_URL to the canonical HTTPS origin before a public release.

No standalone finding records are currently curated. The application must not invent missing runs, artifacts, findings or provenance.

## Research knowledge and scientific record

Reader-facing explanations live under [`research/`](research/README.md), separately from canonical evidence and the Observatory's developer documentation.

- [Research History](research/history/research-history.md) — ARENA's development, research strands and documented uncertainties.
- [Mathematics, Explained in Plain English](research/foundations/mathematics-explained.md) — intuitive explanations and worked examples.
- [Mathematical Foundations](research/foundations/mathematical-foundations.md) — formal notation, implementation-linked equations and technical definitions.
- [Research Evidence Inventory](evidence/README.md) — canonical experiment records, provenance and reproducibility audits.
- [Research Publication Register](publications/README.md) — publication candidates and review framework.
- [Observatory Roadmap](ROADMAP.md) — the Observatory's development roadmap, distinct from ARENA's P1–P12 roadmap.
- [Developer Documentation](docs/README.md) — repository structure, architecture and release guidance.

The [ARENA Milestone Catalogue](evidence/arena-milestone-catalogue.md) remains the detailed source for phase grouping and milestone chronology. Research explanations do not create new experiment claims or replace canonical evidence.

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
npm run check:links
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

See [`docs/architecture/`](docs/architecture/README.md) for the approved information architecture, technical blueprint, visual direction and reference research. See [the release review](release/r1-release-review.md) for release gates, deployment prerequisites and rollback procedure.
