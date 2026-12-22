# Phase 8 Research Audit — M68–M86

## Audit metadata

| Field | Value |
|---|---|
| Audit scope | ARENA Phase 8 milestones M68–M86 |
| Repository inspected | `adoraeden/ARENA` |
| Inspected branch | `main` |
| Inspected head | `57d62f3468de01b2077986f042fef8b4356a9282` |
| Audit method | Git commit history, recursive repository tree, selected source files, tests, README and tracked result reports |
| Purpose | Establish research groupings, evidence availability and publication readiness |
| Status | Repository-level audit completed; local ignored-artifact availability not established by this audit |

This document is a repository-evidence audit. It is not a fresh execution of the experiments or a claim that every generated local artifact was available for inspection.

## 1. Executive summary

Phase 8 contains three distinguishable research/engineering strands:

1. **Supervised-learning foundations and controlled numerical experiments (M68–M81).** A NumPy MLP is built and evaluated on a small generated numerical function-approximation task. Committed reports support a single-seed learning-rate comparison and a five-seed learning-rate robustness comparison.
2. **Imitation learning from demonstrations (M82–M83).** An 11–16–4 agent-policy network learns from RuleBasedPolicy demonstrations, then a fixed Xavier-named checkpoint is evaluated in simulation. This strand has dedicated evidence records:
   - [M82 evidence record](experiments/ARENA-P8-M82.md)
   - [M83 evidence record](experiments/ARENA-P8-M83.md)
3. **Tabular reinforcement-learning foundations and simulation training (M84–M86).** A discretised state representation, reward/experience model, Q-table, Q-learning update, epsilon-greedy exploration and fixed-step simulation training integration are committed. The M86 runner specifies a five-seed, 500-training-episode study, but generated M86 reports and charts are not present in the inspected tracked repository tree.

These strands should not be collapsed into one generic “neural learning” publication. The supervised numerical MLP, imitation-trained agent policy and tabular Q-learning agent use different representations, objectives and evaluation procedures.

## 2. Milestone inventory

| Milestone | Committed scope (from commit history) | Evidence observed in repository | Audit classification |
|---|---|---|---|
| M68 | Implement mean squared error loss | Source/tests in repository | Implemented/tested foundation; not a standalone empirical study |
| M69 | Calculate MSE gradients | Source/tests in repository | Implemented/tested foundation |
| M70 | Output-layer backpropagation | Source/tests in repository | Implemented/tested foundation |
| M71 | Hidden-layer backpropagation | Source/tests in repository | Implemented/tested foundation |
| M72 | Gradient descent | Source/tests in repository | Implemented/tested foundation |
| M73 | Connect neural-network training step | Source/tests in repository | Implemented/tested foundation |
| M74 | Complete training loop | Source/tests in repository | Implemented/tested foundation |
| M75 | Neural-network evaluation | Source/tests in repository | Implemented/tested foundation |
| M76 | Reproducible supervised dataset | Source/tests in repository | Implemented/tested foundation |
| M77 | Controlled supervised-learning experiment | Source/tests in repository | Implemented/tested experiment |
| M78 | Track training/evaluation loss across epochs | Source/tests in repository | Implemented/tested measurement capability |
| M79 | Visualize supervised-learning curves | Tracked `results/supervised_learning_curves.png`; README records configuration and interpretation | Experiment report/figure evidence; source and tests committed |
| M80 | Compare learning rates in controlled experiments | Tracked Markdown report and PNG; four learning rates, one seed | Experimentally reported; single-seed result |
| M81 | Investigate learning-rate robustness across seeds | Tracked Markdown report and PNG; five seeds × four learning rates | Experimentally reported; limited multi-seed study |
| M82 | Investigate imitation learning | Source, scripts and tests; local reports/checkpoints described in dedicated record | Implemented/tested/experimentally evaluated; provenance-qualified |
| M83 | Evaluate imitation policy in simulation | Source, tests and local result artifacts described in dedicated record; individual/aggregate consistency checked | Experimentally evaluated; evidence-reconciled; unpublished |
| M84 | Define reinforcement-learning transition model | `reinforcement_learning.py` and tests committed | Implemented/tested foundation |
| M85 | Implement tabular Q-learning and epsilon-greedy exploration | Q-table/learner/scheduler implementation and tests committed | Implemented/tested foundation |
| M86 | Integrate tabular Q-learning with fixed-step simulation episodes | Experiment module, runner, analysis script and tests committed | Experiment pipeline implemented; measured outputs not present in inspected tracked tree |

“Source/tests in repository” means files are present in the inspected main-branch tree; it does not mean this audit reran the tests. The commit titles establish the committed milestone descriptions, not independent scientific validation.

## 3. Supervised-learning foundations: M68–M81

### 3.1 What was built

The Phase 8A path implements the core supervised-learning mechanics in NumPy:

- Mean squared error and its gradients.
- Output- and hidden-layer backpropagation.
- Gradient-descent parameter updates.
- Training steps, epoch loops and evaluation.
- Reproducible synthetic dataset generation.
- Training/evaluation loss tracking and learning-curve visualisation.
- Controlled learning-rate comparisons and multi-seed analysis.

The experimental network is **2–16–1** with 65 trainable parameters. It learns a deterministic generated target relationship from two numerical inputs. It is not the 11–16–4 agent-policy network and is not used to control live simulation agents.

### 3.2 M79 — learning curves

The README records the default experiment configuration:

- 100 training examples and 25 evaluation examples.
- 100 epochs.
- Learning rate 0.1.
- Seed 42.
- Generated target relationship based on nested `tanh`.

The learning-curve image is tracked at `results/supervised_learning_curves.png`. The experiment and visualisation source modules and their tests are also present.

**Interpretation boundary:** this demonstrates that the implemented NumPy training stack can reduce loss on its generated numerical task. It does not demonstrate agent intelligence, simulation-policy performance or generalisation to an external dataset.

### 3.3 M80 — controlled learning-rate comparison

The committed report records one controlled seeded configuration: seed 42, 100 training examples, 25 evaluation examples, 100 epochs and learning rates 0.01, 0.05, 0.1 and 0.2.

| Learning rate | Final training MSE | Final evaluation MSE |
|---:|---:|---:|
| 0.01 | 0.000040 | 0.000080 |
| 0.05 | 0.000026 | 0.000036 |
| 0.1 | 0.000031 | 0.000037 |
| 0.2 | 0.000234 | 0.000291 |

The lowest final evaluation loss in this run was 0.000036 at learning rate 0.05.

**Interpretation boundary:** this is a controlled single-seed comparison. It does not establish a universally optimal learning rate.

Tracked artifacts:
- `results/learning_rate_comparison.md`
- `results/learning_rate_comparison.png`

### 3.4 M81 — multi-seed learning-rate robustness

The committed report records five seeds (42, 123, 7, 99, 2026) and four learning rates, for 20 runs total. It reports means and sample standard deviations across seed-level final losses.

| Learning rate | Mean evaluation MSE | Evaluation MSE sample SD |
|---:|---:|---:|
| 0.01 | 0.000223 | 0.000228 |
| 0.05 | 0.000090 | 0.000085 |
| 0.1 | 0.000079 | 0.000071 |
| 0.2 | 0.000128 | 0.000122 |

Learning rate 0.1 has the lowest reported mean evaluation loss in this five-seed study. The result differs from M80's best single-seed setting, which is a useful illustration of why a single run should not be treated as a robust ranking.

**Interpretation boundary:** five selected seeds provide a small robustness check, not a universal ranking or a broad generalisation claim.

Tracked artifacts:
- `results/learning_rate_robustness.md`
- `results/learning_rate_robustness.png`

### 3.5 Publication assessment

M79–M81 can support a compact methods/educational research note on implementing and experimentally examining a NumPy MLP on a controlled synthetic function-approximation task. M68–M78 are primarily the implementation and validation foundation for that note.

The current evidence is narrow: one synthetic target family, small datasets, one architecture, and a limited learning-rate/seed comparison. It should not be framed as a broad machine-learning benchmark or a result about ARENA agents learning to survive.

## 4. Imitation-learning investigation: M82–M83

This research strand is already documented separately:

- [M82 — Learning from Demonstrations](experiments/ARENA-P8-M82.md)
- [M83 — Imitation Policy Simulation Evaluation](experiments/ARENA-P8-M83.md)

M82's 11–16–4 network learns teacher decisions from simulation demonstrations. Its reports measure teacher-label agreement and action-level recall, with important distinctions between raw classifier outputs and action-masked policy decisions.

M83 evaluates the Xavier-named checkpoint in short simulation episodes against the RuleBasedPolicy teacher. Its results and limitations are documented in the M83 record.

**Publication assessment:** M82 and M83 form the strongest currently documented candidate for a combined imitation-learning investigation. The evidence records explicitly qualify checkpoint provenance, limited seed/scenario coverage, and the distinction between teacher agreement and simulation behaviour.

## 5. Tabular reinforcement learning: M84–M86

### 5.1 M84 — transition model

The committed `src/arena/intelligence/reinforcement_learning.py` introduces:

- Discrete energy levels: low, medium, high.
- Resource proximity categories: absent, nearby, far.
- Boolean nearby-agent and boundary-danger state features.
- A `StateEncoder` mapping continuous perception into an `RLState`.
- A `RewardCalculator` combining resource gain, survival-time gain and a death penalty.
- An `Experience` transition record with current state, action, reward, next state and terminal flag.

