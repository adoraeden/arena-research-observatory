# ARENA Reproducibility Audit — Phase 8

**Observatory stage:** R0.3 — Reproducibility audit  
**Scope:** M79–M86  
**Engine source reference:** `57d62f3468de01b2077986f042fef8b4356a9282`  
**Audit status:** Reproducibility levels assessed against the available evidence; artifact-level verification remains incomplete. No experiments or full test suite were rerun as part of this audit.

## 1. Purpose

This audit evaluates whether the Phase 8 investigations can be independently reconstructed from the records currently available. It separates:

- **Procedural reproducibility:** whether the method, configuration and commands are sufficiently specified.
- **Computational reproducibility:** whether the source revision, dependencies, seeds and artifacts are identifiable enough to rerun the same computation.
- **Result verification:** whether reported summaries can be checked against underlying outputs.
- **Independent reproduction:** whether a separate execution has confirmed the reported result.

These are different levels. A saved chart is not a reproducibility package; a seed alone does not guarantee reproducibility if code, data-generation logic, environment and configuration are missing.

## 2. Reproducibility levels

| Level | Meaning | Minimum evidence |
|---|---|---|
| **R0 — Described** | The investigation can be understood at a high level. | Research question, method and scope. |
| **R1 — Configured** | Key settings are documented. | Architecture, dataset, seeds, hyperparameters, environment and episode settings where relevant. |
| **R2 — Source-linked** | The implementation and runner are tied to a known revision. | Commit SHA, source paths, exact command and dependency/environment record. |
| **R3 — Artifact-verifiable** | Outputs can be checked against a manifest and analysis procedure. | Raw outputs, report/figure hashes, analysis code, machine-readable run metadata. |
| **R4 — Independently rerun** | A separate execution under recorded conditions reproduces the computation and comparable results. | Fresh run log, environment, command, outputs, comparison and documented tolerances. |
| **R5 — Independently replicated** | The finding is tested through a separately designed or independently implemented study. | Independent protocol, data or implementation, analysis and comparison. |

A level is not awarded merely because a document lists its requirements. This audit uses “current evidence” descriptions rather than implying that a higher level has been achieved.

## 3. Cross-experiment matrix

| Investigation | Configuration | Source linkage | Output evidence | Validation / rerun status | Main reproducibility blockers |
|---|---|---|---|---|---|
| **M79** learning curves | 2–16–1; 100 train / 25 eval; 100 epochs; LR 0.1; seed 42 | Source modules and runner are in ARENA; milestone source anchor recorded in audit/catalogue | Tracked learning-curve PNG | Existing report/figure inspected; no fresh rerun in Observatory audit | Exact environment snapshot and raw epoch-level machine-readable output not included in current evidence record |
| **M80** learning-rate comparison | 2–16–1; 100 / 25; 100 epochs; seed 42; LR 0.01, 0.05, 0.1, 0.2 | Experiment implementation, runner, tests and milestone commit are present | Tracked Markdown report and PNG | Reported values inspected; no fresh rerun | Single seed; raw per-run arrays and environment manifest not linked |
| **M81** learning-rate robustness | 2–16–1; 100 / 25; 100 epochs; seeds 42, 123, 7, 99, 2026; four learning rates | Experiment implementation, runner, tests and milestone commit are present | Tracked Markdown report and PNG; individual run results described in report | Reported aggregate and per-run values inspected; no fresh rerun | Five selected seeds; raw machine-readable outputs and environment manifest not linked |
| **M82** imitation training | Dataset seed 42; network seed 123; shuffle seed 456; 11–16–4; LR .05; 10 epochs; 50,400 train / 25,200 eval | M82 commit `99a12ce45235e896a4c473ff8ca162e202beeba2`; multiple runners and source modules | Local ignored reports/checkpoints described in evidence record | Source/tests inspected; local reports/checkpoints inspected; no independent rerun | Exact artifact-to-run linkage incomplete; ordinary class-weighted generating version unknown; no complete immutable dataset bundle or run manifest |
| **M83** imitation policy evaluation | Five seeds; 10 episodes per seed per policy; 5 agents, 3 resources; 10 s; dt 1/60; Xavier-named 11–16–4 checkpoint | Evaluation commit `a93931f98788a1878d6b20767efb81653e41f52d`; training commit `99a12ce45235e896a4c473ff8ca162e202beeba2` | Local seed reports, aggregate, analysis and plots; checkpoint/report hashes are recorded in M83 evidence record | Targeted test commands and Ruff checks recorded; seed-level and aggregate outputs reconciled; no independent experiment rerun | Checkpoint has no embedded run/source identity; exact historical producing revision not independently proven; environment manifest absent |
| **M84–M86** tabular Q-learning | Five seeds × 100 episodes; one agent, three resources, 600 steps, dt 1/60; epsilon 1.0→minimum .05, decay .99; learning rate .1; discount .99 | M84, M85 and M86 commits recorded; source, runner, analysis and tests inspected | Five per-seed JSONs, aggregate JSON, analysis JSON/Markdown, two charts recovered from local ignored directory | 500 episodes × seven fields reconciled; stage and block statistics independently recalculated; no fresh training rerun | Artifact hashes absent; exact generating source revision not established; no run manifest; no Q-table snapshot; no frozen greedy-policy evaluation |


