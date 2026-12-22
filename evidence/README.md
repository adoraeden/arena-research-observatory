# Research Evidence Inventory

The evidence inventory is the Observatory's central index of experiment records and their relationships. It is a navigation and provenance layer, not a substitute for underlying experiment artifacts or a claim that every indexed investigation is publishable.

## Purpose

This inventory helps readers and researchers:

- discover documented experiments and investigations;
- follow relationships between milestones, datasets, implementations, checkpoints, analyses, and publications;
- distinguish proposed work from implemented, tested, experimentally evaluated, and published work;
- inspect limitations and provenance gaps alongside reported findings.

## Evidence record conventions

Each experiment record should document, where available:

1. Research question and scope.
2. Experiment status and relevant ARENA phase/milestone.
3. Source-code commit references.
4. Configuration, seeds, datasets, checkpoints, and artifact identifiers.
5. Evaluation procedure and measured results.
6. Analysis method and supporting visualisations.
7. Tests and validation performed, including exact commands where practical.
8. Findings, interpretation, limitations, and unresolved questions.
9. Provenance: what is directly verified, what is supported by circumstantial evidence, and what remains unknown.
10. Related experiments and publications.

Do not silently modify original experiment artifacts to fit the Observatory. Preserve original identifiers and distinguish source-controlled code from local or otherwise untracked outputs.

## Status vocabulary

| Status | Meaning |
|---|---|
| Proposed | Planned or designed; not yet implemented. |
| Implemented | Relevant implementation exists. This alone does not mean it has been tested. |
| Tested | Relevant automated or manual tests have been run; state their scope and result. |
| Experimentally evaluated | An experiment has been executed and results recorded. |
| Evidence-reconciled | Related reports, outputs, and summaries have been checked for consistency to the stated extent. |
| Published | A formal research publication has been released. |

Multiple statuses may apply to a record. “Evidence-reconciled” does not mean independently reproduced or scientifically generalisable.

## Repository inventory and milestone traceability

The [ARENA Research Inventory](arena-research-inventory.md) establishes the repository snapshot and research-domain coverage. The [ARENA Milestone Catalogue & System Workflows](arena-milestone-catalogue.md) records the authoritative phase/milestone grouping and distinguishes conceptual workflows from the inspected simulation sequence. The [ARENA Source, Test & Artifact Map](arena-source-map.md) maps current source/test domains and Phase 8 experiment paths. The [Milestone Commit-to-Source/Test Traceability Map](arena-milestone-commit-map.md) records verified changed-file attribution for the available milestone-labelled history, with unresolved identities stated explicitly.

## Experiment register

| Record ID | Investigation | ARENA milestone | Status | Primary record |
|---|---|---|---|---|
| [ARENA-P8-M79-M81](experiments/ARENA-P8-M79-M81.md) | Controlled supervised-learning curves and learning-rate studies | Phase 8, M79–M81 | Experimentally reported; repository evidence inspected; unpublished | [Open evidence record](experiments/ARENA-P8-M79-M81.md) |
| [ARENA-P8-M82](experiments/ARENA-P8-M82.md) | Learning from demonstrations and supervised imitation training | Phase 8, M82 | Implemented; tested; experimentally evaluated; provenance-qualified; unpublished | [Open evidence record](experiments/ARENA-P8-M82.md) |
| [ARENA-P8-M83](experiments/ARENA-P8-M83.md) | Imitation policy simulation evaluation | Phase 8, M83 | Experimentally evaluated; evidence-reconciled; unpublished | [Open evidence record](experiments/ARENA-P8-M83.md) |
| [ARENA-P8-M84-M86](experiments/ARENA-P8-M84-M86.md) | Tabular reinforcement-learning model and simulation training pipeline | Phase 8, M84–M86 | Implemented; tests present; local training outputs recovered and numerically reconciled; no greedy-policy evaluation | [Open evidence record](experiments/ARENA-P8-M84-M86.md) |

## Cross-record evidence ledger

The [ARENA Evidence Ledger & Provenance Register](arena-evidence-ledger.md) consolidates evidence status, source anchors, artifact availability, validation scope and unresolved provenance across M79–M86. It does not replace the individual experiment records.

## Reproducibility audit

