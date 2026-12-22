# Research Publication Standards

## 1. Purpose and scope

These standards govern research articles, technical reports, experiment notes and other formal outputs published through ARENA's Research Observatory.

The Observatory must make it possible for a reader to understand what was investigated, how it was investigated, what was observed, what the evidence supports, what remains uncertain, and how the work could be checked or repeated.

A milestone completion, passing test suite, successful training run, attractive visualisation or internally consistent report is not by itself evidence of a publishable scientific finding.

## 2. Publication record identity

Every candidate receives a stable identifier before manuscript drafting.

Current namespace: `ARENA-RP-NN` (for example, `ARENA-RP-01`).

An identifier remains stable if the working title changes. A substantially different research question or independent investigation should receive a new record rather than silently reusing an existing identity.

Every manuscript must identify:
- stable publication ID and version;
- working or final title;
- authorship and contribution statement;
- status (candidate, evidence gathering, draftable, in preparation, under review, published, or withdrawn);
- related ARENA phases, milestones and experiment record IDs;
- date of preparation and revision history.

Do not assign authorship, affiliations, publication dates, DOI values or external review status without confirmation.

## 3. Required manuscript structure

A full research article should normally contain:

1. **Title and abstract** — concise statement of question, method, principal measured result and key limitation.
2. **Research question and motivation** — what is being investigated and why it matters.
3. **Background and related work** — relevant concepts and prior work, with verifiable citations.
4. **System and implementation** — the ARENA components, relevant source revision, architecture and implementation details needed to understand the experiment.
5. **Methods** — design, variables, controls, datasets, sampling, seeds, configurations, procedures and evaluation metrics.
6. **Results** — observations with units, sample sizes, aggregation method and uncertainty where available.
7. **Analysis and interpretation** — what the observations mean, alternative explanations and how strongly the evidence supports the interpretation.
8. **Limitations and threats to validity** — internal, construct, external and statistical limitations.
9. **Reproducibility and artifact availability** — code revision, configuration, data/checkpoints, output manifests, commands/environment and access restrictions.
10. **Conclusion** — answer the research question proportionately; do not introduce unsupported claims.
11. **References** — complete, traceable bibliographic details.
12. **Appendices or supplementary material** — extended tables, configuration manifests, derivations and additional figures as needed.

Short technical notes may omit sections only when the reason is clear and the missing material is not necessary to interpret the claims.

## 4. Evidence and claim discipline

Every substantive empirical claim must be traceable to one or more experiment records, source references, output artifacts or analysis procedures.

Use precise verbs:
- **Implemented** means relevant code exists.
- **Tested** means a stated test or validation procedure was executed; identify its scope and result.
- **Executed** means the experiment or procedure was run.
- **Measured** means a metric was calculated from identified observations.
- **Reconciled** means specified reports or derived values were checked for internal consistency.
- **Reproduced** means a separate execution recreated the result under a documented procedure.
- **Replicated** means an independent investigation tested the finding, ideally with meaningful methodological independence.

Never use these terms interchangeably.

Claims should be labelled in the working manuscript as:
- **Directly observed:** present in a verified output or execution record.
- **Derived:** calculated from identified observations using a stated method.
- **Interpreted:** an explanation or inference based on the results.
- **Hypothesised:** a plausible explanation not yet tested.
- **Unverified:** reported in historical notes but not independently checked in the current review.

Do not convert correlation, a temporal trend, a single-seed result or an internal consistency check into a causal or general performance claim. Do not claim statistical significance without an appropriate, documented analysis; do not claim causality without a design that supports causal inference; and do not claim generalisation beyond the evaluated tasks, data, seeds, scenario families and conditions. Where inferential comparisons are appropriate, report the effect estimate, uncertainty interval, test, assumptions and unit of analysis rather than relying on a significance label alone.

## 5. Experimental method reporting

Report, where applicable:
- research question and hypotheses;
- independent, dependent and controlled variables;
- baseline and comparison conditions;
- sample size at every relevant level (episodes, runs, seeds, agents, subjects or data points);
- random seeds and seed-handling policy;
- training/evaluation split and any scenario-family separation;
- environment and simulation parameters;
- model architecture and parameter count;
- optimiser, loss, learning rate, schedule and training duration;
- checkpoint selection and evaluation policy;
- missing data, exclusions, failed runs and stopping criteria;
- metric definitions and aggregation procedure.

If a field does not apply or is unavailable, say so. Do not silently omit a field that materially affects interpretation.

## 6. Statistical and visual reporting