## 3.1 Current evidence level assessment

The levels below describe the strongest level fully supported by the evidence currently recorded, not the level that a future run could reach. Partial source linkage is noted separately; it does not satisfy every requirement of the next level.

| Investigation | Highest fully supported level | Evidence supporting the assessment | Missing evidence for the next level |
|---|---|---|---|
| **M79–M81** | **R1 — Configured** | Architecture, task, sample counts, learning rates and seed configurations are documented; source modules, runners and tracked reports are identified. | A complete execution record tying an exact command, clean/dirty source revision, Python/platform and dependency snapshot to each reported run. Raw machine-readable per-run outputs are not preserved as a complete immutable bundle. |
| **M82** | **R1 — Configured** | Dataset, network and shuffle seeds, architecture, training settings, data dimensions, class counts and relevant source commit are documented. | Exact generating script/version for every training variant, immutable dataset/checkpoint/report bundle, per-run manifest, dependency/environment record and cryptographic artifact inventory. |
| **M83** | **R1 — Configured** | Evaluation and training source commits, scenario settings, seed groups, episode counts, local reports and checkpoint are documented; report summaries were reconciled. | A manifest binding the checkpoint to its exact training run and source revision, plus environment/command metadata and hashes for the complete evaluation output bundle. |
| **M84–M86** | **R1 — Configured** | State/reward design, Q-learning settings, five seeds, 500-episode configuration, source commits and recovered episode-level outputs are documented; saved summaries were recalculated and reconciled. | Exact source revision and working-tree state that generated the ignored outputs, run manifest, artifact hashes, dependency/environment record and Q-table snapshot. |

**Interpretation:** all four investigation groups are at R1 on a strict reading of the published level definitions. M79–M81, M83 and M84–M86 have meaningful source/runner anchors, but none has a complete execution-and-environment record that justifies awarding R2. M83 has two recorded file hashes, but that alone does not make its entire output bundle R3 artifact-verifiable.

## 4. Experiment-specific findings

### 4.1 M79–M81: supervised numerical learning

**Strengths**
- The target function, network architecture, sample counts, epochs, learning rates and seeds are documented.
- M80 controls the learning-rate comparison under one seed.
- M81 extends the comparison across five seeds and reports sample standard deviations.
- The Markdown reports and plots are tracked in the engine repository.

**Gaps**
- The current evidence package does not include a complete environment lock/snapshot.
- Raw machine-readable outputs are not linked as a stable artifact bundle.
- The five-seed study is a limited robustness check, not an independent replication.
- M80 and M81 use one synthetic target and fixed architecture.

**Recommended next step**
Create a versioned run manifest for future executions, including exact command, Python and package versions, source commit, dataset-generation parameters, seed list, output paths and hashes. Preserve existing tracked results as historical records; do not rerun over them.