The [Phase 8 reproducibility audit](phase-8-reproducibility-audit.md) assesses configuration completeness, source linkage, artifact availability, validation scope and independent-rerun gaps for M79–M86. It also defines a future-run manifest specification; it does not claim that historical experiments were rerun.

## Phase 8 audit

The [Phase 8 research audit](phase-8-audit.md) covers M68–M86, including the supervised-learning foundations, the imitation-learning investigation, and the tabular reinforcement-learning implementation.

The audit distinguishes:
- the 2–16–1 synthetic numerical-learning experiment;
- the 11–16–4 imitation-trained agent policy;
- the discrete-state tabular Q-learning agent.

The audit inspected the ARENA main-branch history and tracked repository tree. It did not rerun experiments or inspect ignored local result directories.

## Research relationships

### Imitation Learning Investigation

```text
M82 — Learning from Demonstrations
  ├── Teacher policy and demonstration dataset
  ├── Feature representation
  ├── Supervised neural-network training
  ├── Xavier initialisation and class-imbalance investigations
  └── Trained checkpoint(s)
          |
          v
M83 — Simulation Evaluation
  ├── Xavier-named checkpoint evaluated against RuleBasedPolicy
  ├── Paired initial scenarios
  ├── Five seed groups
  ├── Resource collection, energy, survival, and fitness
  └── Findings and limitations
          |
          v
Proposed combined publication:
“Imitation Learning in ARENA: From Demonstrations to Behaviour”
```

The exact historical checkpoint-to-training-run identity for the M83 checkpoint remains not independently established. M83 evaluates the Xavier-named checkpoint only, not the baseline or weighting variants.

### Supervised learning investigation

M68–M78 provide the implementation and validation foundation. M79–M81 contain the tracked learning-curve and learning-rate experiment artifacts. These concern the synthetic 2–16–1 numerical task, not the agent-policy network.

### Tabular reinforcement-learning investigation

M84 defines the transition representation and reward model; M85 adds tabular Q-learning and exploration; M86 integrates learning with fixed-step simulation episodes. The committed runner defines 500 training episodes across five seeds. The generated per-seed reports, aggregate report, analysis JSON/Markdown and charts were subsequently recovered from the user's local ignored results directory. Individual and aggregate episode records were reconciled across 500 episodes and seven fields; stage and block statistics were independently recalculated and matched the saved analysis. This is internal numerical reconciliation, not an independent rerun. Training results show a higher late-window mean resource collection, but exploration remained active and no frozen greedy-policy or baseline evaluation was conducted.

## Publication register

The [Research Publication Register](../publications/README.md) tracks candidate research outputs, their evidence bases, status and remaining requirements. No candidate is marked as published.

## Adding future records

1. Create a standalone record under `evidence/experiments/` using its stable identifier.
2. Preserve the distinction between planned, implemented, tested, measured, and published work.
3. Record source commits and artifact hashes where available; do not invent missing provenance.
4. Link related records in both directions where appropriate.
5. Add one row to the experiment register and update research relationships.
6. Verify relative links and confirm committed files can be retrieved.

## ARENA source and test traceability

The [ARENA Source, Test & Artifact Map](./arena-source-map.md) connects the current implementation tree to phase-level test families, experiment runners and tracked outputs. The separate [Milestone Commit-to-Source/Test Traceability Map](./arena-milestone-commit-map.md) records verified patch-level historical attribution; neither map claims line-level authorship or test execution.

## Current inventory scope

This is an initial evidence inventory, not a complete catalogue of all ARENA experiments, datasets or publications. The broader phase/milestone structure is documented in the [ARENA Milestone Catalogue](arena-milestone-catalogue.md). It currently indexes four Phase 8 evidence records covering M79–M86; the separate Phase 8 audit describes the broader M68–M86 scope. Additional records should be added only after their evidence has been inspected and their status accurately established.


## Milestone commit traceability

The [ARENA Milestone Commit-to-Source/Test Traceability Map](arena-milestone-commit-map.md) records verified changed-file lists for milestone-labelled commits M07–M45, M47–M48 and M50–M86, including duplicate M25 history and original phase labels. It preserves unresolved M01–M06 numbered identities and M46/M49 milestone-specific provenance gaps. Early foundation commits have been recovered but are not assigned invented milestone numbers.
