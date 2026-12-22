# ARENA Research Inventory — R0.1

**Source repository:** [adoraeden/ARENA](https://github.com/adoraeden/ARENA)  
**Inspected ref:** `main`  
**Inspected HEAD:** `57d62f3468de01b2077986f042fef8b4356a9282`  
**Latest implementation commit:** [Phase 8 — M86](https://github.com/adoraeden/ARENA/commit/57d62f3468de01b2077986f042fef8b4356a9282)  
**Inventory status:** Initial repository-level inventory; not a complete artifact/provenance audit.

## 1. Purpose and evidence boundary

This inventory establishes what is represented in the current ARENA repository and how it maps to the authoritative twelve-phase roadmap. It is a repository inspection, not a claim that every experiment has been rerun, every local output has been recovered, or every implementation has been independently validated.

The roadmap's phase names and order are authoritative. Some early Git commit subjects use phase labels that do not match the later stable roadmap. The inventory therefore uses the roadmap grouping below and retains original commit subjects as historical metadata rather than silently rewriting them.

Evidence categories used here:

- **Tracked source:** files present in the inspected Git tree.
- **Tracked research output:** reports or figures present in the Git tree.
- **Local/ignored output:** generated output reported or inspected in the user's local working directory but absent from the tracked tree.
- **README claim:** a statement in ARENA's README; it is not automatically treated as a fresh test or experiment result.
- **Not inspected:** evidence not established by this inventory.

## 2. Repository snapshot

At the inspected `main` HEAD:

- The recursive Git tree returned **156 entries** and was not marked truncated.
- The tree contains the Python package under `src/arena/`, a `tests/` suite, experiment runners and analysis scripts under `scripts/`, and selected tracked results.
- Core project configuration is in `pyproject.toml`; dependencies include NumPy and Pygame-CE, with pytest/Ruff in the development extra and Matplotlib in the analysis extra.
- `.gitignore` excludes generated contents under `results/*` and `checkpoints/*`, except their `.gitkeep` placeholders. This is important when interpreting why experiment outputs may exist locally without appearing in the Git tree.
- The latest implementation commit in the inspected history is M86. The commit list includes milestone commits through M86, plus separate documentation, test, and maintenance commits.

This inventory did not clone the repository, inspect the user's working tree, or run tests. The remote Git tree and file contents are the basis for tracked-file claims.

## 3. Authoritative phase inventory

| Roadmap phase | Milestone coverage | Focus | Repository-level inventory status |
|---|---:|---|---|
| P1 — Simulation Engine | M01–M20 | Vector foundations, world/simulation engine, fixed-step loop, application/rendering integration and early integrated simulation foundations. | Core simulation, vector, world, loop, runner, application and rendering modules are present, with corresponding tests. Early milestone commit subjects include evolutionary features; see phase-label note below. |
| P2 — Agents & Decision-Making | M21–M30 | Agent perception, decisions, actions, autonomous behaviour and interchangeable policies. | Agent, perception, decision, action and policy modules are present, with tests. |
| P3 — Resource Systems | M31–M40 | World/agent/resource visualisation and resource placement, spawning, collection, regeneration, depletion and recovery. | Resource modules and tests are present. |
| P4 — Analytics Foundation | M41–M43 | Resource/population measurements, snapshots and environmental resource analytics. | Analytics modules and tests are present. |
| P5 — Artificial-Life Lifecycle | M44–M50 | Energy-limited survival, energy accounting, aging/lifespan, death, population updates, reproduction and lifecycle integration. | Agent lifecycle, simulation integration and reproduction-related modules/tests are present. |
| P6 — Evolutionary Foundations | M51–M57 | Fitness, selection, reproduction integration, generation cycles, seeded experiments and selection-strategy comparisons. | Evolution modules and selection-comparison experiment/tests are present. |
| P7 — Neuroevolution | M58–M67 | Feedforward network foundation, genome encoding, mutation, neural policies, inheritance and comparisons of agent approaches. | Network, genome, mutation, policy, reproduction integration, comparison experiment and tests are present. |
| P8 — Neural Networks & Learning Systems | M68–M86 | NumPy supervised learning, imitation learning, simulation evaluation and tabular reinforcement-learning foundations/training. | Supervised, imitation and tabular RL source/runner/analysis modules and tests are present. Multiple research records exist; artifact provenance remains a separate work package. |
| P9 — Multi-Agent Intelligence | Planned | Future multi-agent intelligence research. | No phase implementation is claimed by this inventory. |
| P10 — Swarm Intelligence | Planned | Future swarm intelligence research. | No phase implementation is claimed by this inventory. |
| P11 — Advanced Artificial-Life Environments | Planned | Future environment research. | No phase implementation is claimed by this inventory. |
| P12 — Research & Experimentation Platform | Planned | Future research/experimentation platform work within the ARENA roadmap. | No phase implementation is claimed by this inventory. Distinct from this Observatory repository. |

### Phase-label and milestone-history qualification

The later stable roadmap identifies P3 as Resource Systems (complete through M40) and P4 as Analytics Foundation (complete through M43). Some historical commit subjects around M38–M43 carry an earlier phase number. Similarly, early M14–M20 commit subjects describe lifecycle/evolutionary features even though the stable roadmap groups M01–M20 under P1. This inventory follows the user's authoritative roadmap and does not reinterpret historical commit messages as proof of a different roadmap.

M25 appears twice in the commit history (an earlier implementation commit and a subsequent integration commit). It is one milestone identifier, not two separate milestones.

## 4. Phase 8 research strands

Phase 8 should not be represented as one homogeneous neural-network experiment. The inspected code and existing evidence records identify three distinct strands.

### 4.1 Supervised learning foundations — M68–M81

**Research object:** a small numerical function-approximation network, architecture 2–16–1 (65 parameters).

Tracked implementation includes loss, gradients, backpropagation, gradient descent, training/evaluation, supervised dataset generation, experiment runners, analysis/visualisation and tests.

Tracked experiment outputs include:

- `results/supervised_learning_curves.png`
- `results/learning_rate_comparison.md`
- `results/learning_rate_comparison.png`
- `results/learning_rate_robustness.md`
- `results/learning_rate_robustness.png`

The M80 report records a four-learning-rate comparison for one seed. The M81 report records four learning rates across five seeds. These are controlled synthetic experiments and do not measure agent-policy performance.

### 4.2 Imitation learning — M82–M83

**Research object:** the agent-policy network, architecture 11–16–4 (260 parameters), trained from RuleBasedPolicy demonstrations and evaluated in simulation.

Tracked source includes demonstration dataset generation, training runners, analysis scripts, policy evaluation and tests. The existing Observatory records document the dataset, baseline/class-weighted/Xavier investigations and M83 simulation comparison.

M82/M83 generated checkpoints and result reports are not represented as tracked files in the inspected ARENA Git tree; their local/ignored status and provenance are covered by the separate M82/M83 evidence records. Do not confuse the 11–16–4 agent-policy network with the 2–16–1 numerical experiment network.

### 4.3 Tabular reinforcement learning — M84–M86

**Research object:** a discrete state/action Q-learning agent integrated with fixed-step simulation episodes. This is not a DQN implementation and should not be labelled as one.

Tracked source includes:

- `src/arena/intelligence/reinforcement_learning.py`
- `src/arena/experiments/q_learning_experiment.py`
- `scripts/run_q_learning_experiment.py`
- `scripts/analyze_q_learning_experiment.py`
- `tests/test_reinforcement_learning.py`
- `tests/test_q_learning_experiment.py`

The M86 runner defines 100 training episodes for each of five seeds. The generated per-seed reports, aggregate report, analysis JSON/Markdown and charts were subsequently recovered from the user's local ignored results directory. The existing M84–M86 evidence record documents internal numerical reconciliation across 500 episodes, seven episode fields, three stage windows and ten-episode blocks.

That reconciliation is not an independent rerun. Training used active exploration; a separate frozen greedy-policy evaluation and matched baseline comparison have not been conducted. No reusable Q-table checkpoint/snapshot was identified in the recovered output listing.

## 5. Tracked source and test inventory by domain

The current package structure establishes the following domains:

| Domain | Representative source paths | Related test coverage present in tree |
|---|---|---|
| Core mathematics | `src/arena/core/vector.py` | `tests/test_vector.py` |
| Simulation/world/application | `src/arena/simulation/`, `src/arena/application.py`, `src/arena/__main__.py` | Engine, loop, runner, simulation integration, world, application, main and window tests |
| Agents and policies | `src/arena/agents/` | Agent, action, decision, perception, policy, autonomous behaviour and neural-policy tests |
| Resources | `src/arena/resources/` | Resource, placement, spawner, regeneration and analytics-related tests |
| Analytics | `src/arena/analytics/` | Population statistics, population stability and resource analytics tests |
| Evolution | `src/arena/evolution/` | Fitness, selection, reproduction, generation and lifecycle tests |
| Intelligence | `src/arena/intelligence/` | Network, genome, mutation, loss, backpropagation, optimizer, training and RL tests |
| Experiments | `src/arena/experiments/` | Selection/policy comparisons, supervised datasets/experiments, imitation and Q-learning experiment tests |
| Visualisation | `src/arena/visualization/` | Renderer/window and learning-curve/comparison visualisation tests |

Test files being present is not evidence that this inventory freshly executed them. ARENA's README reports a historical local result of 597 passing tests at an earlier point; that is a README claim, not a current verification performed for R0.1.

## 6. Tracked research outputs and artifact handling

The inspected tracked results include the M79–M81 supervised-learning reports/figures listed above. The tracked tree does not contain the generated M86 Q-learning JSON/Markdown/PNG outputs, nor does it contain the M82/M83 generated checkpoints/reports.

This is consistent with the repository's `.gitignore` rules for generated `results/` and `checkpoints/` contents. Absence from the Git tree must not be reported as proof that an artifact never existed or is absent locally.

The Observatory evidence records currently cover:

- M79–M81 — controlled supervised-learning studies;
- M82 — imitation-learning dataset and training investigations;
- M83 — imitation-policy simulation evaluation;
- M84–M86 — tabular RL implementation and recovered training evidence.

These are selected Phase 8 records, not yet a full milestone-by-milestone research archive for Phases 1–8.

## 7. README and documentation discrepancies

The ARENA README fetched from the inspected main branch contains a Phase 8 section that ends at M83 and labels Phase 8A as current through M83. It also describes reinforcement learning as a planned track. The current Git tree and commit history contain M84–M86 tabular RL source, tests, runners and analysis code.

The README's high-level phase table correctly presents the twelve-phase roadmap, but its detailed latest-milestone and Phase 8 progress statements are stale relative to the inspected repository HEAD.

This discrepancy is recorded for Observatory inventory purposes. No change to the ARENA README is made by this work.

## 8. Inventory gaps and follow-up

The following remain outside the scope of this initial repository-level inventory:

1. Numbered identities and exact milestone provenance for M01–M06, M46 and M49, where original records may still be recoverable.
2. A complete artifact-level register linking each experiment output to its exact run configuration, generating source revision, artifact hashes and validation history. The companion milestone commit map already records verified changed-file lists for M07–M45, M47–M48 and M50–M86; that patch-level mapping is not line-level authorship or artifact provenance.
3. Local artifact inventory and SHA-256 hashes for ignored checkpoints and generated results.
4. Exact source-revision-to-artifact provenance for historical M82/M83 and M86 outputs.
5. Independent reproduction status for each experiment, separated from saved-output consistency checks.
6. A full test-suite execution record tied to a known ARENA commit.
7. Research questions, methods, limitations and publication potential for research strands outside the currently documented Phase 8 studies.
8. Review of the tracked M79–M81 reports/figures and other historical experiment outputs for reproducibility and claim consistency.

## 9. R0.1 completion assessment

**Inventory established; final R0.1 review remains open.** This document establishes the repository snapshot, authoritative phase grouping, major research strands, tracked source/test domains, known tracked outputs and documentation discrepancies. The companion [milestone commit map](arena-milestone-commit-map.md) records verified patch-level changed-file attribution for milestone-labelled commits M07–M45, M47–M48 and M50–M86.

Remaining gaps are explicit: M01–M06 numbered identities, M46/M49 milestone-specific provenance, exact source-revision-to-artifact linkage for historical ignored outputs, and independent reproduction status. The source/test map and experiment records provide subsystem and Phase 8 traceability, but do not claim line-level attribution or fresh test execution. R0.1 should close only after cross-document links, diagram labels and these evidence boundaries have been reviewed together.
