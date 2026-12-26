# Search quality checks

## Purpose

This document defines a small, repeatable query set for reviewing the Observatory's local search. Expected results are grounded in the public metadata already present in the research-area, experiment and publication registries. They are acceptance targets, not evidence of user-study performance.

## Representative queries

| Query | Expected leading record | Why it should lead |
|---|---|---|
| `learning rate` | ARENA-P8-M79-M81 | The record directly documents supervised learning curves and controlled learning-rate comparisons. |
| `teacher demonstrations` | ARENA-P8-M82 | The record covers demonstrations recorded from RuleBasedPolicy and supervised imitation learning. |
| `imitation policy simulation` | ARENA-P8-M83 | The record is the paired simulation evaluation of the imitation-trained policy. |
| `Q-learning fixed-step` | ARENA-P8-M84-M86 | The record documents tabular Q-learning connected to the fixed-step simulation loop. |
| `P6 selection generations` | ARENA-P6 | The P6 area covers fitness, selection and generational change. |
| `genome mutation inheritance` | ARENA-P7 | The P7 area covers genome representation, mutation and inheritance. |
| `swarm intelligence` | ARENA-P10 | This is a planned roadmap entry and must remain labelled Planned. |
| `M84-M86` | ARENA-P8-M84-M86 | The stable experiment identifier should be directly discoverable. |
| `published paper DOI` | No results | No current publication candidate is published or has a DOI. Search must not invent one. |

## Facet checks

- Combining **Experiment record**, **P8**, and **R1 — Configured** should return the four current Phase 8 experiment records.
- Selecting **Q-learning** as the method should include the M84–M86 record and its linked P8 research area; it must not relabel the whole P8 area as a Q-learning-only investigation.
- Selecting **Planned phase** should return only P9–P12 roadmap entries.
- Selecting **Not published** should return publication candidates, not present them as released papers.
- Query and facet state must remain represented in the GET URL so a result set can be shared or revisited.

## Review boundaries

The first implementation ranks identifiers and titles above methods and curated tags, then summaries and status metadata. Every query token must match at least one indexed field. Ties are resolved by title and identifier to keep ordering deterministic.

The index is built from selected public metadata only. It does not include canonical Markdown bodies, raw artifacts, private paths, checkpoints, run IDs or credentials. The empty findings index remains empty; a search for findings must not manufacture a finding record.

The index module runs these representative ranking checks and the documented facet checks as build-time integrity assertions. The current CI workflow checks TypeScript, lint and production build, so a failed assertion prevents the production build from passing. These checks do not claim an independent user study, search-analytics sample or production relevance measurement.