This is a hand-designed, discretised representation of the environment. It is not a learned state representation.

### 5.2 M85 — Q-learning and exploration

The next committed change adds:

- A tabular `QTable` keyed by discrete states and actions.
- Q-value storage and validation.
- A `QLearning` update using reward and discounted future value.
- Epsilon-greedy action selection.
- An `EpsilonScheduler` for exploration decay.

The tests exercise state encoding, reward calculations, experience validation, Q-table behaviour, update calculations and exploration mechanics. The presence of these tests in the repository is not a fresh test execution by this audit.

### 5.3 M86 — simulation integration and experiment design

The committed M86 runner specifies:

| Setting | Value |
|---|---:|
| Seeds | 42, 123, 7, 99, 2026 |
| Episodes per seed | 100 |
| Total training episodes | 500 |
| Learning agents per episode | 1 |
| Other agents in the environment | 0 (one agent per episode configuration) |
| Resources per episode | 3 |
| Steps per episode | 600 |
| Fixed timestep | 1/60 second |
| Initial epsilon | 1.0 |
| Minimum epsilon | 0.05 |
| Epsilon decay | 0.99 |
| Learning rate | 0.1 (recorded by analysis report) |
| Discount factor | 0.99 (recorded by analysis report) |

The runner creates a fresh learner per seed and trains through simulation episodes. The episode integration observes the agent, encodes state, selects an action, executes it, advances exactly one fixed simulation update, calculates reward from the outcome, records the transition and updates the Q-table.

The analysis script is designed to compare early, middle and late training windows and ten-episode blocks across seed-level averages. It explicitly notes that these are **training episodes**, exploration remains active, and no separate evaluation with learning/exploration disabled is included. It also notes that Q-table snapshots were not recorded, so Q-value changes are not directly analysed.

### 5.4 M86 evidence availability

The inspected recursive Git tree contains the M86 runner, analysis script, experiment module and tests. It does **not** contain the generated `results/q_learning_training/` JSON reports or charts referenced by those scripts.

Therefore, based on repository evidence available to this audit:

- The M86 experiment pipeline is implemented and committed.
- The runner defines a five-seed, 500-training-episode procedure.
- The analysis procedure is implemented.
- The actual measured training results are **not verified by the tracked files inspected here**.
- No claim about reward improvement, learning convergence, survival improvement or successful policy learning should be published until the generated outputs are located, inspected and reconciled.
- Even after outputs are recovered, training metrics with active exploration are not a substitute for a held-out evaluation of the learned greedy policy.

### 5.5 Publication assessment

M84–M86 currently support a technical implementation note or methods record about introducing tabular Q-learning into the ARENA simulation. They do not yet support a results-led empirical publication from the tracked repository evidence alone.

Before a results claim, the Observatory needs the actual per-seed JSON outputs, aggregate report, analysis report and generated figures, plus a provenance check tying those artifacts to the committed runner/configuration. A future evaluation should assess the learned policy with exploration disabled on separate episodes and scenarios.

## 6. Repository evidence and provenance notes

The audit inspected the Phase 8 commit history through head `57d62f3468de01b2077986f042fef8b4356a9282`, the recursive main-branch tree, the README, the two tracked learning-rate Markdown reports, selected experiment modules, scripts and tests.

Relevant commit anchors:

| Scope | Commit |
|---|---|
| M68–M74 training foundations | Phase 8 milestone commits in repository history |
| M75–M81 supervised experiment progression | M75–M81 milestone commits |
| M81 learning-rate robustness | `11fd53283a261aa458befbe397abf7fa716e43be` |
| M82 imitation learning | `99a12ce45235e896a4c473ff8ca162e202beeba2` |
| M83 simulation evaluation | `a93931f98788a1878d6b20767efb81653e41f52d` |
| M84 RL transition model | `60451bf4fbc3bfb633622679b0e01dc62ee35a54` |
| M85 tabular Q-learning | `52a99e3cd29f7987d2aa942a584810d4aff18bdc` |
| M86 simulation integration | `57d62f3468de01b2077986f042fef8b4356a9282` |

This audit did not clone the private repository, inspect ignored local result directories, rerun experiments, or rerun the full test suite. Absence from the tracked tree is not proof that an artifact does not exist locally; it means the artifact was not available in the repository snapshot inspected here.

## 7. Recommended next evidence work

1. Preserve M82 and M83 as their existing dedicated records.
2. Add a compact M79–M81 record for the synthetic supervised-learning experiments, keeping M68–M78 as the implementation/method foundation.
3. Locate and reconcile M86 generated outputs before creating any results-led record. If unavailable, retain an implementation/design record only.
4. Decide whether M84–M86 should be one RL investigation record or separate technical records after examining the M86 outputs and intended research question.
5. Do not start UI implementation until evidence records, provenance and publication groupings are sufficiently complete.
