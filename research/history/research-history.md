# ARENA Research History

**Project:** ARENA — Adaptive Intelligence Research Laboratory  
**Research archive:** ARENA Research Observatory  
**Historical source snapshot:** ARENA `main` at `57d62f3468de01b2077986f042fef8b4356a9282`  
**History status:** Repository and milestone history documented within the evidence currently available; some early milestone identities and artifact lineage remain unresolved.

## 1. Why ARENA exists

ARENA is an experimental research environment for artificial life, autonomous agents and adaptive intelligence. It combines a simulated world, agent perception and decision-making, resource and lifecycle systems, evolutionary mechanisms, learning systems, analytics and controlled experiments.

The 2D renderer is an observation interface. It is not the research objective. The research loop is to construct a world, define agent capabilities and constraints, measure behaviour, design experiments, compare approaches and investigate what the measurements can and cannot establish.

The Research Observatory was created because a code repository alone does not preserve the full scientific record. A committed implementation, a passing test, an executed experiment, a recovered output and an independently reproduced result are different forms of evidence. The Observatory exists to make those distinctions inspectable.

## 2. Development chronology by authoritative ARENA roadmap

The phase names and ordering below follow the stable ARENA roadmap and the Observatory's milestone catalogue. Some historical commit subjects use earlier phase labels; those original labels are preserved in the commit map rather than silently rewritten.

| Phase | Milestones | Research and engineering progression | Status |
|---|---:|---|---|
| P1 — Simulation Engine | M01–M20 | Establishes vector/world foundations, world bounds, fixed-step simulation, runner/application integration and visual observation. | Complete |
| P2 — Agents & Decision-Making | M21–M30 | Introduces agents, normalized perception, decisions, actions and interchangeable policy interfaces. | Complete |
| P3 — Resource Systems | M31–M40 | Adds resource placement/spawning, collection, depletion, regeneration and recovery systems. | Complete |
| P4 — Analytics Foundation | M41–M43 | Establishes population/resource snapshots and measurable system statistics. | Complete |
| P5 — Artificial-Life Lifecycle | M44–M50 | Adds energy-limited survival, energy accounting, aging, lifespan, death, population updates, reproduction and lifecycle integration. | Complete |
| P6 — Evolutionary Foundations | M51–M57 | Adds fitness evaluation, ranked and tournament selection, reproduction integration, generation cycles, seeded comparisons and simulation-level strategy evaluation. | Complete |
| P7 — Neuroevolution | M58–M67 | Connects neural-network parameters to genomes, seeded Gaussian mutation and neural policies, enabling evolutionary optimisation of agent-policy parameters. | Complete |
| P8 — Neural Networks & Learning Systems | M68–M86 | Develops NumPy supervised-learning mechanics, synthetic numerical experiments, imitation learning and simulation evaluation, then tabular reinforcement-learning foundations and training integration. | Current inspected implementation boundary: M86 |
| P9 — Multi-Agent Intelligence | — | Planned future investigation of interacting intelligent agents. | Planned |
| P10 — Swarm Intelligence | — | Planned future investigation of collective and distributed behaviour. | Planned |
| P11 — Advanced Artificial-Life Environments | — | Planned expansion of environment complexity and artificial-life research conditions. | Planned |
| P12 — Research & Experimentation Platform | — | Planned ARENA roadmap phase. It is distinct from this separate Research Observatory repository. | Planned |

### Historical identity and phase-label notes

- The phase/milestone catalogue uses the authoritative phase grouping above even where older commit subjects carry earlier phase labels.
- M25 appears twice in the commit history: an implementation commit and a later integration commit. It remains one milestone identifier.
- The milestone-specific identities for M01–M06 were not established in the inspected history.
- M46 and M49 remain milestone-specific provenance gaps.
- These gaps are retained as unknowns. They are not reconstructed from adjacent commits or guessed from the final source tree.

See [ARENA Milestone Catalogue & System Workflows](../../evidence/arena-milestone-catalogue.md) and [Milestone Commit-to-Source/Test Traceability Map](../../evidence/arena-milestone-commit-map.md) for detailed mappings.

## 3. How the system evolved

### From a world to measurable artificial life

The early phases established a world that advances in fixed simulation steps, agents that receive normalized observations and select actions, and resources that can be collected and regenerated. Analytics made system behaviour measurable rather than relying on visual impressions.

