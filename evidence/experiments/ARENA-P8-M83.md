# ARENA-P8-M83 — Imitation Policy Simulation Evaluation

## Record metadata

| Field | Value |
|---|---|
| Record ID | ARENA-P8-M83 |
| Project | ARENA — Adaptive Intelligence Research Laboratory |
| Phase / milestone | Phase 8 — Neural Networks & Learning Systems / M83 |
| Research grouping | Imitation Learning Investigation |
| Status | Experimentally evaluated; evidence-reconciled; unpublished |
| Evaluation source commit | a93931f98788a1878d6b20767efb81653e41f52d |
| Training source commit | 99a12ce45235e896a4c473ff8ca162e202beeba2 |
| Evaluation seeds | 42, 123, 7, 99, 2026 |
| Episodes | 10 per seed per policy; 50 per policy total |
| Policies compared | RuleBasedPolicy teacher vs imitation-trained NeuralNetworkPolicy |

This is an evidence record, not a publication and not an independent reproduction. It preserves the experiment as conducted and distinguishes recorded observations from interpretation and unresolved provenance.

## 1. Research question

Does a neural network trained through imitation learning perform effectively when controlling ARENA agents in simulation, compared with the RuleBasedPolicy that supplied the demonstrations?

The evaluation moves beyond agreement with teacher labels: it measures policy behaviour in the simulation through resource collection, energy, survival, and fitness.

## 2. Relationship to M82

M83 consumes the checkpoint path specified by the M82 Xavier-named training runner.

### M82 training configuration

| Parameter | Recorded value |
|---|---:|
| Dataset seed | 42 |
| Network seed | 123 |
| Shuffle seed | 456 |
| Architecture | 11–16–4 |
| Parameter count | 260 |
| Learning rate | 0.05 |
| Epochs | 10 |
| Training examples | 50,400 |
| Evaluation examples | 25,200 |
| Initial evaluation MSE | 1.2865624845177783 |
| Final training MSE | 0.2942527205865989 |
| Final evaluation MSE | 0.3020393868577914 |
| Final evaluation accuracy | 0.8222619047619047 |

The network implementation in src/arena/intelligence/network.py uses Xavier uniform bounds for both weight matrices and zero-initialised biases. It uses numpy.random.default_rng(seed). The M82 runner supplies network seed 123. Thus, Xavier initialization is verified from implementation, not inferred solely from the checkpoint filename.

### M82 training artifact identity

- Checkpoint: checkpoints/imitation_policy_xavier_seed_42.npz
- Checkpoint SHA-256: 3ADCF45365E98F05FB06CCC3DF10040818E6BF303C83B2C1C099D4C23C62DC6B
- Training report: results/imitation_training/xavier_imitation_training_seed_42.json
- Training report SHA-256: E71B227E7760BADD246D71EFBB7CA2720EB89CFF225799695EBF4F49A42FF5BA

The checkpoint contains scalar input_size=11, hidden_size=16, output_size=4, and a 260-element float64 parameters array. It contains no training-run ID, source commit, dataset identity, seed metadata, report hash, or timestamp.

The local checkpoint and training report have matching filesystem creation times (18 December 2026, 00:15:03) and modification times (18 December 2026, 00:31:38). These observations, the matching report configuration, and the committed runner's output path strongly support their relationship. They do not cryptographically prove that these exact checkpoint bytes were produced by the run represented by this report. The artifacts are ignored by Git, so their historical generation is not established by repository history.

The term “Xavier” in the checkpoint name is consistent with and supported by the committed network implementation. It is not an independently verifiable historical record of the exact process that produced the local checkpoint.

## 3. Experimental setup

The committed M83 runner is scripts/run_imitation_policy_evaluation.py. It evaluates the checkpoint checkpoints/imitation_policy_xavier_seed_42.npz.

| Setting | Value |
|---|---:|
| Seeds | 42, 123, 7, 99, 2026 |
| Episodes per seed per policy | 10 |
| Total episodes per policy | 50 |
| Initial agents per episode | 5 |
| Initial resources per episode | 3 |
| Episode duration | 10 seconds |
| Fixed simulation step | 1/60 second |
| Network architecture | 11–16–4 |
| Retraining during evaluation | None |

The two policies receive copies of the same generated initial scenario for each paired episode. The evaluation uses the same episode seed for both policy runs. Once action trajectories diverge, subsequent stochastic events are not guaranteed to remain identical; this is not a guarantee of common random numbers throughout each episode.

Scenarios vary random initial agent positions and resource layouts within the same world setup. They do not represent different environment types, physics regimes, or held-out scenario families.

### Policy routing

