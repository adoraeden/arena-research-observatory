# ARENA Milestone Commit-to-Source/Test Traceability

**Status:** First-pass historical patch inspection; not yet a complete source/test/artifact attribution audit.  
**ARENA revision inspected:** Main-branch history through `57d62f3468de01b2077986f042fef8b4356a9282`.  
**Method:** GitHub commit search for milestone-labelled history, followed by inspection of individual commit metadata and changed-file lists. The table records files changed by the milestone-labelled commit, not every file that participates in the resulting feature.

## Interpretation rules

- A changed source file is evidence that the commit modified that file; it does not prove the file was created in that commit or that all of its current contents originated there.
- A changed test file is evidence of test-code changes, not proof that tests were executed successfully.
- A milestone commit may touch shared integration files as well as the primary subsystem.
- Milestone labels in commit subjects and the authoritative project roadmap are separate historical facts. The roadmap governs current phase assignment; the commit subject is preserved verbatim in the source history.
- This map is a patch-level index. It is not yet a complete line-level history, runtime call graph, or validation record.

## Commit-to-file map

| Milestone | Commit subject (phase label as committed) | Commit | Changed files |
|---|---|---|---|
| M07 | Phase 1 — Create foundational ARENA simulation window | [b20191c](https://github.com/adoraeden/ARENA/commit/b20191c30daa51f184c6064ec157dcd235e6d398) | `src/arena/visualization/window.py`; `tests/test_window.py` |
| M08 | Phase 1 — Implement continuous application loop | [d484185](https://github.com/adoraeden/ARENA/commit/d484185100efefadbfaca31b24fee8a36727910f) | `src/arena/application.py`; `tests/test_application.py` |
| M09 | Phase 1 — Connect and launch the ARENA simulation | [02451d1](https://github.com/adoraeden/ARENA/commit/02451d1436f0fcd9677a1b98b497eeb32840b86a) | `src/arena/__main__.py`; `tests/test_main.py` |
| M10 | Phase 1 — Implement agent rendering | [6ce1bd5](https://github.com/adoraeden/ARENA/commit/6ce1bd544e053d55193af005e59051be1c3684e5) | `src/arena/__main__.py`, `application.py`, `visualization/renderer.py`; `tests/test_renderer.py` |
| M11 | Phase 1 — Implement environment boundaries and agent collisions | [7b6c776](https://github.com/adoraeden/ARENA/commit/7b6c776971badcd4dd710af628498c542536d5ae) | `agents/agent.py`, `simulation/engine.py`, `simulation/world.py`, `visualization/renderer.py`, `__main__.py`; tests for agent, engine, main, renderer, simulation, loop, runner and world |
| M12 | Phase 1 — Implement resource gathering system | [bda8fb3](https://github.com/adoraeden/ARENA/commit/bda8fb3e3ebf49f93cd60c9e7bcb74288806073b) | Resource module; agent, application, vector, simulation engine/loop/runner/world, renderer/window and main; tests for agent, application, engine, main, renderer, resource, simulation, loop, runner, vector, window and world |
| M13 | Phase 1 — Implement agent energy system | [85ad8cb](https://github.com/adoraeden/ARENA/commit/85ad8cb2645379b0052721373c69d430d92261fa) | `src/arena/agents/agent.py`; `tests/test_agent.py` |
| M14 | Phase 1 — Implement automatic energy consumption | [0adf9b6](https://github.com/adoraeden/ARENA/commit/0adf9b6d1b02a5d913300643b4d3dff32ba34bbb) | `src/arena/simulation/engine.py`; `tests/test_energy_consumption.py` |
| M15 | Phase 1 — Implement agent survival and death | [1ba98b8](https://github.com/adoraeden/ARENA/commit/1ba98b8d792a945cfbcb5cea087816501e353a29) | `agents/agent.py`, `simulation/engine.py`; `tests/test_survival.py` |
| M16 | Phase 1 — Implement fitness evaluation system | [876ebb8](https://github.com/adoraeden/ARENA/commit/876ebb8cd9c14b974fc83d33ae24f6652bf3c904) | `agents/agent.py`, `evolution/fitness.py`; tests for fitness and survival time |
| M17 | Phase 1 — Implement agent reproduction | [9c79b97](https://github.com/adoraeden/ARENA/commit/9c79b97e5760281170abd5cc8d974cf2cdce6e05) | `evolution/reproduction.py`, `simulation/engine.py`; `tests/test_reproduction.py` |
| M18 | Phase 1 — Implement evolutionary selection | [535bb46](https://github.com/adoraeden/ARENA/commit/535bb469886a12f5903a0d5223aee1979709efb8) | `evolution/selection.py`, `simulation/engine.py`; `tests/test_selection.py` |
| M19 | Phase 1 — Implement generation management and population statistics | [1fc62e9](https://github.com/adoraeden/ARENA/commit/1fc62e94e7ec3697018d0994bf3838589f1ca859) | `analytics/population.py`, `evolution/generation.py`, `simulation/engine.py`; tests for generation and population statistics |
| M20 | Phase 1 — Validate integrated evolutionary simulation | [a0eeb70](https://github.com/adoraeden/ARENA/commit/a0eeb70350a51cdef5805abb5e4cf805d394267b) | Tests for evolutionary lifecycle, population stability and simulation runner |
| M21 | Phase 2 — Implement agent perception system | [84e156d](https://github.com/adoraeden/ARENA/commit/84e156dbfa09a71ef89e9f25a3a3518d1e6ed94c) | `agents/perception.py`, `simulation/engine.py`; `tests/test_perception.py` |
| M22 | Phase 2 — Implement agent decision system | [bd577f8](https://github.com/adoraeden/ARENA/commit/bd577f8ee0a6055815b74ce081328e8f63c24f31) | `agents/decision.py`, `simulation/engine.py`; `tests/test_decision.py` |
| M23 | Phase 2 — Implement agent action execution | [6173cd6](https://github.com/adoraeden/ARENA/commit/6173cd66191152f4df749e1678d9a1f23d2787f6) | `agents/action.py`, `simulation/engine.py`; `tests/test_action.py` |
| M24 | Phase 2 — Implement autonomous agent behaviour | [0cc58e0](https://github.com/adoraeden/ARENA/commit/0cc58e03052ba0813d76542162c6d998f6ba8bd6) | `simulation/engine.py`; `tests/test_autonomous_behaviour.py` |
| M25-A | Phase 2 — Integrate autonomous simulation loop | [33528ee](https://github.com/adoraeden/ARENA/commit/33528eebffef5acc7debf0fc7b7f7470582eb2cf) | `simulation/loop.py`; `tests/test_simulation_loop.py` |
| M25-B | Phase 2 — Integrate autonomous simulation loop (second milestone-labelled commit) | [65ac1f9](https://github.com/adoraeden/ARENA/commit/65ac1f92a52943865e5b304d9e63e8e994393e5a) | `tests/test_autonomous_behaviour.py` |
| M26 | Phase 2 — Introduce agent policy contract | [9d92927](https://github.com/adoraeden/ARENA/commit/9d92927435bd10d749218fd34206af54f6acf758) | `agents/policy.py`, `simulation/engine.py`; `tests/test_policy.py` |
| M27 | Phase 2 — Implement rule-based policy | [ad4ff00](https://github.com/adoraeden/ARENA/commit/ad4ff0072f1ec29a52cc183c673b546e79c48e35) | `agents/decision.py`; `tests/test_policy.py` |
| M28 | Phase 2 — Integrate rule-based policy | [ace4923](https://github.com/adoraeden/ARENA/commit/ace4923e12d6fbe10c479d6b504cd8b1502f1bbe) | `simulation/engine.py`; `tests/test_policy.py` |
| M29 | Phase 2 — Support interchangeable agent policies | [ed672f6](https://github.com/adoraeden/ARENA/commit/ed672f69f2cf0979c50d47d2af7ffd6273deae24) | `tests/test_policy.py` |
| M30 | Phase 2 — Validate policy integration | [53b3702](https://github.com/adoraeden/ARENA/commit/53b37028174cde4dee9d9a5168e29b24408fcb69) | `tests/test_policy.py` |

## Confirmed historical gaps and discrepancies

1. **M01–M06:** The milestone-labelled commit search used for this pass returned no matching records for these milestones. This is not proof that no relevant commits exist; earlier work may use different commit subjects or precede the milestone naming convention. Recover from repository history and contemporaneous records before assigning provenance.
2. **M25:** Two distinct commits carry the same Phase 2 M25 subject. Both are preserved as M25-A and M25-B here; the project catalogue should not collapse them into one commit.
3. **Phase labels:** M16–M20 commit subjects label them Phase 1, consistent with the authoritative current roadmap's M01–M20 Phase 1 grouping. M38–M40 commit subjects label them Phase 4 while the authoritative roadmap assigns M31–M40 to Phase 3. The roadmap is used for current phase organisation; original commit subjects remain unchanged.
4. **M46 and M49:** No corresponding milestone-labelled commits were returned in the inspected search results. Their known scope comes from established project continuity (M46 aging/lifespan; M49 reproduction), not a verified milestone-specific commit in this pass.
5. **Coverage:** This document currently records the inspected M07–M30 tranche. Later milestones must be added from their individual commit patches before the milestone-to-source/test map can be considered complete.

## Next inspection

Continue with M31 onward, preserving exact changed-file lists and commit subjects. Then compare every mapped patch with the current source/test map and experiment records. Inspect non-milestone-labelled history for M01–M06, M46 and M49, and record any recovered evidence with its actual commit identity.


## Verified continuation: M31–M50

The following entries were added after fetching each milestone commit's metadata and exact changed-file list. The phase label is reproduced from the original commit subject.

| Milestone | Commit subject (phase label as committed) | Commit | Changed files |
|---|---|---|---|
| M31 | Phase 3 — Render simulation world boundary | [4e77762](https://github.com/adoraeden/ARENA/commit/4e777622ad0a22a50cfef7b0537f5ed906b110a6) | `src/arena/visualization/renderer.py`; `tests/test_renderer.py` |
| M32 | Phase 3 — Distinguish living and dead agents | [05e9c31](https://github.com/adoraeden/ARENA/commit/05e9c3100f75011b44a237480b82ded95de003a7) | `src/arena/visualization/renderer.py`; `tests/test_renderer.py` |
| M33 | Phase 3 — Visualize agent energy | [aea1e67](https://github.com/adoraeden/ARENA/commit/aea1e67a507824c914a816e4622a6000e64d99da) | `src/arena/visualization/renderer.py`; `tests/test_renderer.py` |
| M34 | Phase 3 — Visualize resource availability | [ebad9b3](https://github.com/adoraeden/ARENA/commit/ebad9b301832f04ef0c09185f68e3555320cdb85) | `src/arena/visualization/renderer.py`; `tests/test_renderer.py` |
| M35 | Phase 3 — Document simulation progress | [71782ca](https://github.com/adoraeden/ARENA/commit/71782ca281e2430b3ccbbd10841858a244006b0f) | `README.md` |
| M36 | Phase 3 — Visualize agent energy states | [c5e257c](https://github.com/adoraeden/ARENA/commit/c5e257c18c2ec6d20cc508a35a6e06713007e533) | `src/arena/visualization/renderer.py`; `tests/test_renderer.py` |
| M37 | Phase 3 — Visualize agent resource collection | [ea59939](https://github.com/adoraeden/ARENA/commit/ea599395a198bc11fa9c7059e14f31bd184b9bee) | `src/arena/visualization/renderer.py`; `tests/test_renderer.py` |
| M38 | Phase 4 — Implement reproducible resource placement | [1cb1db6](https://github.com/adoraeden/ARENA/commit/1cb1db67b87e1fe90887e4e850d4c8c0a4df98da) | `src/arena/__main__.py`; `src/arena/resources/__init__.py`; `src/arena/resources/placement.py`; `tests/test_main.py`; `tests/test_resource_placement.py` |
| M39 | Phase 4 — Implement dynamic resource spawning | [0034745](https://github.com/adoraeden/ARENA/commit/0034745c3169897899697b72e511d716fc167efc) | `src/arena/resources/placement.py`; `src/arena/resources/spawner.py`; `src/arena/simulation/engine.py`; `tests/test_resource_spawner.py`; `tests/test_simulation.py` |
| M40 | Phase 4 — Implement resource regeneration | [5c43b06](https://github.com/adoraeden/ARENA/commit/5c43b0673bef8db3799adcd56466305e34c88cf3) | `src/arena/resources/resource.py`; `src/arena/simulation/engine.py`; `tests/test_resource_regeneration.py`; `tests/test_simulation.py` |
| M41 | Phase 4 — Track resource depletion and recovery dynamics | [f45ebc5](https://github.com/adoraeden/ARENA/commit/f45ebc5500ccfa691617b47f58f295e794e061d1) | `src/arena/resources/resource.py`; `tests/test_resource_regeneration.py` |
| M42 | Phase 4 — Implement resource population statistics | [910272b](https://github.com/adoraeden/ARENA/commit/910272b360f0a4e891bc270fb7985daa71c29c1f) | `src/arena/simulation/engine.py`; `tests/test_simulation.py` |
| M43 | Phase 4 — Implement environmental resource analytics | [a525cfd](https://github.com/adoraeden/ARENA/commit/a525cfd8f67808805a703eb5a4c3a2a268cb3ec2) | `src/arena/analytics/resources.py`; `src/arena/simulation/engine.py`; `tests/test_resource_analytics.py`; `tests/test_simulation.py` |
| M44 | Phase 5 — Implement accurate energy-limited survival | [11c90bb](https://github.com/adoraeden/ARENA/commit/11c90bbeae67c33ef0205738f2e7b83105f93616) | `src/arena/simulation/engine.py`; `tests/test_energy_consumption.py` |
| M45 | Phase 5 — Implement resource-dependent survival | [7109112](https://github.com/adoraeden/ARENA/commit/7109112f0a76b3a4c9d67f29c1ac725399049d85) | `src/arena/simulation/engine.py`; `tests/test_energy_consumption.py` |
| M47 | Phase 5 — Implement agent death | [47b1628](https://github.com/adoraeden/ARENA/commit/47b1628215606cfe2debe17217d2203524f6bc2f) | `src/arena/agents/agent.py`; `src/arena/simulation/engine.py`; `tests/test_survival.py` |
| M48 | Phase 5 — Implement population updates | [fdc60b4](https://github.com/adoraeden/ARENA/commit/fdc60b40feb1568ecfc6f9c6a3d7d350acf2ff71) | `src/arena/simulation/engine.py`; `src/arena/visualization/renderer.py`; `tests/test_survival.py` |
| M50 | Phase 5 — Add simulation integration tests | [7e850a8](https://github.com/adoraeden/ARENA/commit/7e850a833c775aa731cc9d36330d8a0e132278e9) | `tests/test_simulation_integration.py` |

M46 and M49 remain deliberately unmapped: their scopes are known from project continuity, but this inspection has not recovered a milestone-specific commit. Do not infer a commit from nearby implementation changes.

## Coverage update and remaining work

- Patch-level entries now cover M07–M45, M47–M48 and M50, subject to a separate validation pass over the previously documented M07–M30 rows.
- M46 and M49 remain provenance gaps.
- M51–M86 still require their patch-level rows in this document.
- M01–M06 still require recovery from non-milestone-labelled history or contemporaneous records.
- Exact changed-file lists identify patch scope only; they do not establish test execution, current runtime behaviour, or experiment provenance.


## Verified continuation: M51–M86

Each entry below was checked against the corresponding GitHub commit metadata and changed-file list. The commit subject is preserved as recorded in ARENA history.

| Milestone | Commit subject | Commit | Changed files |
|---|---|---|---|
| M51 | Phase 6 — Implement generation fitness evaluation | [70272df](https://github.com/adoraeden/ARENA/commit/70272df8dae62e6ebad8851185eb8de4f11e9f13) | `src/arena/analytics/population.py`; `tests/test_generation.py` |
| M52 | Phase 6 — Implement tournament selection | [4be2623](https://github.com/adoraeden/ARENA/commit/4be262398ed53850f09a043b3a1cb9c866bee290) | `src/arena/evolution/selection.py`; `tests/test_selection.py` |
| M53 | Phase 6 — Integrate Selection with Reproduction | [b8fa58a](https://github.com/adoraeden/ARENA/commit/b8fa58a3b16acbfaa02631ef9cbc42adce040d91) | `src/arena/simulation/engine.py`; `tests/test_reproduction.py` |
| M54 | Phase 6 — Orchestrate generation cycles | [ca1cab1](https://github.com/adoraeden/ARENA/commit/ca1cab127524cdb5da4ab68335ab75642d83a102) | `src/arena/simulation/engine.py`; `tests/test_generation.py` |
| M55 | Phase 6 — Add simulation-level random seed | [e659b5b](https://github.com/adoraeden/ARENA/commit/e659b5b0c5b73476251797d4f2debcee1b1c3cb6) | `src/arena/simulation/engine.py`; `tests/test_generation.py` |
| M56 | Phase 6 — Compare Selection Strategies Across Generations | [279025e](https://github.com/adoraeden/ARENA/commit/279025e769bb76119978be8700a9304d88c33c22) | `src/arena/experiments/selection_comparison.py`; `src/arena/simulation/engine.py`; `tests/test_selection_comparison.py` |
| M57 | Phase 6 — Evaluate Selection Strategies Through Simulation Episodes | [b9a025c](https://github.com/adoraeden/ARENA/commit/b9a025c3e4706915a4d494566ca23c3e1a6da3f1) | `src/arena/experiments/selection_comparison.py`; `tests/test_selection_comparison.py` |
| M58 | Phase 7 — Build a Minimal Feedforward Neural Network | [0f963d7](https://github.com/adoraeden/ARENA/commit/0f963d7522b77c35ae9272f85ef0d686dd800273) | `src/arena/intelligence/network.py`; `tests/test_neural_network.py` |
| M59 | Phase 7 — Implement Neural Network Genome Representation | [86cc557](https://github.com/adoraeden/ARENA/commit/86cc557a399105d3643832d3116f66dd93bc19f1) | `src/arena/intelligence/genome.py`; `tests/test_neural_network_genome.py` |
| M60 | Phase 7 — Implement Genome Mutation | [6f1651a](https://github.com/adoraeden/ARENA/commit/6f1651a07ad6b111314aef2274eab61cf6a8679e) | `src/arena/intelligence/mutation.py`; `tests/test_neural_network_mutation.py` |
| M61 | Phase 7 — Implement Neural Network-Based Agent Policy | [ecd774c](https://github.com/adoraeden/ARENA/commit/ecd774cd0d3f85012481d69cd8812b6fe9433815) | `src/arena/intelligence/policy.py`; `tests/test_neural_network_policy.py` |
| M62 | Phase 7 — Integrate Neural Genomes with Agent Reproduction | [ae97d99](https://github.com/adoraeden/ARENA/commit/ae97d9962e2a1950d5627c8da39a3794d839d883) | `src/arena/agents/agent.py`; `src/arena/evolution/reproduction.py`; `tests/test_reproduction.py` |
| M63 | Phase 7 — Integrate Individual Neural Policies into Simulation | [ffb3580](https://github.com/adoraeden/ARENA/commit/ffb3580746a33dd8145f973864544a681a2db9b9) | `src/arena/agents/agent.py`; `src/arena/simulation/engine.py`; `tests/test_simulation_integration.py` |
| M64 | Phase 7 — Integrate Genome Mutation with Reproduction | [9ad280e](https://github.com/adoraeden/ARENA/commit/9ad280ee724611e4c13bd00345b158b69d493fdb) | `src/arena/evolution/reproduction.py`; `tests/test_reproduction.py` |
| M65 | Phase 7 — Integrate Fitness Selection with Neural Inheritance | [da21279](https://github.com/adoraeden/ARENA/commit/da21279a37c361a62bf2cbdd08ebd8b9e5cbc7ff) | `tests/test_evolutionary_lifecycle.py` |
| M66 | Phase 7 — Measure Neural Population Diversity | [0f0a375](https://github.com/adoraeden/ARENA/commit/0f0a375d2cb831d03ddfe9eb3e5fbf99686ee4fc) | `src/arena/analytics/population.py`; `tests/test_population_statistics.py` |
| M67 | Phase 7 — Compare Rule-Based, Random, and Evolved Neural Agents | [40cf39d](https://github.com/adoraeden/ARENA/commit/40cf39dd8d24e27c7a9e41f90a90e8548b7d2dbc) | `src/arena/agents/decision.py`; `src/arena/agents/policy.py`; `src/arena/experiments/policy_comparison.py`; `src/arena/intelligence/policy.py`; `tests/test_decision.py`; `tests/test_neural_network_policy.py`; `tests/test_policy_comparison.py` |
| M68 | Phase 8 — Implement Mean Squared Error Loss | [0ada45d](https://github.com/adoraeden/ARENA/commit/0ada45d2eaee4acb0a1e5c07ef3629a37d26e658) | `src/arena/intelligence/loss.py`; `tests/test_loss.py` |
| M69 | Phase 8 — Calculate MSE Gradients | [fe7aa0c](https://github.com/adoraeden/ARENA/commit/fe7aa0c20753f13ae6d1c5a6a46be0e65828cc5d) | `src/arena/intelligence/loss.py`; `tests/test_loss.py` |
| M70 | Phase 8 — Implement Output Layer Backpropagation | [7ca556b](https://github.com/adoraeden/ARENA/commit/7ca556bc000fb2df8f4270bc8d34070d84e7c672) | `src/arena/intelligence/backpropagation.py`; `src/arena/intelligence/network.py`; `tests/test_backpropagation.py`; `tests/test_neural_network.py` |
| M71 | Phase 8 — Implement Hidden Layer Backpropagation | [c1832a4](https://github.com/adoraeden/ARENA/commit/c1832a4ec67940a1da2e0cb509a088d35a837093) | `src/arena/intelligence/backpropagation.py`; `tests/test_backpropagation.py` |
| M72 | Phase 8 — Implement Gradient Descent | [d939942](https://github.com/adoraeden/ARENA/commit/d939942cd5dc356205e5e860df6a13467f4fe8f5) | `src/arena/intelligence/optimizer.py`; `tests/test_optimizer.py` |
| M73 | Phase 8 — Connect Neural Network Training Step | [c243b8a](https://github.com/adoraeden/ARENA/commit/c243b8af5b40614a343760a64c6914288441186c) | `src/arena/intelligence/training.py`; `tests/test_training.py` |
| M74 | Phase 8 — Implement Complete Training Loop | [ba04e56](https://github.com/adoraeden/ARENA/commit/ba04e568b422165c412bcf87d85b165ff9ddf35a) | `src/arena/intelligence/training.py`; `tests/test_training.py` |
| M75 | Phase 8 — Implement Neural Network Evaluation | [8303b60](https://github.com/adoraeden/ARENA/commit/8303b60e6a0fad848568a5857d3c943e9ab07c4b) | `src/arena/intelligence/training.py`; `tests/test_training.py` |
| M76 | Phase 8 — Build Reproducible Supervised Dataset | [d15e01e](https://github.com/adoraeden/ARENA/commit/d15e01e2031fff9d37081553a8c32f6fdf166d2e) | `src/arena/experiments/supervised_dataset.py`; `tests/test_supervised_dataset.py` |
| M77 | Phase 8 — Run Controlled Supervised Learning Experiment | [0651c40](https://github.com/adoraeden/ARENA/commit/0651c40c10cdb1e3c9603f144948347a3f8c3673) | `src/arena/experiments/supervised_experiment.py`; `tests/test_supervised_experiment.py` |
| M78 | Phase 8 — Track Training and Evaluation Loss Across Epochs | [c77b799](https://github.com/adoraeden/ARENA/commit/c77b7996aaf4f18f425cfc7aed83eb296c8e924d) | `src/arena/experiments/supervised_experiment.py`; `tests/test_supervised_experiment.py` |
| M79 | Phase 8 — Visualize Supervised Learning Curves | [a015a77](https://github.com/adoraeden/ARENA/commit/a015a7768040daef37ed11429e88ec2cb0c404ea) | `pyproject.toml`; `src/arena/visualization/learning_curves.py`; `tests/test_learning_curves.py` |
| M80 | Phase 8 — Compare Learning Rates in Controlled Experiments | [f42afec](https://github.com/adoraeden/ARENA/commit/f42afecdd8b0070ddb54c35e494155301e23fef0) | `results/learning_rate_comparison.md`; `results/learning_rate_comparison.png`; `scripts/run_learning_rate_comparison.py`; `src/arena/experiments/learning_rate_comparison.py`; `src/arena/visualization/learning_rate_comparison.py`; `tests/test_learning_curves.py`; `tests/test_learning_rate_comparison.py`; `tests/test_learning_rate_comparison_visualization.py` |
| M81 | Phase 8 — Investigate Learning-Rate Robustness Across Multiple Seeds | [11fd532](https://github.com/adoraeden/ARENA/commit/11fd53283a261aa458befbe397abf7fa716e43be) | `README.md`; `results/learning_rate_robustness.md`; `results/learning_rate_robustness.png`; `scripts/run_learning_rate_robustness.py`; `src/arena/experiments/learning_rate_robustness.py`; `src/arena/visualization/learning_rate_robustness.py`; `tests/test_learning_rate_robustness.py`; `tests/test_learning_rate_robustness_visualization.py` |
| M82 | Phase 8 — Investigate Imitation Learning | [99a12ce](https://github.com/adoraeden/ARENA/commit/99a12ce45235e896a4c473ff8ca162e202beeba2) | Seven analysis/diagnostic scripts; three training/dataset runner scripts; `src/arena/experiments/imitation_dataset.py`; `src/arena/intelligence/network.py`; `src/arena/intelligence/training.py`; `src/arena/visualization/imitation_comparison.py`; `tests/test_imitation_dataset.py`; `tests/test_training.py` |
| M83 | Phase 8 — Evaluate Imitation Policy in Simulation | [a93931f](https://github.com/adoraeden/ARENA/commit/a93931f98788a1878d6b20767efb81653e41f52d) | `scripts/analyze_imitation_policy_evaluation.py`; `scripts/run_imitation_policy_evaluation.py`; `src/arena/experiments/imitation_policy_evaluation.py`; `tests/test_imitation_policy_analysis.py`; `tests/test_imitation_policy_evaluation.py` |
| M84 | Phase 8 — Define the Reinforcement Learning Transition Model | [60451bf](https://github.com/adoraeden/ARENA/commit/60451bf4fbc3bfb633622679b0e01dc62ee35a54) | `src/arena/intelligence/reinforcement_learning.py`; `tests/test_reinforcement_learning.py` |
| M85 | Phase 8 — Implement Tabular Q-Learning and Epsilon-Greedy Exploration | [52a99e3](https://github.com/adoraeden/ARENA/commit/52a99e3cd29f7987d2aa942a584810d4aff18bdc) | `src/arena/intelligence/reinforcement_learning.py`; `tests/test_reinforcement_learning.py` |
| M86 | Phase 8 — Integrate Tabular Q-Learning with Fixed-Step Simulation Episodes | [57d62f3](https://github.com/adoraeden/ARENA/commit/57d62f3468de01b2077986f042fef8b4356a9282) | `scripts/analyze_q_learning_experiment.py`; `scripts/run_q_learning_experiment.py`; `src/arena/experiments/q_learning_experiment.py`; `tests/test_q_learning_experiment.py` |

**M82 note:** the commit changes seven diagnostic/analysis scripts and three runner scripts. The compact table groups these by role to remain readable; the linked commit contains the authoritative full file list.

## Coverage update and remaining work

- Patch-level changed-file mapping has now been verified for milestone-labelled commits M07–M45, M47–M48 and M50–M86.
- M46 and M49 remain milestone-provenance gaps; continuity establishes their scope, but no corresponding milestone-labelled commit was found in the searches performed.
- M01–M06 remain unresolved as numbered milestones. Early foundational commits have been recovered separately; they are not assigned invented milestone numbers.
- The original M07–M30 rows have also been fetched and checked against their corresponding commit metadata during this pass.
- The map records commit patch scope, not test execution, current runtime call order, or experimental artifact provenance.
- The exact full file list for M82 is available from its linked commit; the grouped description above is not a substitute for that metadata.
