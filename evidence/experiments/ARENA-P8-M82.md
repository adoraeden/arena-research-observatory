# ARENA-P8-M82 — Learning from Demonstrations

## Record metadata

| Field | Value |
|---|---|
| Record ID | ARENA-P8-M82 |
| Project | ARENA — Adaptive Intelligence Research Laboratory |
| Phase / milestone | Phase 8 — Neural Networks & Learning Systems / M82 |
| Research grouping | Imitation Learning Investigation |
| Status | Implemented; tested; experimentally evaluated; provenance-qualified; unpublished |
| Source commit | 99a12ce45235e896a4c473ff8ca162e202beeba2 |
| Dataset seed | 42 |
| Network seed (recorded training runs) | 123 |
| Shuffle seed (recorded training runs) | 456 |
| Dataset | 50,400 training examples; 25,200 evaluation examples |
| Network architecture | 11–16–4 (260 parameters) |

This is an evidence record for a set of related supervised imitation-learning experiments. It is not a publication, an independent reproduction, or evidence that the learned policy is generally superior to its teacher.

## 1. Research question and scope

Can a neural network learn to reproduce decisions made by ARENA's RuleBasedPolicy from recorded demonstrations, and how do network initialisation and class weighting affect agreement with the teacher?

M82 establishes a supervised-learning path from simulation observations to neural-network action predictions. It investigates dataset generation, a baseline training run, Xavier initialisation, and class-imbalance weighting.

The primary target is **teacher-label agreement**. These training/evaluation metrics do not, by themselves, establish that a model is a better decision-maker or performs better in the simulation. M83 is the subsequent behavioural evaluation.

## 2. Demonstration dataset

### Generation procedure

The committed dataset-generation runner is `scripts/run_imitation_dataset_generation.py`. The dataset is generated using the actual ARENA simulation and a `DemonstrationRecorder` that wraps `RuleBasedPolicy`. The recorder stores the observation feature vector and the teacher's selected decision, then returns that decision unchanged.

| Setting | Value |
|---|---:|
| Dataset seed | 42 |
| Training random episodes | 10 |
| Evaluation random episodes | 3 |
| Agents per episode | 5 |
| Resources per episode | 3 |
| Episode duration | 10 seconds |
| Fixed simulation step | 1/60 second |
| Idle training/evaluation episodes | 10 / 3 |
| Controlled training/evaluation variations | 2 / 2 |
| Controlled scenario templates | 8 |

The resulting dataset has 50,400 training rows and 25,200 evaluation rows. Each observation has 11 features and each target has four action outputs.

### Feature representation

The 11 input features are:

1. Energy ratio
2. Resource distance
3. Resource direction X
4. Resource direction Y
5. Agent distance
6. Agent direction X
7. Agent direction Y
8. Left boundary distance
9. Right boundary distance
10. Top boundary distance
11. Bottom boundary distance

Action order:

1. `SEEK_RESOURCE`
2. `AVOID_AGENT`
3. `AVOID_BOUNDARY`
4. `IDLE`

Targets use bipolar encoding: the selected teacher action is +1 and the other action outputs are -1.

### Class distribution

| Action | Training count | Training share | Evaluation count | Evaluation share |
|---|---:|---:|---:|---:|
| SEEK_RESOURCE | 27,282 | 54.131% | 13,549 | 53.766% |
| AVOID_AGENT | 11,094 | 22.012% | 4,983 | 19.774% |
| AVOID_BOUNDARY | 2,530 | 5.020% | 1,364 | 5.413% |
| IDLE | 9,494 | 18.837% | 5,304 | 21.048% |
| **Total** | **50,400** | **100%** | **25,200** | **100%** |

The dataset is imbalanced, particularly for `AVOID_BOUNDARY`. This motivated later weighting experiments.

### Split and dataset limitations

Training and evaluation data are generated separately with separate seeds, fresh simulation objects, and separate recorders. This is not a row-level random split.

However, controlled scenario templates overlap between training and evaluation. The evaluation set therefore contains new seeded variations of known scenario templates, not entirely unseen scenario families. It cannot establish generalisation to novel scenario types.

The feature vector includes `energy_ratio`, but the RuleBasedPolicy teacher does not use that feature in its decision mapping. This is a property of the demonstration dataset and should not be interpreted as evidence that energy is a useful predictor of teacher decisions.

Dataset tests cover recording behaviour, feature/target shapes and pairing, separate recorders, fresh objects, reproducibility, and scenario counts. These tests validate dataset-generation mechanics; they do not establish scientific generalisation.

## 3. Model and training procedure

The recorded training runners use a feed-forward neural network with 11 inputs, 16 hidden units, and four outputs (260 parameters). Training uses mean squared error and supervised targets from the demonstration dataset.

Shared configuration for the reported baseline, Xavier, ordinary class-weighted, and IDLE-weighted experiments:

| Parameter | Value |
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

The training data are shuffled with the recorded shuffle seed, keeping inputs and targets aligned. The network is initialised with the recorded network seed.

### Action masking and metric interpretation

Policy accuracy is reported in both raw classifier and action-masked forms in the weighting experiments. These must not be conflated.

The `NeuralNetworkPolicy` masks unavailable actions before choosing an action. In particular, `IDLE` can be the only available action in some observations. Consequently, a 100% masked `IDLE` recall does not necessarily mean the network independently learned to predict IDLE: availability rules can force that action.

Raw accuracy/recall describes the model's unmasked classification outputs. Masked accuracy/recall describes the deployed policy decision after action availability constraints. Both are useful, but they answer different questions.

## 4. Training experiments and measured results

### 4.1 Baseline training

Runner: `scripts/run_imitation_training.py`.

| Metric | Result |
|---|---:|
| Initial evaluation MSE | 2.22706117 |
| Final training MSE | 0.49474359 |
| Final evaluation MSE | 0.58133789 |
| Initial masked evaluation accuracy | 0.552579 |
| Final masked training accuracy | 0.817460 |
| Final masked evaluation accuracy | 0.816071 |
| Majority-class evaluation baseline | 0.537659 |

Final masked evaluation recall:

| Action | Recall |
|---|---:|
| SEEK_RESOURCE | 1.000000 |
| AVOID_AGENT | 0.316677 |
| AVOID_BOUNDARY | 0.098241 |
| IDLE | 1.000000 |

The model's masked evaluation accuracy exceeds the majority-class baseline. However, the low recall for `AVOID_AGENT` and especially `AVOID_BOUNDARY` shows that aggregate accuracy alone hides substantial class-level weaknesses.

### 4.2 Xavier-initialised training

Runner: `scripts/run_xavier_imitation_training.py`.

The network implementation in `src/arena/intelligence/network.py` uses Xavier uniform bounds for both weight matrices, zero-initialised biases, and `numpy.random.default_rng(seed)`. Xavier initialisation is therefore supported by the inspected implementation, not inferred solely from the artifact filename.

| Metric | Result |
|---|---:|
| Initial evaluation MSE | 1.28656248 |
| Final training MSE | 0.29425272 |
| Final evaluation MSE | 0.30203939 |
| Initial evaluation accuracy | 0.592183 |
| Final training accuracy | 0.819802 |
| Final evaluation accuracy | 0.822262 |
| Majority-class evaluation baseline | 0.537659 |

Final evaluation recall:

| Action | Recall |
|---|---:|
| SEEK_RESOURCE | 0.991955 |
| AVOID_AGENT | 0.332932 |
| AVOID_BOUNDARY | 0.233138 |
| IDLE | 1.000000 |

The Xavier run reports lower final training and evaluation MSE than the baseline run, and a higher final evaluation accuracy. Its evaluation recall for `AVOID_BOUNDARY` also exceeds the baseline value, though it remains substantially below the recall for the more common actions.

These are reported results from the inspected local training report. The comparison is not a multi-seed initialisation study: the evidence described here uses one recorded network seed and one dataset seed.

### 4.3 Ordinary class-weighted training

The class-weighted experiment uses inverse-frequency class weights, normalised to an average sample weight of 1:

| Action | Weight |
|---|---:|
| SEEK_RESOURCE | 0.46184297 |
| AVOID_AGENT | 1.13574905 |
| AVOID_BOUNDARY | 4.98023715 |
| IDLE | 1.32715399 |

| Metric | Baseline | Ordinary class-weighted |
|---|---:|---:|
| Initial evaluation MSE | 2.22706117 | 2.22706117 |
| Final training MSE | 0.49474359 | 0.56438903 |
| Final evaluation MSE | 0.58133789 | 0.60131675 |
| Raw evaluation accuracy | 0.563730 | 0.541984 |
| Masked evaluation accuracy | 0.816071 | 0.898849 |

Raw evaluation recall:

| Action | Baseline | Ordinary class-weighted |
|---|---:|---:|
| SEEK_RESOURCE | 0.923758 | 0.738431 |
| AVOID_AGENT | 0.312262 | 0.600442 |
| AVOID_BOUNDARY | 0.098240 | 0.484604 |
| IDLE | 0.000000 | 0.000000 |

Masked evaluation recall:

| Action | Baseline | Ordinary class-weighted |
|---|---:|---:|
| SEEK_RESOURCE | 1.000000 | 1.000000 |
| AVOID_AGENT | 0.316677 | 0.629540 |
| AVOID_BOUNDARY | 0.098241 | 0.484604 |
| IDLE | 1.000000 | 1.000000 |

