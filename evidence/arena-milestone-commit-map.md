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
