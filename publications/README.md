# Research Publication Register

This register tracks potential research outputs arising from ARENA. A candidate is not a publication, and a completed milestone is not automatically a publishable result.

## Status vocabulary

- **Candidate:** a possible research output identified from the project.
- **Evidence gathering:** relevant source/results are being inspected or reconciled.
- **Draftable:** evidence is sufficiently organised to begin a manuscript draft, while limitations remain explicit.
- **In preparation:** a manuscript is actively being written.
- **Published:** formally released with a stable public reference.

No entry is marked Published. Reproducibility levels refer to the conservative assessment in the [Phase 8 Reproducibility Audit](../evidence/phase-8-reproducibility-audit.md). R1 — Configured does not mean independently rerun or artifact-verifiable.

## Publication candidates

| ID | Working title | Research scope | Evidence base | Reproducibility level | Current status | Main qualification / next requirement |
|---|---|---|---|---|---|---|
| ARENA-RP-01 | Learning Dynamics in a NumPy MLP: Controlled Supervised Experiments | M68–M81, focused on M79–M81 | Synthetic 2–16–1 function-approximation task; learning curves; one-seed four-rate comparison; five-seed four-rate comparison | R1 — Configured | Evidence gathering | Narrow synthetic task and small seed sample. Preserve distinction between implementation validation and empirical claims; consider adding additional target functions or architectures before broad claims. |
| ARENA-RP-02 | Imitation Learning in ARENA: From Demonstrations to Behaviour | M82–M83 | Demonstration dataset; baseline/Xavier/weighting reports; five-seed paired simulation evaluation | R1 — Configured | Draftable as a qualified preliminary study | Checkpoint-to-run provenance is not independently established; evaluation uses one scenario family and short episodes; only Xavier checkpoint tested in simulation. |
| ARENA-RP-03 | Tabular Reinforcement Learning in a Fixed-Step Artificial-Life Simulation | M84–M86 | Discrete state/reward/experience model; Q-table; Q-learning; epsilon-greedy; simulation training runner and analysis pipeline | R1 — Configured | Evidence gathering — training outputs recovered and numerically reconciled; preliminary training trend documented | Outputs were recovered from local ignored artifacts and reconciled internally, not independently rerun. No frozen greedy-policy evaluation or matched baseline comparison exists; policy-performance claims are therefore unsupported. |

## Candidate boundaries

### ARENA-RP-01 — Supervised learning mechanics

This candidate is about a small, controlled numerical function-approximation task used to study the mechanics of a NumPy MLP and the effect of learning rate. It is not a benchmark of general AI capability and is not an evaluation of simulation agents.

### ARENA-RP-02 — Imitation learning

This candidate connects teacher demonstrations, supervised action prediction and simulation behaviour. Keep teacher-label agreement, action masking, simulation metrics, checkpoint provenance and scenario limitations visible throughout the manuscript.

### ARENA-RP-03 — Tabular reinforcement learning

This candidate currently has a verified implementation path and an experiment runner specification, but the generated M86 training outputs have been recovered from local ignored artifacts and numerically reconciled against the saved summaries. Their exact generating source revision is not independently established, and no frozen greedy-policy evaluation exists. A separate evaluation with exploration disabled is needed to assess the learned policy rather than exploratory training behaviour.

## Publication principles

1. Every result must point to a specific experiment record and its source/artifact provenance.
2. Report sample sizes, seeds, configurations and evaluation procedures.
3. Distinguish training metrics from held-out evaluation.
4. Distinguish teacher agreement from task performance.
5. Report uncertainty and limitations; do not overstate small seed samples.
6. Do not treat a chart or README summary as a substitute for underlying machine-readable results where those results should exist.
7. Preserve original ARENA artifacts and identifiers; the Observatory is an archive and presentation layer, not a reason to rewrite the experiments.


## Publication framework

The framework documents the expected lifecycle and review bar for future outputs:

- [Research Publication Standards](standards.md) — manuscript structure, evidence discipline, methods, statistics, provenance, limitations and release/versioning rules.
- [Research Article Template](templates/research-article.md) — reusable evidence-linked manuscript structure.
- [Publication Review Checklist](review-checklist.md) — pre-release quality, provenance, validity and integrity review.

These documents define a process; they do not imply that any current candidate has passed manuscript review or is ready for release.

### R0.4 framework review — 2026-12-22

The standards, article template, checklist and candidate register were reviewed together against the Phase 8 evidence ledger and reproducibility audit. The review tightened run-level provenance requirements (including working-tree state, exact invocation, runtime/platform, dependencies, seeds and artifact manifests), separated test records from experiment records, strengthened limits on causal/significance/generalisation claims, and made released-version preservation explicit. The three candidate entries and their R1 — Configured assessments remain unchanged. No publication is marked Published, no manuscript was approved, and no ARENA test suite or experiment was run as part of this documentation review.
