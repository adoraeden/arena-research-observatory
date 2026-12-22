# ARENA Milestone Catalogue & System Workflows

**Inventory range:** M01–M86  
**Source repository:** [adoraeden/ARENA](https://github.com/adoraeden/ARENA)  
**Inspected source ref:** `main` at `57d62f3468de01b2077986f042fef8b4356a9282`  
**Observatory stage:** R0.1 — Research inventory  
**Record status:** Milestone catalogue drafted from repository history, roadmap and established continuity. Detailed source/test/artifact mapping remains in progress.

## How to read this record

This is a navigation and history map, not a claim that every milestone has a published experiment.

- **Milestone title** is taken from the corresponding milestone-labelled commit where available.
- **Scope note** is a concise description of that title or of project continuity already established.
- A milestone commit proves that a commit with that subject exists. It does not, by itself, prove that an experiment was run, that all tests passed, or that a result was independently reproduced.
- Where the inspected history did not expose a milestone-labelled commit, that gap is stated explicitly.
- No numerical results are introduced in this catalogue.

## 1. The system at a glance

ARENA is a simulation and research environment. A simulated world supplies state and resources; agents perceive part of that world, choose actions through a policy, and affect the next world state. Analytics and experiments measure selected outcomes and support controlled comparisons.

```mermaid
flowchart TD
    W["Simulated world<br/>space · boundaries · resources · time"] --> P["Agent perception<br/>11 normalized features"]
    P --> D["Decision / policy layer<br/>rule-based · neural policy · tabular Q-learning"]
    D --> X["Action execution<br/>move · seek · avoid · idle"]
    X --> W
    W --> L["Lifecycle<br/>energy · age · survival · death"]
    L --> G["Population & evolution<br/>fitness · selection · reproduction · generations"]
    G --> W
    W --> M["Measurements<br/>population · resources · survival · fitness"]
    M --> E["Experiments & analysis<br/>seeds · comparisons · learning curves"]
    E --> D
```

**Important boundary:** visualization helps people observe the system; the research loop is simulation, agent behaviour, measurement, experiment design and analysis.

## 2. Development workflow

The milestones form a progression from a running world to agents, life-cycle mechanics, evolution and learning. The following diagram describes the conceptual workflow represented by the roadmap; it is not a claim that every milestone ran as one continuous end-to-end experiment.

```mermaid
flowchart LR
    A["Build world<br/>P1"] --> B["Add agents & decisions<br/>P2"]
    B --> C["Add resources & observation<br/>P3"]
    C --> D["Measure system behaviour<br/>P4"]
    D --> E["Model survival & lifecycle<br/>P5"]
    E --> F["Select & evolve populations<br/>P6"]
    F --> G["Evolve neural policies<br/>P7"]
    G --> H["Train & evaluate learning systems<br/>P8"]
    H -. future research .-> I["Multi-agent intelligence<br/>P9"]
    I -. future research .-> J["Swarm intelligence<br/>P10"]
    J -. future research .-> K["Advanced environments<br/>P11"]
    K -. future research .-> L["Research platform<br/>P12"]
```

## 3. Core simulation workflow

The fixed-step loop accumulates elapsed wall-clock time and performs zero or more fixed-size simulation updates. Its `autonomous` flag defaults to `false`; when enabled, each step first gathers decisions for all living agents, then executes those decisions, then advances the simulation. Rendering is separate. The diagram below reflects the inspected implementation at ARENA commit `57d62f3`; the ordinary non-autonomous path calls `Simulation.update` without the decision/action pass.

```mermaid
sequenceDiagram
    participant Loop as SimulationLoop
    participant Sim as Simulation
    participant Perception as PerceptionSystem
    participant Policy as AgentPolicy / NeuralPolicy
    participant Action as ActionExecutor
    participant World as World / Resources
    Loop->>Sim: update_autonomous(fixed_delta_time)
    Note over Sim,Policy: Build decisions for all living agents from current state first.
    loop Each living agent
        Sim->>Perception: observe(agent, agents, resources, world)
        Perception-->>Sim: 11-feature AgentPerception
        Sim->>Policy: decide(perception)
        Policy-->>Sim: AgentDecision
    end
    Note over Sim,Action: Execute the collected decisions after perception/decision pass.
    loop Each collected decision
        Sim->>Action: execute(agent, decision)
        Action-->>Sim: velocity updated
    end
    Sim->>World: update(fixed_delta_time)
    Note over Sim,World: Regenerate resources; update living agents, resolve bounds, collect resources, consume energy, archive deaths and update simulation metrics/spawning.
    Sim-->>Loop: fixed-step update complete
    Note over Loop,World: autonomous mode is opt-in; the default loop calls Simulation.update directly. Rendering is separate.
```

## 4. Lifecycle and evolutionary workflow

**Diagram status:** conceptual lifecycle/evolutionary workflow derived from the roadmap and documented subsystem responsibilities; it is not a literal call graph or a claim that every transition is automatically orchestrated in one runtime loop.

Phase 5 introduced the survival lifecycle; Phase 6 formalised generation-level fitness, selection and generation progression. Phase 7 connected neural-network parameters to the evolutionary process.

```mermaid
flowchart TD
    A["Agents act in an environment"] --> B["Collect resources / consume energy"]
    B --> C["Update age, energy and survival"]
    C --> D{"Agent remains alive?"}
    D -- yes --> E["Continue episode / lifecycle"]
    D -- no --> F["Record death / archive agent"]
    E --> G["Measure fitness"]
    F --> G
    G --> H["Select reproduction candidates"]
    H --> I["Reproduce"]
    I --> J["Create next generation"]
    J --> K["Record population / generation statistics"]
    K --> A
    subgraph P7["Phase 7: neural inheritance"]
      N1["Neural genome"] --> N2["Mutation"]
      N2 --> N3["Inherited neural policy"]
    end
    I -. P7 integration .-> N1
    N3 -. policy for descendants .-> A
```

**Interpretation boundary:** a fitness score is a chosen measurement under a particular objective. It is not a direct measurement of general intelligence. Evolutionary selection changes which candidates reproduce; it does not automatically demonstrate adaptation to unseen environments. In the inspected implementation, `run_generation_cycle()` is an explicit operation that records statistics, reproduces selected candidates and advances the generation; it is not automatically invoked by every fixed-step simulation update.

## 5. Learning-system workflows

**Diagram status:** these are conceptual experiment/data-flow summaries. They describe the documented learning procedures, not exact runtime call graphs or proof that every stage was executed in a single run. Experiment-specific configurations and evidence status are recorded separately.

### 5.1 Supervised learning from scratch (M68–M81)

```mermaid
flowchart TD
    A["Input features"] --> B["Feedforward network"]
    B --> C["Predictions"]
    C --> D["MSE loss vs targets"]
    D --> E["Loss gradient"]
    E --> F["Backpropagation"]
    F --> G["Gradient descent update"]
    G --> B
    B --> H["Evaluation without parameter updates"]
    H --> I["Learning curves / controlled comparisons"]
```

The numerical function-approximation network (2–16–1) and the agent-policy network (11–16–4) serve different purposes. The first is a controlled instrument for examining the NumPy training implementation; the second maps agent perception features to action scores.

### 5.2 Imitation learning (M82–M83)

```mermaid
flowchart TD
    A["Simulation scenarios"] --> B["Agent perception"]
    B --> C["RuleBasedPolicy teacher"]
    C --> D["Demonstration records<br/>features + teacher action"]
    D --> E["Train 11–16–4 policy"]
    E --> F["Fixed checkpoint"]
    F --> G["Simulation evaluation"]
    H["Matched initial scenarios"] --> G
    G --> I["Compare measured outcomes<br/>with rule-based policy"]
```

The teacher demonstrations are labels from an existing policy. Agreement with the teacher and performance in a simulation evaluation are different questions; neither alone establishes general intelligence or broad environmental generalisation.

### 5.3 Tabular reinforcement learning (M84–M86)

```mermaid
flowchart TD
    A["Simulation perception"] --> B["Discrete state encoder"]
    B --> C["Q-table"]
    C --> D["Epsilon-greedy action selection"]
    D --> E["Action in simulation"]
    E --> F["Observe reward + next state"]
    F --> G["Q-learning update"]
    G --> C
    F --> H["Episode metrics"]
    H --> I["Across-seed analysis"]
```

This is **tabular Q-learning** over a hand-designed discrete state representation. It is not a deep Q-network (DQN). M86's recovered outputs document training episodes with exploration active; they do not constitute a separate frozen-policy evaluation.

## 6. Milestone catalogue

The phase assignment below follows the authoritative twelve-phase roadmap, not necessarily the phase number embedded in every historical commit subject.

| Milestone | Roadmap phase | Verified title / scope | History and evidence note |
|---|---|---|---|
| M01–M06 | P1 | Foundational work preceding the first milestone-labelled commit visible in the inspected history. | No milestone-specific commit title verified; exact scope and source mapping remain unresolved. |
| M07 | P1 | Create foundational ARENA simulation window. | Milestone-labelled commit |
| M08 | P1 | Implement continuous application loop. | Milestone-labelled commit |
| M09 | P1 | Connect and launch the ARENA simulation. | Milestone-labelled commit |
| M10 | P1 | Implement agent rendering. | Milestone-labelled commit |
| M11 | P1 | Implement environment boundaries and agent collisions. | Milestone-labelled commit |
| M12 | P1 | Implement resource gathering system. | Milestone-labelled commit |
| M13 | P1 | Implement agent energy system. | Milestone-labelled commit |
| M14 | P1 | Implement automatic energy consumption. | Milestone-labelled commit |
| M15 | P1 | Implement agent survival and death. | Milestone-labelled commit |
| M16 | P1 | Implement fitness evaluation system. | Milestone-labelled commit |
| M17 | P1 | Implement agent reproduction. | Milestone-labelled commit |
| M18 | P1 | Implement evolutionary selection. | Milestone-labelled commit |
| M19 | P1 | Implement generation management and population statistics. | Milestone-labelled commit |
| M20 | P1 | Validate integrated evolutionary simulation. | Milestone-labelled commit |
| M21 | P2 | Implement agent perception system. | Milestone-labelled commit |
| M22 | P2 | Implement agent decision system. | Milestone-labelled commit |
| M23 | P2 | Implement agent action execution. | Milestone-labelled commit |
| M24 | P2 | Implement autonomous agent behaviour. | Milestone-labelled commit |
| M25 | P2 | Integrate autonomous simulation loop. | Two milestone-labelled commits share this identifier; treated as one milestone with integration history. |
| M26 | P2 | Introduce agent policy contract. | Milestone-labelled commit |
| M27 | P2 | Implement rule-based policy. | Milestone-labelled commit |
| M28 | P2 | Integrate rule-based policy. | Milestone-labelled commit |
| M29 | P2 | Support interchangeable agent policies. | Milestone-labelled commit |
| M30 | P2 | Validate policy integration. | Milestone-labelled commit |
| M31 | P3 | Render simulation world boundary. | Milestone-labelled commit |
| M32 | P3 | Distinguish living and dead agents. | Milestone-labelled commit |
| M33 | P3 | Visualize agent energy. | Milestone-labelled commit |
| M34 | P3 | Visualize resource availability. | Milestone-labelled commit |
| M35 | P3 | Document simulation progress. | Milestone-labelled commit |
| M36 | P3 | Visualize agent energy states. | Milestone-labelled commit |
| M37 | P3 | Visualize agent resource collection. | Milestone-labelled commit |
| M38 | P3 | Implement reproducible resource placement. | Milestone-labelled commit; historical commit subject labels it Phase 4, while authoritative roadmap groups M31–M40 in P3. |
| M39 | P3 | Implement dynamic resource spawning. | Milestone-labelled commit; historical commit subject labels it Phase 4. |
| M40 | P3 | Implement resource regeneration. | Milestone-labelled commit; historical commit subject labels it Phase 4. |
| M41 | P4 | Track resource depletion and recovery dynamics. | Milestone-labelled commit; historical subject labels it Phase 4. |
| M42 | P4 | Implement resource population statistics. | Milestone-labelled commit |
| M43 | P4 | Implement environmental resource analytics. | Milestone-labelled commit |
| M44 | P5 | Implement accurate energy-limited survival. | Milestone-labelled commit |
| M45 | P5 | Implement resource-dependent survival. | Milestone-labelled commit |
| M46 | P5 | Add aging and lifespan mechanics. | Milestone title/scope from established project continuity; no matching milestone-labelled commit subject surfaced in inspected commit page. |
| M47 | P5 | Implement agent death. | Milestone-labelled commit |
| M48 | P5 | Implement population updates. | Milestone-labelled commit |
| M49 | P5 | Implement reproduction. | Milestone title/scope from established project continuity; no matching milestone-labelled commit subject surfaced in inspected commit page. |
| M50 | P5 | Add simulation integration tests. | Milestone-labelled commit |
| M51 | P6 | Implement generation fitness evaluation. | Milestone-labelled commit |
| M52 | P6 | Implement tournament selection. | Milestone-labelled commit |
| M53 | P6 | Integrate selection with reproduction. | Milestone-labelled commit |
| M54 | P6 | Orchestrate generation cycles. | Milestone-labelled commit |
| M55 | P6 | Add simulation-level random seed. | Milestone-labelled commit |
| M56 | P6 | Compare selection strategies across generations. | Milestone-labelled commit |
| M57 | P6 | Evaluate selection strategies through simulation episodes. | Milestone-labelled commit |
| M58 | P7 | Build a minimal feedforward neural network. | Milestone-labelled commit |
| M59 | P7 | Implement neural network genome representation. | Milestone-labelled commit |
| M60 | P7 | Implement genome mutation. | Milestone-labelled commit |
| M61 | P7 | Implement neural network-based agent policy. | Milestone-labelled commit |
| M62 | P7 | Integrate neural genomes with agent reproduction. | Milestone-labelled commit |
| M63 | P7 | Integrate individual neural policies into simulation. | Milestone-labelled commit |
| M64 | P7 | Integrate genome mutation with reproduction. | Milestone-labelled commit |
| M65 | P7 | Integrate fitness selection with neural inheritance. | Milestone-labelled commit |
| M66 | P7 | Measure neural population diversity. | Milestone-labelled commit |
| M67 | P7 | Compare rule-based, random, and evolved neural agents. | Milestone-labelled commit |
| M68 | P8 | Implement mean squared error loss. | Milestone-labelled commit |
| M69 | P8 | Calculate MSE gradients. | Milestone-labelled commit |
| M70 | P8 | Implement output-layer backpropagation. | Milestone-labelled commit |
| M71 | P8 | Implement hidden-layer backpropagation. | Milestone-labelled commit |
| M72 | P8 | Implement gradient descent. | Milestone-labelled commit |
| M73 | P8 | Connect the neural network training step. | Milestone-labelled commit |
| M74 | P8 | Implement the complete training loop. | Milestone-labelled commit |
| M75 | P8 | Implement neural network evaluation. | Milestone-labelled commit |
| M76 | P8 | Build a reproducible supervised dataset. | Milestone-labelled commit |
| M77 | P8 | Run a controlled supervised-learning experiment. | Milestone-labelled commit |
| M78 | P8 | Track training and evaluation loss across epochs. | Milestone-labelled commit |
| M79 | P8 | Visualize supervised learning curves. | Milestone-labelled commit |
| M80 | P8 | Compare learning rates in controlled experiments. | Milestone-labelled commit |
| M81 | P8 | Investigate learning-rate robustness across multiple seeds. | Milestone-labelled commit |
| M82 | P8 | Investigate imitation learning. | Milestone-labelled commit |
| M83 | P8 | Evaluate an imitation policy in simulation. | Milestone-labelled commit |
| M84 | P8 | Define the reinforcement-learning transition model. | Milestone-labelled commit |
| M85 | P8 | Implement tabular Q-learning and epsilon-greedy exploration. | Milestone-labelled commit |
| M86 | P8 | Integrate tabular Q-learning with fixed-step simulation episodes. | Milestone-labelled commit |

### Milestone-history qualifications

- **M01–M06:** no numbered milestone titles or scopes have been verified. Separate early commits establish project initialization, repository structure, foundational vector mathematics, agent movement and the simulation engine; these are recorded as pre-/unresolved-milestone foundations, not assigned invented M01–M06 identities.
- **M25:** two milestone-labelled commits share the same identifier. The catalogue treats M25 as one milestone and preserves the duplicate integration-history fact.
- **M38–M40:** historical commit subjects label these as Phase 4, but the authoritative roadmap groups resource systems M31–M40 under Phase 3. The catalogue follows the roadmap.
- **M41–M43:** the authoritative roadmap groups these analytics milestones under Phase 4.
- **M46 and M49:** their lifecycle scope is recorded from established ARENA continuity, but no matching milestone-labelled commit subject surfaced in the inspected commit list. Their exact commit provenance remains to be checked.
- The [Milestone Commit-to-Source/Test Traceability Map](./arena-milestone-commit-map.md) now records exact changed-file lists for milestone-labelled commits M07–M45, M47–M48 and M50–M86. It also preserves duplicate M25 history and the original commit phase labels. This patch map is distinct from current subsystem ownership and does not prove test execution or artifact provenance.

## 7. Phase summaries

| Phase | Milestones | Research/build focus | Current inventory confidence |
|---|---:|---|---|
| P1 — Simulation Engine | M01–M20 | Establish a running world, simulation loop, rendering and early integrated foundations. | M07–M20 titles visible; M01–M06 numbered identities unresolved despite recovered early foundation commits; roadmap grouping authoritative. |
| P2 — Agents & Decision-Making | M21–M30 | Perception, decisions, actions, autonomous behaviour and policy abstraction. | Milestone commit patches and current source/test families mapped; M25 duplicate history preserved. |
| P3 — Resource Systems | M31–M40 | Resource/world visualisation, placement, spawning, collection and regeneration. | Milestone commit patches and current source/test families mapped; historical phase-label discrepancy noted. |
| P4 — Analytics Foundation | M41–M43 | Resource dynamics and population/environment analytics. | Milestone commit patches and current source/test families mapped; metric semantics remain a separate code-level review topic. |
| P5 — Artificial-Life Lifecycle | M44–M50 | Energy, aging, death, population updates, reproduction and integration. | M46/M49 commit provenance needs further checking. |
| P6 — Evolutionary Foundations | M51–M57 | Fitness, selection, reproduction, generation cycles, seeds and strategy comparisons. | Milestone commit subjects visible; experiment artifact audit is separate. |
| P7 — Neuroevolution | M58–M67 | Neural networks as genomes, mutation, inherited policies and agent comparisons. | Milestone commit subjects visible; do not conflate evolution with gradient training. |
| P8 — Neural Networks & Learning Systems | M68–M86 | NumPy supervised learning, imitation learning and tabular RL. | Milestone commit subjects visible; selected experimental evidence separately recorded. |
| P9–P12 | Planned | Multi-agent intelligence, swarm intelligence, advanced environments, research platform. | Roadmap only; no implementation claimed. |

## 8. What this catalogue does not claim

- It does not claim that all 86 milestones are separate experiments.
- It does not claim every test suite was rerun during R0.1.
- It does not infer experiment outcomes from implementation commit messages.
- It does not turn local ignored files into tracked or independently verified artifacts.
- It does not claim that M83 or M86 results generalise beyond their documented conditions.
- It does not describe tabular Q-learning as DQN.
- It does not mark any research paper as published.

## 9. Remaining R0.1 review

1. Keep M01–M06 numbered identities unresolved unless original records establish their exact milestone titles and scopes; do not assign the recovered foundational commits invented numbers.
2. Recheck M46 and M49 provenance against available historical records. Their lifecycle scope is retained from established project continuity, but their milestone-specific commit identities remain unverified.
3. Verify cross-links from M79–M86 catalogue entries to the corresponding experiment records, source/test paths and artifact qualifications.
4. Label the development, lifecycle and learning diagrams according to their evidence level: conceptual workflow versus inspected implementation sequence.
5. Check status language across the inventory, source map, milestone map and R0 plan for consistency.

**R0.1 status: Research inventory and verified milestone commit-patch map established; final consistency review in progress.** The patch map covers M07–M45, M47–M48 and M50–M86. M01–M06 numbered identities and M46/M49 milestone-specific provenance remain unresolved. The catalogue is not a substitute for the Phase 8 evidence ledger or reproducibility audit.
