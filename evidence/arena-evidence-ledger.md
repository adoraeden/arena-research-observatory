# ARENA Evidence Ledger & Provenance Register

**Observatory stage:** R0.2 — Evidence foundation  
**Scope:** Existing Phase 8 records M79–M86  
**Engine revision used for source inspection:** `57d62f3468de01b2077986f042fef8b4356a9282`  
**Ledger status:** Phase 8 evidence records consolidated and cross-linked; artifact-level provenance remains incomplete. This ledger reflects the available records and does not imply that every historical artifact has been recovered or independently reproduced.

## 1. Purpose

This ledger is the cross-record index for claims, source revisions, experiment configurations, measured outputs, validation and unresolved provenance. It is designed to prevent a common research-documentation failure: a result is presented without a clear path back to the code and evidence that support it.

The ledger does not replace the detailed experiment records. It gives each investigation a consistent evidence status and makes gaps visible across the collection.

## 2. Evidence-status model

A record may hold several statuses at once. These terms are deliberately not interchangeable.

| Status | What it establishes | What it does not establish |
|---|---|---|
| **Source inspected** | Relevant code or commit was inspected. | That it was executed in this audit. |
| **Implemented** | The implementation exists in the stated source revision. | Correctness or empirical effectiveness. |
| **Tests present** | Relevant automated tests exist. | That tests passed in a fresh run. |
| **Tests executed** | A recorded command and result establish that tests ran. | Broad correctness beyond test scope. |
| **Experiment executed** | An experiment run and its outputs or contemporaneous records are available. | Independent reproduction or generalisability. |
| **Evidence reconciled** | Saved outputs and reported summaries agree to a stated scope. | That the original experiment was independently repeated. |
| **Interpreted** | A bounded interpretation is drawn from measured evidence. | A causal explanation unless the design supports one. |
| **Independently reproduced** | A separate execution under documented conditions confirms a result. | Universal validity outside the reproduced conditions. |
| **Publication-ready** | Methods, evidence, provenance, limitations and review requirements are sufficiently complete for a manuscript. | Formal publication. |
| **Published** | A stable public publication exists. | Nothing is implied by a draft, report or Observatory page. |

## 3. Investigation ledger

| Record | Research strand | Source anchor | Evidence available | Validation status | Main unresolved issue | Publication position |
|---|---|---|---|---|---|---|
| [M79–M81](experiments/ARENA-P8-M79-M81.md) | Supervised numerical learning | M79, M80, M81 milestone commits; `supervised_dataset.py`, `supervised_experiment.py`, learning-rate experiment modules and runners | Tracked learning-curve figure; M80 report/figure; M81 report/figure and aggregate results | Repository artifacts and test-module presence inspected; no fresh test or experiment execution in this Observatory audit | Raw per-run machine-readable outputs and stronger robustness scope are limited; one synthetic target and one architecture | Evidence gathering |
| [M82](experiments/ARENA-P8-M82.md) | Imitation dataset and supervised training | `99a12ce45235e896a4c473ff8ca162e202beeba2`; `experiments/imitation_dataset.py`, `intelligence/network.py`, `intelligence/training.py` and dataset/training runners | Dataset description, class counts, baseline/Xavier/weighting reports and local checkpoints described in record | Source and test modules inspected; reports/checkpoints locally inspected; provenance qualified; no claim of fresh test execution in this audit | Ordinary class-weighted run's generating script/version not established; ignored artifacts; single dataset/network seed; template overlap | Draftable only as a qualified preliminary study when provenance caveats remain explicit |
| [M83](experiments/ARENA-P8-M83.md) | Imitation policy simulation evaluation | Evaluation `a93931f98788a1878d6b20767efb81653e41f52d`; training `99a12ce45235e896a4c473ff8ca162e202beeba2`; `experiments/imitation_policy_evaluation.py` | Five seed reports, aggregate and analysis reports, plots, Xavier checkpoint and training report | Targeted tests and Ruff checks are recorded in the experiment record as historical validation; report aggregates reconciled against seed-level outputs | Checkpoint-to-training-run identity not independently proven; one scenario family, short episodes, no independent reproduction | Draftable as a qualified preliminary study together with M82 |
| [M84–M86](experiments/ARENA-P8-M84-M86.md) | Tabular reinforcement learning | M84 `60451bf4fbc3bfb633622679b0e01dc62ee35a54`; M85 `52a99e3cd29f7987d2aa942a584810d4aff18bdc`; M86 `57d62f3468de01b2077986f042fef8b4356a9282`; `intelligence/reinforcement_learning.py`, `experiments/q_learning_experiment.py` | Five per-seed JSON reports, aggregate report, analysis JSON/Markdown and two charts recovered from local ignored results | Episode-level records reconciled across 500 episodes and seven fields; stage and block statistics independently recalculated and matched; no training rerun | Exact source revision producing historical local outputs not independently established; artifact hashes not yet recorded; no saved Q-table; no frozen greedy-policy evaluation or baseline | Evidence gathering / preliminary results; policy-performance claims not supported yet |

## 4. Provenance register

### 4.1 M79–M81 — supervised numerical learning

**Known**
- Experiment network: 2–16–1, 65 trainable parameters.
- Task: one generated nested-`tanh` target function.
- M79 configuration: 100 training examples, 25 evaluation examples, 100 epochs, learning rate 0.1, seed 42.
- M80: four learning rates, one seed (42).
- M81: four learning rates across five seeds (42, 123, 7, 99, 2026).
- Markdown reports and figures are tracked in the ARENA repository.

**Evidence boundary**
- Reported values were inspected in committed outputs.
- The Observatory audit did not rerun the experiment or the test suite.
- Do not call the result a broad benchmark or a general learning-rate recommendation.

