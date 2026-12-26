# ARENA Research Observatory — Roadmap

**Last reconciled:** 2026-12-26  
**Repository:** `adoraeden/arena-research-observatory`  
**Current application line:** R1.6 — Release Quality (in progress)  
**ARENA engine reference:** `adoraeden/ARENA`, inspected at `57d62f3468de01b2077986f042fef8b4356a9282`

> This file is the roadmap for the **Research Observatory**. It does not replace or renumber ARENA's authoritative P1–P12 engineering/research roadmap. The two roadmaps describe different projects and must remain linked but distinct.

## 1. Purpose and boundaries

The Observatory is the research archive, evidence presentation and publication layer for ARENA. ARENA is the simulation and intelligence research engine. The Observatory must preserve the distinction between:

- a planned capability and an implemented capability;
- implementation and automated testing;
- a test result and an experiment result;
- a configured experiment and a particular execution;
- recovered/reconciled outputs and an independent rerun;
- an observation, an interpretation, a hypothesis and a supported finding;
- a manuscript candidate and a formally released publication.

No roadmap item authorises changing ARENA engine code, rerunning historical experiments, fabricating missing results or upgrading evidence status without the required source material.

## 2. Foundation — R0

R0 established the research inventory, evidence and publication standards, provenance framework and approved Observatory blueprint before application implementation.

| Work package | Status | Scope and remaining boundary |
|---|---|---|
| R0.1 — Research inventory | Complete within documented scope | Phase/milestone inventory, source/test/artifact map, commit-to-source traceability and experiment cross-links. M01–M06 identities and M46/M49 milestone-specific provenance remain unresolved. |
| R0.2 — Evidence foundation | In progress | Phase 8 experiment records and cross-record ledger exist. Artifact hashes, historical source-to-output lineage and final consistency review remain open. |
| R0.3 — Reproducibility audit | In progress | M79–M86 conservatively assessed at R1 — Configured. Complete artifact-level verification and independent reruns remain open. |
| R0.4 — Publication framework | Complete within scope | Publication register, standards, article template and review checklist. No candidate is marked Published. |
| R0.5 — Observatory blueprint | Complete within scope | Information architecture, technical blueprint, visual system and reference research. |
| R0 Final — Foundation review | Approved | Authorised R1 application work while explicitly carrying R0.2/R0.3 evidence gaps forward. |

R0 is not a claim that all ARENA research is independently reproducible or publication-ready.

## 3. Application implementation — R1

The R1 application was delivered as small, reviewable slices. The current implementation is a static-first Next.js App Router application using React, TypeScript and CSS. Existing evidence Markdown remains canonical; the application does not execute ARENA simulations.

| Slice | Status | Delivered scope |
|---|---|---|
| R1.1 — Application foundation | Complete | App shell, editorial homepage, navigation, responsive layout foundation, theme system and CI. |
| R1.2 — Evidence detail pages | Complete | Canonical evidence rendering, four Phase 8 experiment detail pages and three publication-candidate detail pages. |
| R1.3 — Research areas and relationships | Complete | Eight P1–P8 research-area pages, planned P9–P12 labels and integrity-checked cross-links. |
| R1.4 — Discovery and search | Complete | Build-time search index, deterministic ranking, filters and shareable URL state. |
| R1.5 — Scientific visualisations | Complete | Four evidence-linked SVG figures, accessible descriptions and equivalent data tables for the existing Phase 8 experiment pages. |
| R1.6 — Release quality | In progress | Source-level quality review, metadata, robots/sitemap, reduced-motion support, baseline security headers and light-theme contrast correction. A Vercel preview project and READY preview deployment exist; rendered accessibility, browser and performance audits remain pending. Production deployment is intentionally disabled for pushes to main. |

### R1.6 release gates

R1.6 is not complete until all applicable checks are actually performed and recorded against a named preview deployment:

- keyboard-only walkthrough of all routes and controls;
- screen-reader inspection of navigation, search, figures and tables;
- rendered contrast review across both themes, including focus indicators and chart marks;
- zoom/reflow, text-spacing, pointer-target and overflow checks;
- phone, tablet and desktop browser inspection;
- Lighthouse/Core Web Vitals and route/bundle measurements with test conditions;
- HTTP and semantic-HTML smoke checks across 13 valid routes, including expected 404 behaviour;
- deployed response-header and metadata verification;
- preview URL, deployment ID, source commit and CI run recorded;
- release snapshot and rollback target documented.

The light-theme muted and cyan token correction is merged in ea33562. Its contrast values are source-token calculations, not a complete rendered WCAG audit. The R1.8 code preview reached READY at dpl_9z5MdNDSmMeJzB3EYFExXr4KgtHY (source commit e768b2a371dd7f560b62ca30596a2260dbdd0d15). The follow-up status preview dpl_2ktJ4Luu9hWXZwTRZbJKiEuZdiez was used for the 13-route HTTP and semantic-HTML smoke checks, including expected 404 behaviour; checks confirmed one main landmark and one H1 per route, no unnamed links or images missing alt text, labelled mathematics roles and table headers. Security headers and preview noindex were checked. The dynamic-filesystem tracing warning was removed by statically scoping experiment evidence reads to evidence/experiments. Keyboard, screen-reader, responsive visual and performance verification remains outstanding. The project is linked to the repository, and its Ignored Build Step was verified to skip the post-merge main-branch production-target deployment. The latest code preview was READY at deployment `dpl_A6gtzp8Qe2FKZcJVzLMaXHYUXgX1`, built from commit `064613a559f0c588f4c5b87f8912ec84646a7ef6`; the `/history` and `/mathematics` routes returned HTTP 200, with server-rendered document links and KaTeX equations present. The preview remains protected by the team's Vercel access settings. These route checks do not replace keyboard, screen-reader, responsive visual or performance review.

## 4. Research-content expansion — next work

These are the next research-archive workstreams. They expand the content and scientific utility of the Observatory; they do not change the status of R0.2/R0.3 or close R1.6 release gates.

### R1.7 — Historical, mathematical and roadmap documentation — complete

- Added the chronological ARENA research history, linked to the authoritative phase/milestone catalogue and verified commit map.
- Added the mathematical foundations reference for code-backed models, equations, metrics and statistical summaries.
- Added a separate Observatory ROADMAP.md without replacing ARENA's P1–P12 roadmap.
- Added a documentation index and linked the documents from the project README.
- Preserved unknown milestone identities, uncertain provenance and historical corrections.
- Squash-merged in PR #16 as commit 8085e54.

### R1.8 — Scientific content integration — complete

- Published /history and /roadmap from canonical Markdown, and /mathematics as a guided equation reference linked to the full source document.
- Added entry points from About and the site footer; included the routes in the sitemap.
- Added responsive long-form document, table and formula-card styling.
- Added source-pinned ARENA implementation links and expanded the mathematics with population/resource analytics, imitation target encoding and Q-learning state thresholds.
- Verified all new routes and the sitemap/robots endpoints over the protected Vercel preview; CI and preview builds passed.
- Squash-merged in PR #17 as commit e07a771.

### R1.9 — Evidence and reproducibility completion

- Continue R0.2 artifact identity and source-to-output lineage work when original artifacts are available.
- Continue R0.3 artifact verification and independent-rerun planning.
- Record exact manifests, hashes, commands, environment and seed roles for future runs.
- Do not retroactively infer missing historical metadata.

### R1.10 — Research analysis and publication development

- Curate standalone finding records only when claim-to-evidence links and limitations are established.
- Develop the three registered publication candidates according to their current evidence readiness.
- Add cross-study comparisons only where experimental conditions and metrics are sufficiently compatible.
- Preserve negative, inconclusive and failed results.

### R1.11 — Documentation architecture and content governance — complete within scope