Weighting improved minority-action recall and masked policy accuracy in this run, while reducing raw accuracy and increasing final MSE. It therefore changes the error trade-off rather than improving every metric. The report and runner provenance for this ordinary class-weighted output is incomplete: the local report was inspected, but the exact historical generating script/version was not established from Git history. Do not present the report as independently tied to a verified committed runner.

### 4.4 IDLE-weighted training

The committed class-weighted runner includes an additional multiplier of 3.0 for the IDLE class before normalisation. The resulting weights are:

| Action | Weight |
|---|---:|
| SEEK_RESOURCE | 0.3078953 |
| AVOID_AGENT | 0.7571660 |
| AVOID_BOUNDARY | 3.3201581 |
| IDLE | 2.6543080 |

| Metric | Ordinary class-weighted | IDLE-weighted |
|---|---:|---:|
| Final training MSE | 0.56438903 | 0.56909481 |
| Final evaluation MSE | 0.60131675 | 0.57178368 |
| Raw evaluation accuracy | 0.541984 | 0.526825 |
| Masked evaluation accuracy | 0.898849 | 0.928690 |

Raw evaluation recall:

| Action | Ordinary class-weighted | IDLE-weighted |
|---|---:|---:|
| SEEK_RESOURCE | 0.738431 | 0.663518 |
| AVOID_AGENT | 0.600442 | 0.776641 |
| AVOID_BOUNDARY | 0.484604 | 0.304985 |
| IDLE | 0.000000 | 0.000000 |

Masked evaluation recall:

| Action | Ordinary class-weighted | IDLE-weighted |
|---|---:|---:|
| SEEK_RESOURCE | 1.000000 | 1.000000 |
| AVOID_AGENT | 0.629540 | 0.824604 |
| AVOID_BOUNDARY | 0.484604 | 0.323314 |
| IDLE | 1.000000 | 1.000000 |

Increasing the relative weight assigned to IDLE coincided with a higher masked `AVOID_AGENT` recall and masked accuracy, but a lower masked `AVOID_BOUNDARY` recall. This is a trade-off, not an across-the-board improvement. The masked IDLE recall remains constrained by action availability and should not be interpreted as independent learned IDLE recognition.

The IDLE-weighted report's experiment label is `class_weighted_imitation_learning`, which does not distinguish this variant. Preserve that original report label as an artifact property; this record uses “IDLE-weighted” to describe the committed runner's additional IDLE multiplier and the corresponding reported result.

## 5. Cross-experiment interpretation

The experiments show that training choices affect which teacher actions the model reproduces:

- The baseline achieves reasonable overall masked accuracy but has weak recall for less frequent avoidance actions.
- Xavier initialisation is associated with lower reported MSE and modestly higher evaluation accuracy than the baseline in the recorded run.
- Ordinary class weighting increases minority-action recall, especially for `AVOID_BOUNDARY`, while lowering raw accuracy.
- The additional IDLE weighting shifts the balance again: `AVOID_AGENT` recall rises, while `AVOID_BOUNDARY` recall falls.

These results illustrate why class-level metrics matter in imbalanced imitation datasets. A single accuracy number would conceal the different behavioural categories being traded against one another.

The evidence does **not** establish that one configuration is generally best. The runs use one dataset seed and one network seed, and the evaluation examples share controlled scenario templates with training. No confidence intervals, statistical significance tests, or multi-seed robustness analysis are reported here.

## 6. Relationship to M83

M82 provides the demonstration-learning and training stage for the broader Imitation Learning Investigation. M83 evaluates the Xavier-named checkpoint in simulation against the RuleBasedPolicy teacher.

M83's simulation evaluation must not be conflated with M82's teacher-label metrics:

- M82 asks how closely the network reproduces demonstration labels on a generated dataset.
- M83 asks how the resulting policy behaves in simulation, using resource collection, energy, survival, and fitness.

M83 evaluates the Xavier-named checkpoint only. It does not evaluate the baseline, ordinary class-weighted, or IDLE-weighted variants in simulation. The M83 evidence record documents the checkpoint/report hash and the remaining uncertainty about exact historical checkpoint-to-run identity.

## 7. Source, tests, and validation

### Source commit and relevant files

M82 source commit:

`99a12ce45235e896a4c473ff8ca162e202beeba2` — `Phase 8 - Milestone 82: Investigate Imitation Learning`.

Relevant files include:

- `scripts/run_imitation_dataset_generation.py`
- `scripts/run_imitation_training.py`
- `scripts/run_xavier_imitation_training.py`
- `scripts/run_class_weighted_imitation_training.py`
- `src/arena/intelligence/network.py`
- `src/arena/intelligence/training.py`
- Dataset-generation and training tests under `tests/`

### Validation scope

The M82 work includes automated tests for demonstration recording, dataset structure and reproducibility, training behaviour, sample-weight validation, and related mechanics. The test suite validates implementation behaviour; it does not independently validate the scientific interpretation or establish generalisation.