The evaluation implementation creates a simulation with RuleBasedPolicy() as its decision-system fallback. The simulation first checks whether an agent has a neural policy; if it does, that policy decides the action. Agents without a neural genome use the fallback rule-based policy. The compared neural agents therefore use the loaded imitation checkpoint rather than silently falling back to the teacher.

## 4. Results

### Aggregate results

The aggregate uses the five seed-level averages. Values below are mean ± sample standard deviation across those five seed groups.

| Metric | Rule-based | Imitation neural |
|---|---:|---:|
| Resources collected per agent | 21.65 ± 2.24 | 27.76 ± 3.70 |
| Fitness | 31.65 ± 2.24 | 37.76 ± 3.70 |
| Final energy | 93.92 ± 0.36 | 95.66 ± 0.57 |
| Survival time | 10.00 ± 0.00 s | 10.00 ± 0.00 s |
| Survivors | 5.00 ± 0.00 | 5.00 ± 0.00 |
| Survival rate | 100% ± 0% | 100% ± 0% |

The mean difference in resources collected per agent across the five seed-level comparisons is approximately +6.11 resources per agent, with a sample standard deviation of approximately 3.99, calculated from the full-precision aggregate values. Rounded display values may produce small differences.

The imitation policy has a higher resource-collection mean in all five seed groups:

| Seed | Rule-based | Imitation neural | Difference |
|---:|---:|---:|---:|
| 42 | 20.0533 | 25.8333 | +5.7800 |
| 123 | 22.0000 | 33.3033 | +11.3033 |
| 7 | 19.2400 | 27.9533 | +8.7133 |
| 99 | 25.0400 | 28.4200 | +3.3800 |
| 2026 | 21.9267 | 23.3133 | +1.3867 |

### Individual paired episodes

An individual episode is counted as an imitation-policy win only when its resource collection per agent is strictly greater than that of the paired rule-based episode. A tie counts as neither a win nor a loss.

- Imitation neural wins: 35 of 50 episodes (70%).
- Rule-based wins: 15 of 50 episodes (30%).
- The imitation policy wins all five seed-level averages, but does not win every individual episode.

The distinction matters: the five positive seed-level averages do not imply 50 individual wins. Some individual episodes show substantial negative differences for the imitation policy.

### Fitness interpretation

The fitness evaluator uses:

fitness = resources_collected × resource_weight + survival_time × survival_weight

Both weights are 1.0 in this experiment, and both policies survive for the full 10-second episode. Consequently, fitness is effectively resource collection plus 10 seconds of survival contribution. The reported fitness increase is therefore mechanically dependent on resource collection; it is not an independent performance result.

## 5. Findings

Across the five tested random-seed groups, the Xavier-initialized imitation policy achieved higher mean resource collection per agent than the RuleBasedPolicy teacher. The advantage was positive in all five seed-level averages and in 35 of 50 paired episodes.

Both policies achieved 100% survival during the 10-second evaluation episodes. This experiment therefore provides no evidence of improved survival or long-term survival.

The result provides preliminary evidence that a neural policy trained from teacher demonstrations can transfer learned behaviour into measurable simulation performance. It is a meaningful bridge from teacher-agreement metrics to an in-simulation behavioural outcome.

## 6. Limitations and qualifications

1. Only five seed groups were evaluated.
2. The five seed groups are replications within this study, not independent reproduction of the study by another researcher or separate independent full experiment executions.
3. The scenarios vary initial positions and resource layouts within one world setup; unseen environment types and scenario families were not tested.
4. The episodes last only 10 seconds. Long-term survival, lifecycle outcomes, and multi-generation effects were not evaluated.
5. Both policies survived every episode, so survival outcomes do not distinguish them.
6. The imitation policy lost 15 of the 50 individual paired episodes despite winning all five seed-level averages.
7. No statistical significance test or confidence interval was reported. The observed differences should not be described as statistically significant.
8. The experiment evaluates the Xavier-named checkpoint only. It does not compare the baseline, ordinary class-weighted, or IDLE-weighted checkpoints in simulation.
9. The evaluation does not establish universal superiority, robustness to arbitrary seeds, or generalisation to unseen environments.
10. Fitness is not an independent outcome here because survival duration is fixed and equal between policies.

## 7. Reproducibility and validation

### Source commits

- M82 training implementation: 99a12ce45235e896a4c473ff8ca162e202beeba2 — Phase 8 - Milestone 82: Investigate Imitation Learning.
- M83 evaluation implementation: a93931f98788a1878d6b20767efb81653e41f52d — Phase 8 - Milestone 83: Evaluate Imitation Policy in Simulation.

### Relevant source and test files