- Consolidated the approved product and technical blueprint under `docs/architecture/`.
- Defined canonical responsibilities for `research/`, `evidence/`, `publications/` and `docs/`.
- Added a research/documentation authoring guide covering evidence vocabulary, reading depth, equations, links, figures and review.
- Added KaTeX rendering for mathematical notation in research and evidence Markdown.
- Expanded the plain-English mathematics guide with labelled worked examples and a glossary.
- Added a local Markdown-link integrity check to CI and removed the obsolete persistent-branch push trigger.
- Merged through PRs #24–#26; evidence/reproducibility carryovers and R1.6 browser release gates remain open.

## 5. Longer-term Observatory direction

The following workstreams preserve the original R0–R8 vision while reflecting what has already been delivered within R1. They are not declarations that every capability is complete.

| Original direction | Current relationship to delivered work | Future emphasis |
|---|---|---|
| R0 — Research foundation | Foundation reviewed; R0.2/R0.3 carryovers remain | Complete evidence lineage and reproducibility gaps. |
| R1 — Repository foundation and architecture | Application foundation and architecture established | Maintain a stable, testable application and content model. |
| R2 — Visual research and design system | Editorial visual system implemented | Refine from actual browser/accessibility findings, not speculative redesign. |
| R3 — Research content model and publication infrastructure | Registries, evidence records and publication framework exist | Expand validated content types, history, mathematical references and glossary. |
| R4 — Research explorer and publication experience | Research-area and publication pages exist | Improve long-form scientific reading and progressive technical depth. |
| R5 — Experiment archive, visualisations and evidence ledger | Experiment pages and first four figures exist | Broaden experiment coverage only as evidence is verified. |
| R6 — Search, discovery, relationships and knowledge graph | Deterministic search and cross-links exist | Improve research lineage and relationship exploration; graph visualisation remains optional. |
| R7 — Accessibility, responsiveness, testing and optimisation | Source-level safeguards exist; rendered checks pending | Complete browser audits, accessibility verification and measured optimisation. |
| R8 — Publication, deployment and research expansion | No production release or published manuscript is claimed | Preview verification, release snapshot, authorised production release and ongoing research-content expansion. |

## 6. ARENA engine roadmap — authoritative reference

The Observatory records the ARENA roadmap without replacing it:

| ARENA phase | Focus | Milestone range / state |
|---|---|---|
| P1 | Simulation Engine | M01–M20; complete |
| P2 | Agents & Decision-Making | M21–M30; complete |
| P3 | Resource Systems | M31–M40; complete |
| P4 | Analytics Foundation | M41–M43; complete |
| P5 | Artificial-Life Lifecycle | M44–M50; complete |
| P6 | Evolutionary Foundations | M51–M57; complete |
| P7 | Neuroevolution | M58–M67; complete |
| P8 | Neural Networks & Learning Systems | M68–M86; current implementation/evidence boundary described in Phase 8 records |
| P9 | Multi-Agent Intelligence | Planned |
| P10 | Swarm Intelligence | Planned |
| P11 | Advanced Artificial-Life Environments | Planned |
| P12 | Research & Experimentation Platform | Planned |

Phase 8 contains distinct strands: the 2–16–1 synthetic supervised-learning study (M68–M81), the 11–16–4 imitation-learning study (M82–M83), and tabular Q-learning (M84–M86). The tabular Q-learning implementation is not a DQN. Future DQN, recurrent, attention/Transformer and world-model directions must not be described as implemented.

For the detailed milestone catalogue, phase-label qualifications and exact historical boundaries, see [the ARENA Milestone Catalogue](evidence/arena-milestone-catalogue.md).

## 7. Change control

- Preserve existing Git history; do not rewrite historical commits to make the roadmap look cleaner.
- Group related work into coherent PRs and use **Squash and Merge**.
- Do not commit or push without the user's approval when working locally; repository changes made through the agreed PR workflow remain reviewable before merge.
- Do not mark work complete based on intention, source appearance or a successful build alone.
- Update this file when a milestone's scope or evidence-backed status changes.
- Record the source revision and date for historical snapshots.