- Show individual observations or distributions where feasible, not only a single aggregate.
- State whether uncertainty is standard deviation, standard error, confidence interval or another quantity.
- Identify the unit of analysis; do not treat correlated episodes as independent seeds.
- Avoid claims of statistical significance unless an appropriate test and assumptions are documented.
- Distinguish exploratory analysis from confirmatory testing.
- Label axes, units, sample sizes and aggregation windows.
- Preserve the data and code used to generate figures where possible.
- Do not crop, transform or select visualisations in a way that materially misrepresents the result.

For small samples, emphasise descriptive results and uncertainty rather than overstating inferential strength.

## 7. Reproducibility and provenance

Each publication should link to the strongest available run-level provenance record. For every material run, record the following where applicable; when a value cannot be recovered, mark it explicitly as `unknown`, `not recorded` or `not applicable` rather than inferring it:
- stable experiment/run ID and the related experiment record(s);
- repository identity, exact source commit and source branch/ref;
- working-tree state at execution (`clean`, `dirty` or `unknown`); if dirty, preserve or reference the relevant diff/patch where available;
- exact command, working directory and any material environment variables or invocation arguments;
- runtime and platform details (at minimum language/runtime version and operating system/platform);
- dependency versions or a lockfile/environment snapshot;
- configuration file or fully recorded configuration values;
- all random seeds and their roles;
- dataset/input and checkpoint identities, paths and hashes where available;
- raw or machine-readable output paths, byte sizes and hashes where available;
- analysis scripts, analysis revision and generated figures;
- test commands and outcomes, recorded separately from experiment execution and results;
- execution timestamps and known deviations between the described method and the actual run.

A manifest should connect these fields to the same run. A source commit alone does not identify a dirty working tree, and a list of seeds alone does not identify how the random generators were initialised or used.

A source commit proves what code was committed, not that a particular output was generated by that code. A timestamp or filename alone is not definitive run provenance.

Use the Observatory reproducibility levels defined in the Phase 8 reproducibility audit where relevant. State the achieved level and the evidence supporting it; do not award a level by assumption.

## 8. Limitations and threats to validity

Discuss limitations that affect the strength or scope of the conclusion, including:
- small numbers of seeds or runs;
- narrow synthetic tasks or scenario families;
- train/evaluation leakage or related scenario templates;
- incomplete baselines;
- active exploration during evaluation;
- checkpoint provenance uncertainty;
- metric dependence or reward-function design;
- missing raw artifacts;
- untested configurations or model variants;
- environment-specific behaviour;
- unexecuted tests or unverified claims.

Limitations belong beside the relevant findings, not hidden in a generic disclaimer at the end.

## 9. Citations and related work

Use primary sources for algorithms, methods, datasets and factual claims wherever practical. Verify bibliographic metadata and links. Cite software, datasets and external tools when they materially affect the work.

Never fabricate references, DOIs, page numbers, quotations or author details. Separate external literature from ARENA's own implementation and experiment records.

## 10. Publication status and release

A manuscript may be labelled **Published** only after a stable public release exists and the register records its location and release date.

Internal drafts, repository commits, competition submissions, preprints and peer-reviewed publications are different release types and must be described accurately.

Before release:
- complete the review checklist and resolve all critical blockers;
- verify every link and citation;
- confirm figures and tables match the underlying outputs;
- check that no private data, secrets or restricted artifacts are exposed;
- state artifact access conditions and identify unavailable/restricted artifacts;
- record the release type (for example, Observatory technical report, preprint, repository release or peer-reviewed publication), version, release date and canonical location;
- preserve an immutable snapshot of each released version, with a stable repository tag/commit or an external archive identifier and checksum where applicable;
- record the change history and update the publication register.

A preprint or repository release must not be described as peer-reviewed. A manuscript marked Published must point to a stable release record; an editable working copy or an internal PR is not a release.

## 11. Corrections and versioning

Do not silently rewrite a released result. Publish a correction or new version with:
- affected section/claim;
- reason for change;
- old and corrected values or wording;
- evidence supporting the correction;
- impact on conclusions;
- date and version.

Retain every released version as an immutable, retrievable snapshot. The current version may supersede an earlier one, but must not overwrite or make the earlier record untraceable. Link corrections and later versions to the versions they amend or supersede.

## 12. ARENA-specific guardrails

ARENA is a research engine with a 2D world as an experimental visualisation, not merely a game. Publications should focus on the stated research question and the actual measured behaviour.

Do not imply that:
- synthetic function approximation demonstrates general intelligence;
- teacher agreement proves autonomous task competence;
- training reward trends prove a learned policy is effective;
- survival in a short episode proves robust survival;
- one scenario family establishes generalisation;
- a passing test suite validates scientific hypotheses;
- a recovered and reconciled output is an independently reproduced experiment.

The Observatory should make the evidence inspectable, including inconvenient results and unresolved questions.
