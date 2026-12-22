# Research Evidence Inventory

The evidence inventory is the Observatory's central index of experiment records and their relationships. It is a navigation and provenance layer, not a substitute for the underlying experiment artifacts or a claim that every indexed investigation is publishable.

## Purpose

This inventory helps readers and researchers:

- discover documented experiments and investigations;
- follow relationships between milestones, datasets, implementations, checkpoints, analyses, and publications;
- distinguish proposed work from implemented, tested, experimentally evaluated, and published work;
- inspect limitations and provenance gaps alongside reported findings.

## Evidence record conventions

Each experiment record should have a stable identifier and, where available, document:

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

Use explicit statuses rather than a single ambiguous “complete” label:

| Status | Meaning |
|---|---|
| Proposed | Planned or designed; not yet implemented. |
| Implemented | Relevant implementation exists. This alone does not mean it has been tested. |
| Tested | Relevant automated or manual tests have been run; state their scope and result. |
| Experimentally evaluated | An experiment has been executed and results recorded. |
| Evidence-reconciled | Related reports, outputs, and summaries have been checked for consistency to the stated extent. |
| Published | A formal research publication has been released. |

Multiple statuses may apply to a record. State limitations and outstanding verification separately. “Evidence-reconciled” does not mean independently reproduced or scientifically generalisable.

## Experiment register

| Record ID | Investigation | ARENA milestone | Status | Primary record |
|---|---|---|---|---|
| [ARENA-P8-M82](experiments/ARENA-P8-M82.md) | Learning from demonstrations and supervised imitation training | Phase 8, M82 | Implemented; tested; experimentally evaluated; provenance-qualified; unpublished | [Open evidence record](experiments/ARENA-P8-M82.md) |
| [ARENA-P8-M83](experiments/ARENA-P8-M83.md) | Imitation policy simulation evaluation | Phase 8, M83 | Experimentally evaluated; evidence-reconciled; unpublished | [Open evidence record](experiments/ARENA-P8-M83.md) |

## Research relationships

### Imitation Learning Investigation

The documented relationship is:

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

M82 is the upstream training investigation. Its committed Xavier runner specifies the checkpoint filename consumed by M83. The M82 record documents multiple training variants and distinguishes teacher-label metrics from simulation behaviour.

The exact historical checkpoint-to-training-run identity for the M83 checkpoint remains not independently established; see the M83 record for the detailed provenance boundary. M83 evaluates the Xavier-named checkpoint only, not the baseline or weighting variants.

## Adding future records

When a new investigation is ready to enter the inventory:

1. Create a standalone record under `evidence/experiments/` using its stable identifier.
2. Preserve the distinction between planned, implemented, tested, measured, and published work.
3. Record source commits and artifact hashes where available; do not invent missing provenance.
4. Link related records in both directions where appropriate.
5. Add one row to the experiment register and update the research-relationship section.
6. Verify all relative links and confirm the committed files can be retrieved.

## Current inventory scope

This is the initial evidence inventory. It currently indexes M82 and M83 only. It is not a complete catalogue of ARENA milestones, experiments, datasets, or publications. Additional records should be added only after their evidence has been inspected and their status accurately established.
