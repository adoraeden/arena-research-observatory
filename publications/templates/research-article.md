# [Research title]

> **Publication ID:** ARENA-RP-NN  
> **Version:** 0.1-draft  
> **Status:** Draft  
> **Prepared:** YYYY-MM-DD  
> **Related experiment records:** [ARENA record IDs]  
> **Related ARENA milestones:** [Phase/Milestone IDs]  
> **Source revision:** [commit SHA or qualified range]  
> **Release type:** [working draft / Observatory technical report / preprint / repository release / peer-reviewed publication]  
> **Run IDs:** [stable run identifiers, where available]

## Abstract

[State the research question, approach, principal measured result and most important limitation. Avoid unsupported generalisation.]

## 1. Research question and motivation

### Research question

[One clear, answerable question.]

### Motivation

[Why this question matters to ARENA and to the relevant research area.]

### Scope

[What this investigation includes and explicitly excludes.]

## 2. Background and related work

[Explain the relevant concepts and cite verifiable primary literature. Distinguish published methods from ARENA-specific implementation choices.]

## 3. System and implementation

### ARENA components

[Describe the relevant subsystems and their roles.]

### Implementation revision

- Repository:
- Commit:
- Relevant source files:
- Relevant tests:
- Implementation caveats:
- Experiment/run ID(s):
- Run source commit(s):
- Working-tree state at execution (`clean` / `dirty` / `unknown`):
- Dirty-tree diff/patch reference, if applicable:

[Do not claim a run used the implementation revision above unless run provenance supports it. Distinguish the revision inspected for the manuscript from the revision that actually generated each run.]

## 4. Methods

### Experimental design

[Describe the design and comparison conditions.]

### Environment and configuration

| Parameter | Value | Source / verification |
|---|---|---|
| Environment | | |
| Agent/population configuration | | |
| Episode or run duration | | |
| Time step | | |
| Model/algorithm | | |
| Training settings | | |
| Evaluation settings | | |

### Data, seeds and sampling

[Dataset construction, sample counts, seed list and the role of each seed, split strategy, scenario families and exclusions. Identify input dataset/checkpoint versions and hashes where available.]

### Metrics

| Metric | Operational definition | Unit / aggregation |
|---|---|---|
| | | |

### Procedure

[Ordered procedure sufficient for another researcher to understand and attempt the experiment. Include the exact invocation command, working directory, relevant environment variables, execution order and stopping criteria.]

### Run-level provenance

| Field | Recorded value | Evidence / location | Qualification |
|---|---|---|---|
| Experiment/run ID | | | |
| Repository and source commit | | | |
| Working-tree state (`clean` / `dirty` / `unknown`) | | | |
| Dirty-tree diff/patch reference | | | |
| Exact command and arguments | | | |
| Working directory / relevant environment | | | |
| Runtime version | | | |
| OS / platform | | | |
| Dependency versions / lockfile | | | |
| Configuration file or configuration values | | | |
| Seeds and seed roles | | | |
| Input dataset/checkpoint IDs and hashes | | | |
| Output manifest and output hashes | | | |
| Execution date/time and timezone | | | |

[Use `unknown`, `not recorded` or `not applicable` for unavailable fields. Do not reconstruct historical run details by assumption.]

## 5. Results

[Report observations before interpreting them.]

### Primary results

[Tables and figures with sample sizes, units and uncertainty definitions.]

### Secondary and diagnostic results

[Additional metrics, per-seed results, failure cases and diagnostics.]

## 6. Analysis and interpretation

[Interpret the observations in relation to the research question. Separate direct observations, derived quantities and hypotheses. Consider alternative explanations.]

## 7. Limitations and threats to validity

### Internal validity

[Confounds, implementation and measurement risks.]

### Construct validity

[Whether metrics represent the concepts being discussed.]

### External validity

[Limits on generalisation to other tasks, environments, populations or architectures.]

### Statistical limitations

[Sample size, dependence, uncertainty and inferential limits.]

### Provenance and reproducibility limitations

[Missing hashes, uncertain source/run linkage, missing artifacts, absent independent reruns.]

## 8. Reproducibility and artifact availability

| Artifact | Identifier / relative path | Size (bytes) | SHA-256 | Availability / access | Provenance confidence |
|---|---|---:|---|---|---|
| Source revision / patch | | | | | |
| Configuration / manifest | | | | | |
| Dataset / inputs | | | | | |
| Checkpoint / model state | | | | | |
| Raw machine-readable outputs | | | | | |
| Analysis code / derived data | | | | | |
| Figures / supplementary files | | | | |

- Reproducibility level:
- Environment and dependency versions:
- Exact execution command and working directory:
- Source working-tree state and dirty diff reference, if applicable:
- Test/validation commands and outcomes (separate from experiment results):
- Deviations from the documented procedure:
- Access restrictions:

## 9. Conclusion

[Answer the research question only to the extent supported by the evidence. State what the work does not establish.]

## 10. Future work

[Specific experiments that would reduce the most important uncertainties.]

## References

[Verified bibliographic references only.]

## Supplementary material

[Optional configuration manifests, extended tables, derivations, logs and additional figures.]

---

## Author's evidence notes (remove or retain as an appendix)

| Claim | Claim type (observed / derived / interpreted / hypothesised) | Supporting record/artifact | Verification state | Qualification |
|---|---|---|---|---|
| | | | | |

## Release and version record

- Release type:
- Canonical release location:
- Release date:
- Immutable archive/tag/commit identifier:
- Archive checksum, where applicable:
- Supersedes / corrected by:

## Revision history

| Version | Date | Change | Evidence impact |
|---|---|---|---|
| 0.1-draft | YYYY-MM-DD | Initial manuscript structure | Not yet reviewed |