Phase 5 added individual lifecycle constraints: energy, age, lifespan, death and reproduction. Phase 6 introduced explicit fitness evaluation and generation-level selection. Phase 7 connected neural policy parameters to the evolutionary process through genome encoding and mutation.

The lifecycle and evolutionary workflows are related but should not be collapsed into one assumed automatic runtime loop. The milestone catalogue distinguishes conceptual workflows from the inspected implementation sequence.

### From evolved policies to trained policies

Phase 7's neuroevolution and Phase 8's gradient-based supervised learning are different optimisation approaches. Neuroevolution mutates and selects policy parameters through an evolutionary process. Supervised learning updates network parameters using a loss gradient. Imitation learning uses teacher actions as training labels, then separately evaluates a fixed checkpoint in simulation.

## 4. Phase 8: three distinct research strands

Phase 8 must not be represented as one homogeneous “neural network experiment.” It contains three different research objects, objectives and evaluation procedures.

### 4.1 M68–M81 — supervised numerical learning

The first strand implements the NumPy training mechanics and uses a small synthetic function-approximation task with a 2–16–1 MLP (65 trainable parameters).

- M68–M78: MSE, loss gradients, output/hidden backpropagation, gradient descent, training/evaluation loops, generated data and loss tracking.
- M79: supervised learning curves.
- M80: controlled comparison of learning rates 0.01, 0.05, 0.1 and 0.2 under one seeded configuration.
- M81: five-seed comparison of the same four learning rates.

M80's single-seed run had its lowest final evaluation MSE at learning rate 0.05 (0.000036). M81's five-seed summary had its lowest mean evaluation MSE at learning rate 0.1 (0.000079). The difference is a useful reminder that a single-seed winner is not automatically a robust ranking. The sample is small and the task is narrow; these experiments do not measure agent-policy performance.

Primary record: [M79–M81 supervised-learning evidence](../../evidence/experiments/ARENA-P8-M79-M81.md).

### 4.2 M82–M83 — imitation learning from demonstrations

The second strand uses the agent-policy MLP, architecture 11–16–4 (260 trainable parameters), which maps ARENA's 11 normalized perception features to four action scores.

M82 collected demonstrations from the existing RuleBasedPolicy teacher and trained the neural policy offline. The study examined class imbalance, class weighting and Xavier uniform initialization. The training set contained 50,400 examples and the evaluation set 25,200 examples. The Xavier run recorded 78.31% raw accuracy and 100% raw IDLE recall on the stated held-out split. Raw predictions are distinguished from post-network action masking.

M83 evaluated a fixed Xavier-named checkpoint in simulation against the rule-based teacher. The comparison used five seed groups, ten episodes per seed per policy, five initial agents and three resources per episode, with 10-second episodes. Across the five seed-level means, the imitation policy collected 27.76 ± 3.70 resources per agent compared with 21.65 ± 2.24 for the rule-based policy. Both groups had 100% survival during these short episodes. The imitation policy won all five seed-level averages but lost 15 of 50 individual paired episodes.

These are preliminary results under one scenario-generation family and a short horizon. They do not establish generalisation to unseen scenario families, long-term survival superiority or broad policy superiority. No statistical significance test or confidence interval was reported. The checkpoint-to-training-run identity remains qualified rather than independently established.

Primary records: [M82 imitation training](../../evidence/experiments/ARENA-P8-M82.md) and [M83 simulation evaluation](../../evidence/experiments/ARENA-P8-M83.md).

### 4.3 M84–M86 — tabular reinforcement learning

The third strand is a tabular Q-learning implementation, not a deep Q-network.

- M84 defines a hand-designed discrete state representation, transition reward and experience record.
- M85 adds a Q-table, Q-learning updates, available-action filtering and epsilon-greedy exploration with an epsilon scheduler.
- M86 connects those pieces to fixed-step simulation episodes and a multi-seed training/analysis pipeline.

The M86 runner specifies five seeds (42, 123, 7, 99 and 2026), 100 episodes per seed, 500 training episodes total, one agent, three resources, 600 steps per episode and a fixed timestep of 1/60 second. The configured epsilon starts at 1.0, has a minimum of 0.05 and decays at 0.99 per scheduler update. The analysis uses learning rate 0.1 and discount factor 0.99.

