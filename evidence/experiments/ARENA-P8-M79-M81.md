# ARENA-P8-M79-M81 — Supervised Learning Curves and Learning-Rate Studies

## Record metadata

| Field | Value |
|---|---|
| Record ID | ARENA-P8-M79-M81 |
| Project | ARENA — Adaptive Intelligence Research Laboratory |
| Phase / milestones | Phase 8 — Neural Networks & Learning Systems / M79–M81 |
| Research grouping | Supervised Learning Foundations |
| Status | Implemented; tested; experimentally reported; unpublished |
| Primary source commits | M79, M80 and M81 milestone commits in ARENA history |
| Experimental network | 2–16–1 feed-forward MLP |
| Trainable parameters | 65 |

This record groups three connected experiments on a small synthetic numerical task. It does not describe the 11–16–4 agent-policy network or agent behaviour in the simulation.

## 1. Research question

How does the from-scratch NumPy supervised-learning pipeline behave on a controlled numerical function-approximation task, and how sensitive are its measured losses to the learning rate and random seed?

M68–M78 provide the implementation and validation foundation: MSE, gradients, backpropagation, gradient descent, training/evaluation loops, a reproducible dataset and loss tracking. This record focuses on the M79–M81 experiment outputs.

## 2. Experimental task and model

The experimental network is 2–16–1 (two input features, 16 hidden units, one output), with 65 trainable parameters.

The generated dataset uses two numerical inputs and a deterministic nested-`tanh` target relationship:

`target = tanh(tanh(0.8*x1 - 0.4*x2) + 0.2)`

The dataset generator uses separate training and evaluation arrays and supports seeded reproducibility. The task is deliberately controlled and synthetic.

### M79 learning curves

The README records the default configuration:

| Setting | Value |
|---|---:|
| Training examples | 100 |
| Evaluation examples | 25 |
| Epochs | 100 |
| Learning rate | 0.1 |
| Seed | 42 |

The tracked figure is `results/supervised_learning_curves.png`. The experiment records initial loss and training/evaluation loss across epochs.

This demonstrates learning behaviour on the generated target function. It does not establish performance on real-world datasets or ARENA simulation tasks.

## 3. M80 — controlled learning-rate comparison

Four learning rates were compared with the same architecture, dataset sizes, seed and epoch count.

| Setting | Value |
|---|---:|
| Training examples | 100 |
| Evaluation examples | 25 |
| Epochs | 100 |
| Seed | 42 |
| Learning rates | 0.01, 0.05, 0.1, 0.2 |

### Results

| Learning rate | Initial training MSE | Final training MSE | Initial evaluation MSE | Final evaluation MSE |
|---:|---:|---:|---:|---:|
| 0.01 | 0.534271 | 0.000040 | 0.632184 | 0.000080 |
| 0.05 | 0.534271 | 0.000026 | 0.632184 | 0.000036 |
| 0.1 | 0.534271 | 0.000031 | 0.632184 | 0.000037 |
| 0.2 | 0.534271 | 0.000234 | 0.632184 | 0.000291 |

The lowest final evaluation MSE in this single seeded run was 0.000036 at learning rate 0.05.

Tracked artifacts:
- `results/learning_rate_comparison.md`
- `results/learning_rate_comparison.png`

**Interpretation boundary:** this is one controlled configuration. It does not establish a universally optimal learning rate.

## 4. M81 — multi-seed learning-rate robustness

The follow-on experiment compares the same four learning rates across five seeds.

| Setting | Value |
|---|---:|
| Training examples per seed | 100 |
| Evaluation examples per seed | 25 |
| Epochs | 100 |
| Seeds | 42, 123, 7, 99, 2026 |
| Learning rates | 0.01, 0.05, 0.1, 0.2 |
| Total runs | 20 |
| Standard deviation | Sample SD (`ddof=1`) |

### Aggregate results

| Learning rate | Mean training MSE | Training SD | Mean evaluation MSE | Evaluation SD |
|---:|---:|---:|---:|---:|
| 0.01 | 0.000224 | 0.000227 | 0.000223 | 0.000228 |
| 0.05 | 0.000064 | 0.000055 | 0.000090 | 0.000085 |
| 0.1 | 0.000049 | 0.000036 | 0.000079 | 0.000071 |
| 0.2 | 0.000110 | 0.000110 | 0.000128 | 0.000122 |

Learning rate 0.1 had the lowest mean evaluation MSE in the five-seed report. This differs from M80's best single-seed setting (0.05), illustrating why a single run can give a different ranking from a small multi-seed comparison.

Tracked artifacts:
- `results/learning_rate_robustness.md`
- `results/learning_rate_robustness.png`

The report also includes individual final losses for all 20 runs.

**Interpretation boundary:** five selected seeds are a modest robustness check. They do not establish a universal learning-rate ranking or broad generalisation.

## 5. Findings and limitations

The tracked reports support these limited observations:

1. The NumPy MLP reduces training and evaluation loss on the generated synthetic target task.
2. Learning rate affects the final losses under otherwise controlled settings.
3. The best observed rate differs between the single-seed M80 comparison and the five-seed M81 aggregate.
4. Variation across seeds is visible in the M81 sample standard deviations.

Limitations:

- The task uses one synthetic target function.
- The network architecture is fixed at 2–16–1.
- The datasets are small (100 training and 25 evaluation examples per run).
- M80 uses one seed.
- M81 uses five selected seeds; this is not a large-scale robustness study.
- These results concern loss on a generated numerical task, not agent-policy performance, simulation survival, or general AI capability.
- The report and figure are tracked, but this Observatory audit did not rerun the experiment.

## 6. Source, validation and provenance

Relevant source modules include:

- `src/arena/experiments/supervised_dataset.py`
- `src/arena/experiments/supervised_experiment.py`
- `src/arena/experiments/learning_rate_comparison.py`
- `src/arena/experiments/learning_rate_robustness.py`
- `src/arena/visualization/learning_curves.py`
- `src/arena/visualization/learning_rate_comparison.py`
- `src/arena/visualization/learning_rate_robustness.py`

Relevant runners, reports and tests are present in the ARENA main-branch tree. The Phase 8 audit records the M80 and M81 milestone commit anchors and inspected report values.

The repository contains automated tests for dataset reproducibility, target generation, experiment loss tracking, reproducibility, learning-rate comparison and robustness analysis. The relevant test modules include `tests/test_supervised_dataset.py`, `tests/test_supervised_experiment.py`, `tests/test_learning_curves.py`, `tests/test_learning_rate_comparison.py` and `tests/test_learning_rate_robustness.py`. Their presence was inspected; this record does not claim a fresh test execution. The [source/test map](../arena-source-map.md) and [milestone commit map](../arena-milestone-commit-map.md) provide the corresponding subsystem and historical patch-level traceability.

The tracked Markdown reports and figures provide repository-visible experiment evidence. This record does not claim that all raw per-run arrays or machine-readable result files are committed.

## 7. Research relationship and publication assessment

This is a possible compact methods/results note about controlled supervised-learning experiments with a NumPy MLP. It should remain separate from:

- M82–M83: imitation learning and simulation policy evaluation using an 11–16–4 network.
- M84–M86: tabular reinforcement learning.

The working publication candidate is **“Learning Dynamics in a NumPy MLP: Controlled Supervised Experiments.”** The current evidence is narrow and educational/methodological; broader claims would require additional tasks, architectures and stronger evaluation.