### 4.2 M82 — imitation learning

**Known**
- Source anchor: `99a12ce45235e896a4c473ff8ca162e202beeba2`.
- Dataset seed 42; recorded network seed 123; shuffle seed 456.
- Dataset: 50,400 training and 25,200 evaluation examples.
- Architecture: 11–16–4, 260 parameters.
- The teacher is RuleBasedPolicy; the target is teacher-action agreement.
- Baseline, Xavier, ordinary class-weighted and IDLE-weighted training reports are described in the evidence record.

**Qualified**
- Training/evaluation controlled scenario templates overlap; evaluation is not held-out scenario-family generalisation.
- The teacher does not use the energy-ratio input feature in its decision mapping.
- The ordinary class-weighted report's exact generating script/version is not established.
- The IDLE-weighted report has a generic experiment label.
- Checkpoints and reports are ignored by Git; repository history does not establish exact generation provenance for every local artifact.
- Masked IDLE recall is affected by action-availability rules and must not be presented as independent network learning.

### 4.3 M83 — imitation policy simulation evaluation

**Known**
- Evaluation source anchor: `a93931f98788a1878d6b20767efb81653e41f52d`.
- Training source anchor: `99a12ce45235e896a4c473ff8ca162e202beeba2`.
- Five seeds; 10 episodes per seed per policy; 50 episodes per policy.
- The experiment compares RuleBasedPolicy with a neural policy loaded from the Xavier-named checkpoint.
- Individual and aggregate reports were reconciled; targeted test and Ruff commands are recorded in the experiment evidence record.

**Qualified**
- The checkpoint contains architecture and parameter data but no run ID, source revision, report hash or dataset identity.
- Local report/checkpoint timestamps and configuration support their relationship but do not cryptographically prove exact run provenance.
- The five seed groups are a limited sample, and scenarios vary within one world/scenario family.
- Both policies had 100% survival in the short episodes; resource collection is the more discriminating observed metric.
- Fitness includes resource collection plus survival time; with survival time saturated, it is not independent corroboration.

### 4.4 M84–M86 — tabular reinforcement learning

**Known**
- M84 defines a discretised state representation, reward calculator and experience record.
- M85 adds a Q-table, Q-learning update, epsilon-greedy action selection and epsilon scheduling.
- M86 connects the learner to fixed-step simulation episodes.
- The runner specifies five seeds × 100 episodes = 500 training episodes.
- The recovered local per-seed and aggregate episode records were reconciled; the saved stage and block summaries matched independent recalculation.

**Qualified**
- Outputs were recovered from ignored local results, not from the tracked ARENA tree.
- The M86 commit is known, but the exact source revision that generated those historical output files is not independently established.
- No artifact hashes or run manifest are recorded in this ledger yet.
- No reusable Q-table snapshot was identified.
- Epsilon remained approximately 0.366032 at the end of training; exploration was still active.
- There was no separate frozen greedy-policy evaluation, matched baseline comparison or held-out scenario-family evaluation.
- The reconciliation is not an independent rerun.

## 5. Claim-to-evidence rules

Every public-facing result statement should be traceable through this chain:

```text
Claim
  → Evidence record
    → Experiment configuration and seeds
      → Source commit and runner
        → Raw / machine-readable outputs
          → Analysis procedure
            → Figure or reported statistic
              → Limitations and provenance qualification
```

If one link is missing, state that gap beside the claim. Do not silently substitute a nearby artifact or infer a source revision.

### Wording examples

| Evidence available | Appropriate wording | Avoid |
|---|---|---|
| A test exists but was not run in this audit | “Automated tests are present for this behaviour.” | “The behaviour passed testing.” |
| A committed report contains a result | “The committed report records…” | “We independently verified…” |
| Local outputs match aggregate summaries | “The saved outputs were internally reconciled.” | “The experiment was reproduced.” |
| A training trend improves while exploration remains active | “The late training window records a higher mean…” | “The learned policy is superior.” |
| Five seed groups show a consistent direction | “The observed direction was consistent across the five tested seed groups.” | “The method always performs better.” |
| A draft is ready for review | “Manuscript draft in preparation.” | “Published research.” |

## 6. Artifact handling and integrity

- Preserve original engine outputs unchanged.
- Do not commit ignored checkpoints or results to ARENA merely to make the Observatory look complete.
- If a future artifact bundle is created, include a manifest with relative path, byte size, SHA-256, generating command, source revision, configuration, seeds and timestamp where available.
- Mark historical fields unavailable when they cannot be recovered. Do not backfill timestamps or commit IDs from guesses.
- Hashing a file now establishes its current byte identity; it does not prove when or how it was generated.
- Keep machine-readable data available alongside visual summaries whenever publication claims depend on them.

## 7. R0.2 completion criteria

R0.2 can close when:

1. Every known experiment has a stable evidence record and register entry.
2. Each reported finding is linked to its source/configuration/output at the strongest level the evidence supports.
3. Provenance gaps are explicit and consistent across the evidence index, experiment records and publication register.
4. Artifact custody and hash-manifest rules are documented.
5. Publication candidates do not overstate their readiness.
6. The evidence index and publication register have been cross-checked for contradictions.

**Current status: In progress.** The four Phase 8 records are indexed with source anchors, evidence availability, validation scope and publication boundaries. Cross-record status language has been reviewed against the evidence index and publication register; no contradictory publication or independent-reproduction claim was identified in the reviewed summaries. Artifact hashes and exact source-revision-to-output linkage for historical ignored artifacts remain unavailable and must not be inferred. M82/M83 checkpoint lineage and M86 output provenance remain qualified. R0.2 still requires artifact custody decisions and a final consistency review across all records.
