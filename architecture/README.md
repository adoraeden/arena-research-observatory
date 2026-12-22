# R0.5 — ARENA Research Observatory Blueprint

**Stage:** R0.5 — Observatory blueprint  
**Status:** Reviewed and approved within blueprint scope (2026-12-22)  
**Scope:** Information architecture, research content model, navigation, page responsibilities, interaction design, visual direction, technical architecture and R1 implementation sequence.  
**Implementation status:** No application scaffold, framework, dependency or UI has been added by this work package.

## Purpose

This package translates the research archive into an implementation-ready website plan. The Observatory is not the ARENA simulation runtime and is not a live game-control dashboard. It is the public research archive through which a reader can discover investigations, inspect methods and evidence, understand findings and limitations, and follow the links between experiments and publications.

The blueprint is grounded in the current repository's evidence records and publication register. It does not pretend that every ARENA phase already has a publication, a machine-readable experiment bundle or independently reproduced results.

## Documents

- [Information Architecture](information-architecture.md) — audiences, navigation, routes, page specifications, object relationships, taxonomy and reader journeys.
- [Technical Blueprint](technical-blueprint.md) — recommended stack, content/data architecture, rendering, charts, search, quality controls and R1 technical sequence.
- [Visual Design System](visual-design-system.md) — editorial visual direction, page composition, typography, colour, responsive behaviour, motion and accessibility.
- [Reference Research](reference-research.md) — inspected research-site patterns, current technical documentation and design decisions derived from them.

## Core product decisions

1. **Research-first, not dashboard-first.** The homepage introduces the research and directs readers into questions, experiments, findings and publications.
2. **Evidence is a first-class part of each record.** Methods, run provenance, artifacts, limitations and reproducibility are visible parts of the page rather than hidden in a download.
3. **Experiment design and execution run are separate concepts.** A research record may describe a protocol or investigation; a run is a particular execution with its own configuration, seeds and outputs. Never invent run records for historical work that lacks them.
4. **Publication and evidence states remain distinct.** A draftable manuscript is not a publication; a configured experiment is not independently reproduced.
5. **Git-tracked content is the initial source of truth.** No CMS, database, login system or backend API is required for the first public release.
6. **Static-first rendering.** The first release should pre-render research content and use client-side interaction only where it materially improves browsing, filtering or figures.
7. **Accessible by design.** Navigation, filters, charts and diagrams must remain understandable without a mouse, animation or colour perception.

## Current content reality

The current Observatory inventory includes four Phase 8 experiment evidence groups:

- M79–M81 — supervised numerical learning;
- M82 — imitation dataset and supervised training;
- M83 — imitation policy simulation evaluation;
- M84–M86 — tabular reinforcement learning.

The publication register contains three candidate outputs, all conservatively assessed at R1 — Configured. RP-02 is draftable only as a qualified preliminary study; RP-01 and RP-03 remain in evidence gathering. These distinctions must be reflected in the first interface.

R0.2 and R0.3 remain in progress because artifact-level hashes, historical run-to-source lineage and final evidence cross-checks are incomplete. The website must expose those gaps rather than fill them with invented metadata.

## R0.5 completion criteria

- [x] The information architecture and primary navigation are approved.
- [ ] Page responsibilities and content hierarchy are clear enough to wireframe and implement.
- [ ] Research entities and their relationships are defined without conflating experiment records, runs, results and publications.
- [ ] The visual direction is defined, including typography, colour, page composition, responsive behaviour and accessibility requirements.
- [ ] The technical recommendation is justified and avoids unnecessary backend complexity.
- [ ] R1 implementation sequence and acceptance gates are agreed.
- [ ] R0.2/R0.3 limitations remain explicit in the final foundation review.

**Review outcome:** R0.5 was approved in the R0 Final Foundation Review. The next authorised step is R1.1 — Application Foundation.

**Boundary:** This package is a blueprint, not an application implementation. Framework installation, dependencies, source scaffolding, interactive prototypes and production UI belong to R1.