The generated reports and charts were recovered from local ignored artifacts and numerically reconciled against their aggregate summaries. All 500 episode records matched across seven recorded fields; stage and block summaries were recalculated and matched. This is internal numerical reconciliation, not an independent rerun. The late training window recorded 23.58 ± 6.55 resources versus 18.42 ± 3.24 in the early window, using mean ± sample standard deviation across five seed-level averages.

Exploration was still active at the end of training (epsilon approximately 0.366032). No frozen greedy-policy evaluation or matched baseline comparison was conducted. The observed increase is therefore a descriptive training-performance trend, not proof that the learned policy is superior.

Primary record: [M84–M86 tabular reinforcement-learning evidence](../../evidence/experiments/ARENA-P8-M84-M86.md).

## 5. The Observatory's own development history

The Observatory is a separate repository. Its history is organised into foundation work and application slices.

### R0 — Research foundation

- **R0.1 — Research inventory:** established the phase/milestone catalogue, source/test/artifact map, commit traceability and experiment inventory within documented scope.
- **R0.2 — Evidence foundation:** created experiment records and a cross-record evidence/provenance ledger. Artifact hashes and complete historical source-to-output lineage remain open.
- **R0.3 — Reproducibility audit:** assessed M79–M86 conservatively at R1 — Configured and defined a future-run manifest. Historical independent reruns were not performed.
- **R0.4 — Publication framework:** created standards, manuscript template, review checklist and candidate register. No candidate is marked Published.
- **R0.5 — Observatory blueprint:** defined the information architecture, technical architecture, visual system and reference research.
- **R0 Final:** approved application implementation while preserving R0.2/R0.3 carryovers.

### R1 — Application

- **R1.1:** application shell, homepage, navigation, themes and CI.
- **R1.2:** canonical experiment evidence and publication-candidate detail pages.
- **R1.3:** research-area pages and integrity-checked relationships.
- **R1.4:** deterministic build-time search, filters and URL state.
- **R1.5:** evidence-linked SVG figures and accessible data tables for four Phase 8 investigations.
- **R1.6:** release safeguards, metadata, sitemap/robots, reduced-motion handling and security headers; release verification remains in progress. A dedicated Vercel preview is available, but rendered browser audits remain open.
- **R1.7:** added the Observatory roadmap, chronological ARENA research history and implementation-linked mathematical foundations; squash-merged as commit 8085e54.
- **R1.8:** published the research history, mathematical foundations and Observatory roadmap as website routes, added About/footer entry points and sitemap entries, and verified the routes on a protected Vercel preview; squash-merged as commit e07a771.

The light-theme muted and cyan contrast correction was subsequently merged in commit `ea33562`. The current source-token contrast calculations do not substitute for a browser accessibility audit.

## 6. Research lineage and unresolved questions

Important lineage paths include:

```text
P5 lifecycle + P6 evolution + P7 neuroevolution
                         |
                         v
              P8 learning systems
                /      |       \
               /       |        \
       M79–M81       M82–M83    M84–M86
       supervised    imitation  tabular RL
       numerical     policy     simulation
       learning      learning   training
```

Questions that remain open include:

- How do the earlier lifecycle, selection and neuroevolution mechanisms behave under broader controlled comparisons?
- How robust is imitation-policy behaviour across new scenario families, longer horizons and additional seeds?
- Does the Q-learning policy perform well when evaluated with exploration disabled?
- How do learning approaches compare under genuinely matched environments, objectives, metrics and evaluation budgets?
- Which historical artifacts can be tied to exact source revisions and run manifests?
- Which candidate findings remain after independent reruns and broader evaluation?

These are research questions, not claims that the work has already been performed.

## 7. Sources and interpretation

This narrative is a reader-oriented synthesis of the Observatory's source records. The canonical evidence remains in the linked experiment records, milestone catalogue, commit map, evidence ledger and reproducibility audit. When a summary and a primary evidence record differ, investigate and correct the records transparently; do not silently prefer the more optimistic statement.

- [ARENA Research Inventory](../../evidence/arena-research-inventory.md)
- [ARENA Milestone Catalogue & System Workflows](../../evidence/arena-milestone-catalogue.md)
- [Phase 8 Research Audit](../../evidence/phase-8-audit.md)
- [Evidence Ledger & Provenance Register](../../evidence/arena-evidence-ledger.md)
- [Phase 8 Reproducibility Audit](../../evidence/phase-8-reproducibility-audit.md)
- [Research Publication Register](../../publications/README.md)
- [Observatory Roadmap](../../ROADMAP.md)
