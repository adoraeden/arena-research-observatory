# ARENA Source, Test & Artifact Map

**Source repository:** [adoraeden/ARENA](https://github.com/adoraeden/ARENA)  
**Inspected ref:** `main` at `57d62f3468de01b2077986f042fef8b4356a9282`  
**Inspected tree:** recursive Git tree, 156 entries, not truncated  
**Observatory stage:** R0.1 — Research inventory  
**Record status:** Phase-level source/test mapping and patch-level milestone commit attribution established for the milestone-labelled history M07–M45, M47–M48 and M50–M86; unresolved identities/provenance remain for M01–M06, M46 and M49.

## 1. Purpose and interpretation

This document connects the milestone catalogue to the implementation and verification structure that exists in the inspected ARENA repository.

It is a **traceability map**, not a claim that each milestone has a unique source file, a unique test, or a separately conducted experiment. ARENA evolved incrementally: later modules integrate and extend earlier behaviour, and several milestones are validated through shared integration tests.

The map distinguishes:

- **Implementation location:** source modules that currently contain the relevant system.
- **Verification location:** tests that exercise the behaviour or integration.
- **Experiment evidence:** runners, analysis scripts, reports and plots associated with actual investigations.
- **Provenance status:** whether a milestone-specific commit or artifact link is established, inferred from subsystem structure, or still unresolved.

A source file existing in the current tree proves that the file exists at the inspected revision. It does not by itself prove which milestone first introduced every line. A test existing does not mean it was rerun during this inventory.

## 2. Repository snapshot

The inspected ARENA `main` tree resolves to commit:

```text
57d62f3468de01b2077986f042fef8b4356a9282
```

The recursive tree returned **156 entries** and was **not truncated**. It contains the Python package under `src/arena/`, tests under `tests/`, experiment runners under `scripts/`, and a small set of tracked reports and plots under `results/`.

The repository's tracked result files include:

- `results/learning_rate_comparison.md`
- `results/learning_rate_comparison.png`
- `results/learning_rate_robustness.md`
- `results/learning_rate_robustness.png`
- `results/supervised_learning_curves.png`

The repository also contains `.gitkeep` placeholders in `results/`, `checkpoints/` and `configs/`. Generated checkpoints and most experiment outputs are ignored by Git; their absence from the tracked tree must not be interpreted as proof that an experiment was never run.

## 3. System-level source map

| System | Current implementation paths | Main verification paths |
|---|---|---|
| Core geometry | `src/arena/core/vector.py` | `tests/test_vector.py` |
| Application and rendering | `src/arena/application.py`, `src/arena/visualization/`, `src/arena/__main__.py` | `tests/test_application.py`, `tests/test_main.py`, `tests/test_renderer.py`, `tests/test_window.py` |
| Simulation and world | `src/arena/simulation/engine.py`, `loop.py`, `runner.py`, `world.py` | `tests/test_engine.py`, `tests/test_simulation.py`, `tests/test_simulation_loop.py`, `tests/test_simulation_runner.py`, `tests/test_world.py` |
| Agent state and behaviour | `src/arena/agents/agent.py`, `action.py`, `decision.py`, `perception.py`, `policy.py` | `tests/test_agent.py`, `test_action.py`, `test_decision.py`, `test_perception.py`, `test_policy.py`, `test_autonomous_behaviour.py` |
| Resources | `src/arena/resources/resource.py`, `placement.py`, `spawner.py` | `tests/test_resource.py`, `test_resource_placement.py`, `test_resource_spawner.py`, `test_resource_regeneration.py` |
| Analytics | `src/arena/analytics/population.py`, `resources.py` | `tests/test_population_statistics.py`, `test_population_stability.py`, `test_resource_analytics.py` |
| Artificial-life lifecycle | `src/arena/agents/agent.py`, `src/arena/simulation/engine.py`, `src/arena/evolution/reproduction.py` | `tests/test_energy_consumption.py`, `test_survival.py`, `test_survival_time.py`, `test_reproduction.py`, `test_evolutionary_lifecycle.py`, `test_simulation_integration.py` |
| Evolutionary foundations | `src/arena/evolution/fitness.py`, `selection.py`, `reproduction.py`, `generation.py`; integration in `simulation/engine.py` | `tests/test_fitness.py`, `test_selection.py`, `test_reproduction.py`, `test_generation.py`, `test_selection_comparison.py`, `test_simulation_integration.py` |
| Neural networks and neuroevolution | `src/arena/intelligence/network.py`, `genome.py`, `mutation.py`, `policy.py`, `backpropagation.py`, `loss.py`, `optimizer.py`, `training.py` | `tests/test_neural_network.py`, `test_neural_network_genome.py`, `test_neural_network_mutation.py`, `test_neural_network_policy.py`, `test_backpropagation.py`, `test_loss.py`, `test_optimizer.py`, `test_training.py` |
| Supervised / imitation / RL experiments | `src/arena/experiments/` and `src/arena/intelligence/reinforcement_learning.py` | Experiment-specific tests listed in Section 5 |
| Research visualisation | `src/arena/visualization/` | Learning-curve, learning-rate, imitation comparison and renderer tests |

This table maps current system ownership. It is not a line-by-line dependency graph or a claim of historical introduction order.

## 4. Phase and milestone traceability

The milestone ranges follow the authoritative twelve-phase ARENA roadmap. Historical commit subjects that use a different phase label are retained as provenance facts in the milestone catalogue rather than silently rewriting history.

| Phase / milestones | Implementation paths to inspect | Relevant tests | Traceability assessment |
|---|---|---|---|
| **P1 · M01–M20 — Simulation Engine** | `core/vector.py`; `simulation/engine.py`, `loop.py`, `world.py`, `runner.py`; `application.py`; `visualization/window.py`, `renderer.py` | `test_vector.py`, `test_engine.py`, `test_simulation.py`, `test_simulation_loop.py`, `test_simulation_runner.py`, `test_world.py`, `test_application.py`, `test_renderer.py`, `test_window.py` | Current implementation and test families identified. Early repository initialization, structure, vector, agent-movement and simulation-engine commits were recovered, but numbered M01–M06 identities remain unresolved. |
| **P2 · M21–M30 — Agents & Decision-Making** | `agents/agent.py`, `perception.py`, `decision.py`, `action.py`, `policy.py`; simulation integration | `test_agent.py`, `test_perception.py`, `test_decision.py`, `test_action.py`, `test_policy.py`, `test_autonomous_behaviour.py`, `test_simulation_loop.py` | Subsystem mapping and milestone commit-patch attribution recorded. M25 has duplicate milestone-labelled commit history; preserve both records. |
| **P3 · M31–M40 — Resource Systems** | `resources/resource.py`, `placement.py`, `spawner.py`; `visualization/renderer.py`; simulation integration | `test_resource.py`, `test_resource_placement.py`, `test_resource_spawner.py`, `test_resource_regeneration.py`, `test_renderer.py` | Resource subsystem and milestone patch attribution recorded. M38–M40 historical subjects use a Phase 4 label, while the authoritative roadmap places them in P3. |
| **P4 · M41–M43 — Analytics Foundation** | `analytics/population.py`, `analytics/resources.py`; simulation metrics integration | `test_population_statistics.py`, `test_population_stability.py`, `test_resource_analytics.py`, `test_simulation_integration.py` | Current metric modules and tests identified; M41–M43 commit patches inspected. Metric semantics still require code-level review. |
| **P5 · M44–M50 — Artificial-Life Lifecycle** | `agents/agent.py`; `simulation/engine.py`; `evolution/reproduction.py`; analytics | `test_energy_consumption.py`, `test_survival.py`, `test_survival_time.py`, `test_reproduction.py`, `test_evolutionary_lifecycle.py`, `test_simulation_integration.py` | Lifecycle behaviours have dedicated and integration coverage in the current tree. M46 and M49 milestone-specific commit provenance remains unresolved. |
| **P6 · M51–M57 — Evolutionary Foundations** | `evolution/fitness.py`, `selection.py`, `generation.py`, `reproduction.py`; `experiments/selection_comparison.py`; simulation engine | `test_fitness.py`, `test_selection.py`, `test_generation.py`, `test_reproduction.py`, `test_selection_comparison.py`, `test_simulation_integration.py` | Source/test families and M51–M57 commit patches identified. Experiment-level evidence must remain separate from unit/integration test evidence. |
| **P7 · M58–M67 — Neuroevolution** | `intelligence/network.py`, `genome.py`, `mutation.py`, `policy.py`; `agents/agent.py`; `evolution/reproduction.py` | `test_neural_network.py`, `test_neural_network_genome.py`, `test_neural_network_mutation.py`, `test_neural_network_policy.py`, `test_evolutionary_lifecycle.py` | Current neural genome, mutation and policy paths and M58–M67 commit patches identified. Do not conflate evolutionary parameter search with gradient-based supervised training. |
| **P8 · M68–M86 — Neural Networks & Learning Systems** | `intelligence/loss.py`, `backpropagation.py`, `optimizer.py`, `training.py`, `reinforcement_learning.py`; `experiments/`; `scripts/`; `visualization/` | See Section 5 | M68–M86 commit patches and experiment source/test families identified. Three distinct tracks must remain separate: supervised function approximation, imitation policy learning/evaluation, and tabular Q-learning. |
| **P9–P12 — Planned roadmap** | No implementation is claimed in the inspected snapshot for these roadmap phases. | No phase-completion evidence is claimed. | Roadmap entries only; future work must not be represented as implemented. |

### Important limitation

For P1–P7, the table maps milestone ranges to the current owning modules and test families. It does **not** assert that each individual milestone introduced every listed file or that every listed test was added in the same milestone. The [Milestone Commit-to-Source/Test Traceability Map](./arena-milestone-commit-map.md) now records each verified milestone commit's changed-file list. The mapping remains patch-level: it does not establish that every current file line originated in that milestone, nor that tests were executed.

## 5. Phase 8 experiment traceability

Phase 8 has a more explicit experiment structure and is mapped separately to prevent three different learning approaches from being blended together.

### 5.1 Supervised learning foundations — M68–M81

| Milestone range | Implementation / experiment path | Tests | Tracked evidence |
|---|---|---|---|
| M68–M75 | `intelligence/loss.py`, `backpropagation.py`, `network.py`, `optimizer.py`, `training.py` | `test_loss.py`, `test_backpropagation.py`, `test_neural_network.py`, `test_optimizer.py`, `test_training.py` | No claim that unit tests themselves are experiment results. |
| M76–M78 | `experiments/supervised_dataset.py`, `experiments/supervised_experiment.py`; `scripts/` runner | `test_supervised_dataset.py`, `test_supervised_experiment.py`, `test_training.py` | Experiment setup is represented by source and runner. |
| M79 | `visualization/learning_curves.py`; `scripts/` training runner | `test_learning_curves.py` | `results/supervised_learning_curves.png` |
| M80 | `experiments/learning_rate_comparison.py`; `visualization/learning_rate_comparison.py`; `scripts/run_learning_rate_comparison.py` | `test_learning_rate_comparison.py`, `test_learning_rate_comparison_visualization.py` | `results/learning_rate_comparison.md`, `results/learning_rate_comparison.png` |
| M81 | `experiments/learning_rate_robustness.py`; `visualization/learning_rate_robustness.py`; `scripts/run_learning_rate_robustness.py` | `test_learning_rate_robustness.py`, `test_learning_rate_robustness_visualization.py` | `results/learning_rate_robustness.md`, `results/learning_rate_robustness.png` |

The M79–M81 reports concern the controlled **2–16–1 numerical function-approximation network**. They are not agent-policy performance results.

### 5.2 Imitation learning — M82–M83

| Work | Implementation / runner / analysis | Tests | Evidence and qualification |
|---|---|---|---|
| Demonstration generation | `experiments/imitation_dataset.py`; `scripts/run_imitation_dataset_generation.py` | `test_imitation_dataset.py` | Dataset configuration and class distribution are described in the M82 evidence record. |
| Policy training | `intelligence/network.py`, `training.py`; `scripts/run_imitation_training.py`, `run_class_weighted_imitation_training.py`, `run_xavier_imitation_training.py` | `test_training.py`, `test_neural_network_policy.py` | Baseline, weighted and Xavier runs are different training conditions. Local ignored checkpoints/reports are not automatically tracked in Git. |
| Prediction diagnostics | `scripts/analyze_imitation_predictions.py`, `analyze_xavier_imitation_predictions.py`, `analyze_imitation_feature_overlap.py`, `diagnose_idle_learning.py` and related diagnostics | `test_imitation_policy_analysis.py` where applicable | Diagnostic scripts and output files must be tied to exact run configurations before being treated as publication-grade evidence. |
| In-simulation evaluation | `experiments/imitation_policy_evaluation.py`; `scripts/run_imitation_policy_evaluation.py`; `scripts/analyze_imitation_policy_evaluation.py` | `test_imitation_policy_evaluation.py`, `test_imitation_policy_analysis.py` | Fixed Xavier checkpoint evaluated against the rule-based policy. Five seed groups, 10 episodes per seed and policy; short 10-second episodes. Not evidence of unseen-family generalisation or long-term survival superiority. |

The imitation policy is an **11–16–4 network** with 260 trainable parameters. It is distinct from the 2–16–1 supervised numerical network.

### 5.3 Tabular reinforcement learning — M84–M86

| Milestone | Implementation / runner / analysis | Tests | Evidence status |
|---|---|---|---|
| M84 — transition model | `intelligence/reinforcement_learning.py` | `test_reinforcement_learning.py` | State abstraction, reward calculation and experience representation. |
| M85 — Q-learning | `intelligence/reinforcement_learning.py` | `test_reinforcement_learning.py` | Q-table updates, epsilon-greedy selection and epsilon scheduling. |
| M86 — simulation integration | `experiments/q_learning_experiment.py`; `scripts/run_q_learning_experiment.py`; `scripts/analyze_q_learning_experiment.py` | `test_q_learning_experiment.py` | Recovered output reports were reconciled in the separate M84–M86 evidence record. Training used exploration; no separate frozen greedy-policy evaluation was conducted. |

M84–M86 implement **tabular Q-learning** over a hand-designed discrete state representation. This is not DQN and does not use a deep Q-network.

## 6. Evidence classification rules

Use the following labels consistently in the Observatory:

| Label | Meaning |
|---|---|
| **Implemented** | Relevant code exists in the inspected source revision. |
| **Test present** | A relevant test exists in the repository. This does not imply it was rerun during the audit. |
| **Tested in recorded run** | A dated or otherwise attributable test execution record is available. |
| **Experiment conducted** | A runner was executed and outputs or a contemporaneous record exist. |
| **Evidence reconciled** | Reported values were checked against underlying output records or independently recomputed summaries. |
| **Interpreted** | A conclusion is drawn from results, with limitations stated. |
| **Reproduced** | An independent repeat under specified conditions confirms the result. Do not use this label for a single run or a re-analysis of the same output. |
| **Published** | A publication has actually been released; a draft or Observatory record is not a publication. |
| **Planned / unresolved** | Future work or missing provenance; not implemented evidence. |

## 7. Open provenance and inventory gaps

1. **M01–M06:** no milestone-specific titles or source mapping are established by the inspected milestone-labelled history. Recover original notes, old repository snapshots or early commit history before filling this gap.
2. **M46 and M49:** lifecycle scopes are recorded from established project continuity, but exact milestone commit provenance remains unresolved.
3. **M25:** two milestone-labelled commits share the same identifier. Their distinct changed-file contributions are recorded separately as M25-A and M25-B in the commit map.
4. **Patch-level boundary:** the companion commit map records changed-file attribution for milestone-labelled commits M07–M45, M47–M48 and M50–M86. It does not prove test execution, complete line-level authorship, or current runtime call order.
5. **Phase labels:** historical subjects for M38–M40 differ from the authoritative roadmap grouping. The Observatory uses the roadmap for phase navigation and preserves original subjects as history.
6. **Ignored experiment artifacts:** local checkpoints and reports may exist outside the tracked tree. Their provenance, hashes and exact source revision must be recorded individually before publication use.
7. **README discrepancy:** the ARENA README at the inspected revision contains older Phase 8 status language. The discrepancy is documented; this Observatory inventory does not modify the engine repository.
8. **Audit execution:** this source map inspected the remote source tree and selected implementation/test files. It did not rerun the complete ARENA test suite or lint checks.

## 8. Remaining R0.1 review

The following items are genuine remaining review tasks; completed patch-level attribution is not repeated as an open action.

- Resolve M01–M06 numbered identities only if original project records, early repository snapshots or continuity exports provide defensible evidence. The recovered foundational commits remain unnumbered otherwise.
- Recheck M46 and M49 against available history and preserve them as unresolved if no milestone-specific commit can be established.
- Verify that each Phase 8 experiment record links to its relevant runner, analysis implementation, tests and tracked or recovered artifact evidence.
- Check catalogue diagrams for a clear distinction between inspected execution flow and conceptual research workflows.
- Review cross-document status language and the remaining evidence/provenance boundaries before closing R0.1.

**R0.1 status: Inventory and patch-level milestone attribution established; final consistency review in progress.** The companion [milestone commit map](./arena-milestone-commit-map.md) records verified changed-file attribution for milestone-labelled commits M07–M45, M47–M48 and M50–M86. M01–M06 numbered identities and M46/M49 milestone-specific provenance remain unresolved. Phase 8 experiment records are linked in Section 5; artifact-level provenance and independent rerun status remain governed by the evidence ledger and reproducibility audit.
