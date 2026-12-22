# ARENA Research Observatory

The public-facing research archive for ARENA — Adaptive Intelligence Research Laboratory.

The Observatory documents research questions, experiment records, evidence, analysis, findings and publications. It is separate from the ARENA simulation engine.

## Current application stage

R1.3 — Research-area pages and cross-linked archive.

The application uses Next.js App Router, React, TypeScript and CSS. The homepage and core archive routes are in place; the eight P1–P8 research-area pages, four indexed Phase 8 experiment detail pages and three publication-candidate detail pages are statically generated. Experiment evidence is rendered from the existing Markdown records under `evidence/`. P9–P12 are shown separately as planned roadmap phases. The application must not invent missing runs, artifacts, findings or provenance.

## Requirements

- Node.js 20.9 or newer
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

See `architecture/` for the approved information architecture, technical blueprint, visual direction and reference research.