- src/arena/intelligence/network.py
- src/arena/experiments/imitation_policy_evaluation.py
- scripts/run_xavier_imitation_training.py
- scripts/run_imitation_policy_evaluation.py
- scripts/analyze_imitation_policy_evaluation.py
- tests/test_imitation_policy_evaluation.py
- tests/test_imitation_policy_analysis.py

### Exact validation commands recorded

Evaluation tests:

```powershell
pytest tests/test_imitation_policy_evaluation.py -v
```

Result: 5 passed.

Analysis tests, using an explicit repository-root and source path:

```powershell
$env:PYTHONPATH = "$PWD;$PWD\src"
pytest tests/test_imitation_policy_analysis.py -v
Remove-Item Env:PYTHONPATH
```

Result: 5 passed.

The initial combined default invocation:

```powershell
pytest tests/test_imitation_policy_evaluation.py tests/test_imitation_policy_analysis.py -v
```

did not collect cleanly: the analysis test import from scripts failed with ModuleNotFoundError: No module named 'scripts'. The repository's pytest configuration sets pythonpath = ["src"]; the repository root was not on the test import path in that invocation. The two test files passed separately with the workaround above. Therefore, the accurate statement is **10 targeted tests passed across separate invocations; the combined default invocation has an import-path collection issue**.

Ruff command:

```powershell
ruff check \
    src/arena/experiments/imitation_policy_evaluation.py \
    scripts/analyze_imitation_policy_evaluation.py \
    tests/test_imitation_policy_evaluation.py \
    tests/test_imitation_policy_analysis.py
```

Result: all checks passed. These are the four files checked by Ruff.

### Artifact consistency

The five individual M83 seed reports were compared with their corresponding entries in m83_multi_seed_summary.json. All six summary metrics for both policies matched for all five seeds within a tolerance of 1e-12.

The aggregate and individual reports are local result artifacts ignored by Git. Their consistency was checked from the inspected files; this does not mean they are tracked in the source repository.

## 8. Evidence provenance register

| Evidence item | Location / identity | Status |
|---|---|---|
| M82 training source | M82 commit 99a12ce... | Committed source inspected |
| Xavier initialization implementation | src/arena/intelligence/network.py | Verified in source |
| M82 training runner | scripts/run_xavier_imitation_training.py | Committed source inspected |
| Training report | xavier_imitation_training_seed_42.json; SHA-256 recorded above | Local artifact inspected; ignored by Git |
| Checkpoint | imitation_policy_xavier_seed_42.npz; SHA-256 recorded above | Local artifact inspected; ignored by Git |
| M83 evaluation source | M83 commit a93931f... | Committed source inspected |
| Five individual seed reports | results/imitation_policy_evaluation/m83_imitation_policy_evaluation_seed_*.json | Local artifacts inspected |
| Aggregate report | m83_multi_seed_summary.json | Local artifact inspected; reconciled against individual reports |
| Analysis report | m83_multi_seed_analysis.json, m83_multi_seed_analysis.md | Inspected |
| Visualisations | m83_fitness_comparison.png, m83_resources_comparison.png | Present in local results folder |
| Tests and lint | Commands and outcomes above | Targeted tests and Ruff checks recorded |

### Provenance boundary

The committed M82 runner specifies the checkpoint filename that the committed M83 runner later consumes. The architecture, training configuration, local report, checkpoint contents, and filesystem timestamps are consistent with this relationship. However, the checkpoint does not embed a source revision, run identifier, or report hash, and the checkpoint/report are ignored by Git. The exact historical source revision that generated the checkpoint is therefore **not independently established**.

## 9. Publication relationship

M83 should initially be represented as an experiment record within a broader **Imitation Learning Investigation**, linked to M82:

- **M82 — Learning from Demonstrations:** teacher policy, dataset generation, feature representation, supervised training, weight initialisation, and class-imbalance experiments.
- **M83 — Simulation Evaluation:** trained checkpoint, rule-based comparison, paired initial scenarios, five seed groups, resource collection, survival, fitness, findings, and limitations.

Proposed combined publication:

**Imitation Learning in ARENA: From Demonstrations to Behaviour**

M83 is not marked as published. The record should retain links to the original machine-readable reports and figures when those artifacts are made available to the Observatory. Do not silently replace or edit the original ARENA experiment outputs to fit the Observatory.

## 10. Observatory presentation requirements

A future experiment page should expose an **Experiment Evidence** section with:

1. Research question
2. Experimental setup
3. Implementation
4. Results
5. Visual analysis
6. Findings
7. Limitations
8. Reproducibility
9. Evidence provenance

Readers should be able to inspect the underlying seed-level evidence behind aggregate charts and comparisons. The Observatory should distinguish measured results, interpretation, limitations, and unresolved provenance rather than presenting a polished headline metric alone.
