# Research Publication Review Checklist

Use this checklist before a manuscript moves from draft to release. Mark each item **Pass**, **Needs work**, **Not applicable**, or **Unverified**. A manuscript must not be released while a critical evidence, provenance, integrity or privacy issue remains unresolved.

## A. Research question and scope

- [ ] The research question is explicit, focused and answerable.
- [ ] The manuscript states what is in scope and out of scope.
- [ ] The title and abstract do not imply broader findings than the study supports.
- [ ] The contribution is distinguished from existing ARENA implementation work and prior literature.
- [ ] The manuscript does not present a milestone as a research finding merely because it was completed.

## B. Methods and implementation

- [ ] The relevant ARENA phase, milestones and source files are identified.
- [ ] The source commit is recorded, or uncertainty about the source revision is explicit.
- [ ] The manuscript distinguishes the source revision inspected from the revision that generated each run.
- [ ] Run IDs and run-to-record links are recorded where available.
- [ ] Working-tree state at execution (`clean`, `dirty` or `unknown`) is recorded; dirty-tree diffs are referenced where available.
- [ ] Exact commands, arguments, working directory and material environment settings are recorded, or their absence is explicit.
- [ ] Runtime/platform and dependency versions or an environment lockfile are identified, or their absence is explicit.
- [ ] The experiment design and comparison conditions are described.
- [ ] Configuration values, seeds, sample counts and stopping criteria are reported.
- [ ] Dataset construction, splits and scenario-family relationships are explained.
- [ ] Model/algorithm details and training/evaluation procedures are sufficiently specified.
- [ ] Metrics have operational definitions, units and aggregation rules.
- [ ] Tests are described with their actual execution scope; source presence is not described as a test run.

## C. Results and analysis

- [ ] Every reported number can be traced to an identified output or calculation.
- [ ] Tables, figures and prose agree with the underlying machine-readable data.
- [ ] Sample sizes and units of analysis are stated.
- [ ] Uncertainty measures are named and correctly interpreted.
- [ ] Per-seed or per-run variation is reported where available.
- [ ] Training metrics are distinguished from evaluation metrics.
- [ ] Teacher agreement is distinguished from task performance.
- [ ] Exploratory trends are not presented as causal effects.
- [ ] Statistical significance is claimed only when a suitable analysis, assumptions and unit of analysis support it.
- [ ] Causal claims are supported by a design that permits causal inference.
- [ ] Generalisation claims do not exceed the evaluated data, tasks, seeds, scenario families or conditions.
- [ ] Effect estimates and uncertainty are reported where inferential comparisons are appropriate.
- [ ] Failed runs, exclusions and contradictory results are not hidden.

## D. Evidence and provenance

- [ ] All material claims link to an experiment record or primary evidence.
- [ ] Source, dataset, checkpoint, configuration and output identities are recorded where available.
- [ ] Hashes and byte sizes are provided for important input/output artifacts where feasible.
- [ ] The artifact manifest identifies relative paths, availability/access conditions and provenance confidence.
- [ ] Dataset/checkpoint identities and hashes are distinguished from output identities and hashes.
- [ ] Test commands/results are recorded separately from experiment commands/results.
- [ ] A timestamp or filename is not treated as proof of source/run identity.
- [ ] Recovered local or ignored outputs are labelled as such.
- [ ] Internal numerical reconciliation is not described as independent reproduction.
- [ ] Reproducibility level is stated with supporting evidence.
- [ ] Missing artifacts and provenance gaps are visible to readers.

## E. Interpretation and limitations

- [ ] Direct observations are separated from derived metrics and interpretations.
- [ ] Alternative explanations are considered.
- [ ] Internal, construct, external and statistical validity threats are discussed.
- [ ] Generalisation claims are limited to the evaluated tasks, seeds and scenario families.
- [ ] Reward/fitness definitions and metric dependencies are considered.
- [ ] Active exploration, checkpoint selection and evaluation-policy details are disclosed where relevant.
- [ ] Conclusions answer the stated research question without overclaiming.
- [ ] Future work addresses specific unresolved uncertainties.

## F. Citations, artifacts and presentation

- [ ] External references are real, relevant and bibliographically verified.
- [ ] Software, datasets and methods are cited where appropriate.
- [ ] No DOI, author, quotation, page number or source is invented.
- [ ] Figures have readable labels, units, captions and sample sizes.
- [ ] Figures are faithful to the underlying data and analysis.
- [ ] Artifact links resolve and access restrictions are stated.
- [ ] No secrets, private data or restricted files are exposed.
- [ ] The publication ID, version, status, release type and revision history are present.
- [ ] A released version has a stable canonical location and an immutable, retrievable snapshot (tag/commit or archive identifier and checksum where applicable).
- [ ] Corrections and later versions retain links to prior released versions.
- [ ] A preprint, repository release or technical report is not mislabelled as peer-reviewed.

## G. Release decision

**Critical blockers**

[List unresolved issues that prevent release.]

**Required revisions**

[List changes required before another review.]

**Accepted limitations**

[List limitations that remain but are adequately disclosed.]

**Decision**

- [ ] Approve for release
- [ ] Approve after specified minor corrections
- [ ] Revise and resubmit for review
- [ ] Do not publish in current form

**Reviewer / role:**  
**Review date:**  
**Manuscript version:**  
**Evidence records reviewed:**  

## Severity guidance

- **Critical:** fabricated or untraceable result; material data inconsistency; misleading claim; unresolved privacy/security issue; false provenance or reproduction statement.
- **Major:** missing method detail, important baseline, key artifact or limitation that materially affects interpretation.
- **Minor:** clarity, formatting, non-material metadata or link issues.

A manuscript with a critical issue cannot be approved. Major issues normally require revision and another review. Minor issues may be corrected before release with the corrections recorded.