The M83 follow-on audit separately recorded 10 targeted M83 evaluation/analysis tests passing across separate invocations and Ruff checks passing for four named files. Those M83 checks are not a substitute for a full M82 test-suite execution record.

No claim is made here that the entire repository test suite was rerun as part of this Observatory record.

## 8. Evidence provenance register

| Evidence item | Location / identity | Provenance status |
|---|---|---|
| M82 source | Commit `99a12ce45235e896a4c473ff8ca162e202beeba2` | Committed source inspected |
| Dataset-generation runner and implementation | M82 source tree | Committed source inspected |
| Dataset metadata and NPZ | `results/imitation_dataset/` | Local artifacts inspected; ignored by Git |
| Baseline training runner | `scripts/run_imitation_training.py` | Committed source inspected |
| Baseline checkpoint/report | `imitation_policy_seed_42.npz`; `imitation_training_seed_42.json` | Local experiment outputs described in inspected evidence |
| Xavier training runner | `scripts/run_xavier_imitation_training.py` | Committed source inspected |
| Xavier checkpoint/report | `imitation_policy_xavier_seed_42.npz`; `xavier_imitation_training_seed_42.json` | Local artifacts inspected; ignored by Git |
| Ordinary class-weighted report | `class_weighted_imitation_seed_42.json` | Local artifact inspected; exact historical generating script/version not established |
| IDLE-weighted runner | `scripts/run_class_weighted_imitation_training.py` | Committed source inspected; includes IDLE multiplier |
| IDLE-weighted checkpoint/report | `imitation_policy_class_weighted_seed_42.npz`; `class_weighted_imitation_seed_42.json` | Local report inspected; report label is generic and exact output-to-run identity is qualified |
| Training and dataset tests | M82 test files | Test coverage inspected; do not prove scientific claims |
| M83 simulation evaluation | [ARENA-P8-M83](ARENA-P8-M83.md) | Separate downstream evidence record |

The result/checkpoint directories are ignored by Git. The M82 commit proves the existence of committed source code, not by itself that every local report/checkpoint was generated by that exact source revision. The ordinary class-weighted report's generating script/version was not established. The IDLE-weighted runner is committed, but the report's generic experiment label is ambiguous. Preserve these limitations rather than filling provenance gaps by inference.

## 9. Findings, limitations, and unresolved questions

### Findings supported by the inspected reports

1. The generated dataset contains 50,400 training and 25,200 evaluation examples across four imbalanced teacher-action classes.
2. The baseline and Xavier runs report decreasing training/evaluation MSE and evaluation accuracy above the majority-class baseline.
3. Class weighting changes per-action recall and the balance between aggregate accuracy and minority-action performance.
4. The IDLE-weighted variant further changes the recall trade-off, increasing `AVOID_AGENT` recall while reducing `AVOID_BOUNDARY` recall relative to ordinary class weighting.
5. M83 subsequently evaluates the Xavier-named checkpoint in simulation, but does not compare all M82 training variants behaviourally.

### Limitations

1. The evaluation split includes variations of controlled templates also represented in training; unseen scenario families were not held out.
2. Only one dataset seed and one network seed are described for these comparisons.
3. The class distribution is imbalanced, so aggregate accuracy can obscure poor minority-class recall.
4. Masked policy metrics are affected by action-availability rules; in particular, masked IDLE recall is not direct evidence of independent network prediction.
5. The ordinary class-weighted report's exact generating source revision is not established.
6. The IDLE-weighted report uses a generic experiment label, reducing artifact-level clarity.
7. Local reports and checkpoints are ignored by Git; their historical identity is not fully proven by repository history.
8. Teacher-label agreement does not establish policy quality, simulation performance, robustness, or generalisation.
9. M83 evaluates only the Xavier-named checkpoint, so the other weighting variants lack a comparable in-simulation evaluation.

### Follow-up research questions

- Do the observed class-recall trade-offs persist across multiple dataset and network seeds?
- How do the training variants compare when evaluated in identical paired simulation scenarios?
- Does holding out entire scenario families change measured teacher agreement?
- Would additional or redesigned observation features improve minority-action recognition?
- How much of masked policy performance comes from the network versus action-availability constraints?

## 10. Publication relationship

M82 and M83 belong to the broader **Imitation Learning Investigation**.

Proposed combined publication:

**Imitation Learning in ARENA: From Demonstrations to Behaviour**

M82 contributes teacher demonstrations, dataset design, feature representation, supervised training, initialisation and class-imbalance experiments. M83 contributes simulation-level evaluation of the Xavier-named policy and its comparison with the teacher.

Neither record is marked as published. The combined work should retain the distinctions between teacher-label agreement and behavioural evaluation, report provenance qualifications, and avoid claims of generalisation or universal superiority.