### 4.2 M82: imitation training

**Strengths**
- Dataset generation, teacher policy, feature order, action order, target encoding, dataset sizes and class counts are documented.
- Dataset, network and shuffle seeds are recorded.
- The training architecture and key hyperparameters are described.
- The evidence record explicitly separates raw classifier metrics from action-masked policy metrics.

**Gaps**
- The generated dataset and checkpoint files are ignored by Git.
- The ordinary class-weighted report's exact generating script/version is not established.
- The IDLE-weighted report label is ambiguous.
- The checkpoint does not embed a run ID or source commit.
- Controlled scenario templates overlap between training and evaluation; this is not unseen-family evaluation.
- A single dataset/network seed does not establish robustness.

**Recommended next step**
For future runs, save an immutable run manifest beside each report and checkpoint. Include dataset hash, script path, source commit, seed values, architecture, hyperparameters, class weights, metric definitions and artifact hashes. Do not retroactively assert unknown metadata for historical files.

### 4.3 M83: imitation policy evaluation

**Recorded artifact hashes**

The M83 evidence record contains SHA-256 values for the local Xavier checkpoint (`3ADCF45365E98F05FB06CCC3DF10040818E6BF303C83B2C1C099D4C23C62DC6B`) and its training report (`E71B227E7760BADD246D71EFBB7CA2720EB89CFF225799695EBF4F49A42FF5BA`). These identify the inspected file bytes as recorded in that historical evidence record. They do not prove when the files were generated, which exact source revision produced them, or that all evaluation outputs belong to the same run. The audit did not recompute these hashes.

**Strengths**
- The evaluation commit and training commit are identified.
- Paired initial scenarios, seed groups, episode counts and policy routing are described.
- The checkpoint and training report have recorded SHA-256 hashes.
- Individual seed outputs and aggregate summaries were checked for consistency.
- Targeted tests and Ruff checks are recorded.

**Gaps**
- The checkpoint lacks embedded source revision, run identifier and dataset identity.
- Filesystem timestamps support, but do not prove, checkpoint-to-report provenance.
- The evaluation uses one scenario family and short episodes.
- No independent rerun has been conducted.

**Recommended next step**
Future evaluation runners should emit a run manifest containing checkpoint hash, training-run ID, source commit, scenario configuration, paired episode seed, policy identity and output hashes. Evaluate multiple training variants under the same protocol if comparing class weighting or initialization.

### 4.4 M84–M86: tabular Q-learning

**Strengths**
- M84/M85/M86 source commits and the training runner are identified.
- The five-seed, 500-episode configuration is recorded.
- Recovered per-seed and aggregate records were reconciled across 500 episodes and seven fields.
- Stage and ten-episode block statistics were recalculated and matched the saved analysis.

**Gaps**
- The historical output files are local ignored artifacts.
- Their exact generating source revision is not independently established.
- Artifact hashes and run manifest have not yet been recorded.
- No Q-table checkpoint was saved or identified.
- Exploration remained active; no frozen greedy-policy evaluation exists.
- No rule-based baseline or held-out scenario-family evaluation was conducted.
- Numerical reconciliation is not an independent rerun.

**Recommended next step**
Preserve the existing training outputs. For a new experiment, add explicit Q-table persistence and a run manifest, then evaluate a frozen policy with epsilon zero and learning updates disabled. Compare it with a rule-based baseline using paired initial conditions and separate evaluation seeds. Keep that follow-up distinct from M86.

## 5. Reproducible run manifest specification

Future experiment runs should emit a machine-readable manifest. The following is a **schema example**, not a record of an existing run:

```json
{
  "schema_version": "1.0",
  "experiment_id": "ARENA-<phase>-<milestone>-<run>",
  "status": "planned | executed | reconciled",
  "source": {
    "repository": "adoraeden/ARENA",
    "commit": "<full-commit-sha>",
    "working_tree": "clean | dirty | unknown"
  },
  "execution": {
    "command": "<exact-command>",
    "python_version": "<version>",
    "platform": "<platform>",
    "dependencies": "<lockfile-or-environment-reference>"
  },
  "configuration": {},
  "seeds": {},
  "inputs": [],
  "outputs": [
    {
      "path": "<relative-path>",
      "bytes": null,
      "sha256": null
    }
  ],
  "notes": [],
  "limitations": []
}
```

Unknown values must remain null or be marked unknown. Never populate historical manifests by guessing.

## 6. Minimum reproducibility checklist

Before a future experiment is considered ready for publication:

- [ ] Research question and primary outcome are stated before execution.
- [ ] Source commit and working-tree state are recorded.
- [ ] Exact command and configuration are saved.
- [ ] Python version, platform and dependency versions are recorded.
- [ ] Dataset or scenario-generation procedure and input hashes are recorded.
- [ ] All random seeds and seed roles are named.
- [ ] Raw or machine-readable outputs are preserved.
- [ ] Analysis script and metric definitions are versioned.
- [ ] Figures can be regenerated from the recorded data.
- [ ] Artifact hashes are stored in a manifest.
- [ ] Test commands and outcomes are recorded separately from experiment results.
- [ ] Limitations and deviations are documented.
- [ ] A rerun is compared using stated tolerances.
- [ ] Independent reproduction is not claimed unless a separate run actually occurred.

## 7. Priority remediation plan

| Priority | Action | Reason | Applies to |
|---|---|---|---|
| **P0** | Preserve historical reports/checkpoints and avoid overwriting | Protects existing evidence | M79–M86 |
| **P0** | Record hashes for recovered M86 outputs if the original files remain available | Adds byte-level identity without claiming historical provenance | M86 |
| **P0** | Recompute and manifest M83 checkpoint/report hashes if the exact local files remain available; extend to the complete evaluation bundle | Confirms present file identity and improves bundle integrity without retroactively proving run lineage | M83 |
| **P0** | Keep the M82/M83 checkpoint provenance qualification visible | Prevents unsupported source-to-checkpoint claims | M82–M83 |
| **P1** | Add manifest generation to future experiment runners | Makes future runs traceable | New experiments |
| **P1** | Persist Q-table snapshots for future RL evaluation | Enables frozen-policy evaluation | Follow-up to M86 |
| **P1** | Conduct a separate frozen greedy-policy evaluation against a matched baseline | Tests policy performance rather than exploratory training trend | Follow-up to M86 |
| **P2** | Expand held-out scenario families and seeds | Tests robustness and generalisation more meaningfully | Imitation and RL follow-ups |
| **P2** | Package machine-readable data with publication figures | Allows readers to inspect and regenerate reported analyses | All publication candidates |

## 8. Audit boundaries

- This is a documentation and source/artifact audit.
- It did not execute the ARENA test suite.
- It did not rerun M79–M86 experiments.
- It did not independently reproduce any reported experiment.
- The M83 targeted test/Ruff results and M86 numerical reconciliation are recorded from prior evidence records; they are not new executions performed during this audit.
- The audit does not modify ARENA source code, reports, checkpoints or local outputs.

## 9. R0.3 exit criteria

R0.3 can close when:

1. Each experiment record has a reproducibility level supported by evidence.
2. Existing artifact hashes are recorded where the exact files are available, and the M83 hashes are rechecked against the exact files if they remain accessible.
3. Historical provenance gaps remain explicit.
4. A reusable run-manifest specification is adopted.
5. Follow-up experiments are clearly separated from historical results.
6. The publication register reflects the actual reproducibility status.

**Current status: In progress.** The four investigation groups have been assessed conservatively at R1 — Configured; source/runner anchors and partial artifact evidence are documented without overstating R2 or R3. The M83 record contains two historical SHA-256 values, but this audit did not recompute them and they do not establish complete bundle provenance. M86 artifact hashes, exact historical source-to-output linkage, complete artifact manifests and final cross-record consistency remain outstanding. No experiment or test suite was rerun.
