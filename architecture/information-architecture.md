# Information Architecture

## 1. Product definition

The ARENA Research Observatory is the public-facing research archive and exploration interface for the ARENA project. It helps a reader move from a broad research area to a specific question, investigation, experiment record, execution evidence, analysis, finding and publication.

It must answer four questions clearly:

1. **What was investigated?** Research question, scope, domain and motivation.
2. **How was it investigated?** System, method, configuration, datasets, seeds, controls and procedure.
3. **What was observed?** Results, figures, analysis and evidence links.
4. **How strongly can the result be trusted?** Provenance, reproducibility, limitations and outstanding gaps.

The Observatory documents the engine; it does not replace the ARENA engine, execute experiments, control simulations or claim to be a peer-reviewed journal.

## 2. Primary audiences and tasks

| Audience | Main task | Information they need |
|---|---|---|
| First-time visitor | Understand what ARENA studies and where to begin. | Research purpose, a plain-language overview, current research strands and a clear route into the archive. |
| Research reader | Find work on a method, question or system. | Search, domain taxonomy, related investigations, publications and relevant terminology. |
| Technical reader | Inspect how an investigation was implemented and evaluated. | Source references, system descriptions, configuration, seeds, tests, run records, machine-readable results and analysis. |
| Reviewer / critical reader | Decide whether a claim is supported. | Claim-to-evidence links, limitations, provenance confidence, reproducibility level and artifact access. |
| Maintainer / author | Add or revise a record without breaking lineage. | Structured content metadata, stable IDs, schemas, cross-link rules and review workflow. |

## 3. Primary navigation

Use a restrained global navigation with six destinations and persistent global search:

| Navigation item | Purpose | Primary route |
|---|---|---|
| Home | Introduce ARENA research and surface a small number of meaningful entry points. | / |
| Explore Research | Browse research areas, questions, investigations and system topics. | /research |
| Research Publications | Browse formal outputs and manuscript candidates with their actual release status. | /publications |
| Experiment Archive | Inspect experiment records, methods, configurations, runs and artifacts. | /experiments |
| Discoveries & Evaluation | Explore evidence-backed findings, comparisons, interpretation and limitations. | /findings |
| About | Explain the engine/Observatory distinction, research principles, roadmap and citation guidance. | /about |

Global search is available from the header and has its own results route or command dialog. The navigation should not grow into a long menu of every content type; secondary material is reached through contextual links and page-level navigation.

## 4. Site map and URL model

    /
    ├── research/
    │   ├── areas/[areaSlug]/
    │   ├── questions/[questionSlug]/
    │   └── systems/[systemSlug]/
    ├── publications/
    │   └── [publicationId]/
    ├── experiments/
    │   └── [recordId]/
    │       └── runs/[runId]/       (only when a distinct run record exists)
    ├── findings/
    │   └── [findingId]/
    ├── search/
    └── about/
        ├── methodology/
        ├── reproducibility/
        └── roadmap/

The route names are proposed stable URL patterns, not a claim that these pages or records already exist. Use stable human-readable slugs for navigation and stable record IDs for research identity. Never use a mutable title as the only identifier.

A run-specific URL must not be generated simply because a report mentions several seeds. It is created only when the run itself has a separately identified record and evidence bundle.

## 5. Page specifications

### 5.1 Home

**Job:** Explain the research purpose in seconds and get a reader to a meaningful next page.

Recommended sequence:

1. **Editorial hero:** one clear statement of ARENA's research focus, a short explanation and two direct paths: Explore Research and Browse Experiments.
2. **Research in focus:** one featured question or investigation with its actual evidence status.
3. **Research areas:** a small set of navigable domains, labelled according to the evidence actually present.
4. **Recent research records:** a short chronological list with dates only when verified.
5. **Evidence and open questions:** carefully qualified observations drawn from verified experiment records only after review; omit this feature or use it to surface open research questions until standalone finding records have been curated.
6. **Publication shelf:** candidate and released work distinguished by publication status.
7. **Research principles:** a concise link to methods, provenance and reproducibility standards.

Do not put unverified totals, live population counters, fabricated "latest discoveries", benchmark leaderboards or decorative KPI cards on the homepage. A featured simulation visual must be labelled as an illustration or identified artifact; do not imply it is a live experiment.

### 5.2 Explore Research

**Job:** Help readers browse by what is being studied rather than requiring knowledge of milestone numbers.

The page contains:

- a short introduction to the research taxonomy;
- research-area groupings;
- question-led entry points;
- links to relevant investigations and system descriptions;
- filters for method, phase, evidence state and publication relationship where values exist;
- contextual notes when a domain has implementation records but no standalone experiment or publication.

Do not present every roadmap phase as an active research stream. Planned roadmap work must be explicitly marked planned; available Phase 8 research records should be visibly distinguished from broader system/milestone inventory entries.

### 5.3 Research-area page

Explain a topic as a coherent body of work. Include a plain-language overview, relevant system components, questions investigated, linked experiment records, findings, publications and open questions. Clearly label whether the page describes implemented system capability, an executed experiment, a proposed research direction or a mixture.

### 5.4 Research-question page

Provide a stable home for one research question across multiple investigations. Include the question, motivation, scope, hypotheses if actually stated, relevant methods, linked investigations, evidence supporting or failing to support the question, and unresolved follow-up work. A question page does not declare that the question has been answered merely because related milestones exist.

### 5.5 Experiment Archive index

Make experiment records discoverable and comparable without flattening different methods into one leaderboard.

Each result row should expose:

- record ID and title;
- research question or short purpose;
- method / learning paradigm;
- relevant Phase and milestone range;
- execution/evidence state;
- reproducibility level where assessed;
- linked publication candidate, if one exists.

Recommended filters: research area, method, ARENA phase, experiment/evidence state and reproducibility level. Use only values present in the content records. Search and filters must combine predictably and be shareable through URL query parameters where practical.

### 5.6 Experiment record detail

Let readers inspect one investigation end to end.

Recommended content order:

1. Record identity and scope.
2. Research question and motivation.
3. Short result summary with qualifications.
4. System and implementation references.
5. Experimental design and procedure.
6. Configuration, seeds, data and evaluation metrics.
7. Results and analysis.
8. Run-level provenance and artifact availability.
9. Validation/test record, separate from experiment results.
10. Limitations and threats to validity.
11. Reproducibility assessment.
12. Related questions, findings, records and publications.

The page must support an important distinction: the record describes an investigation; each separately identified execution is a run. For historical experiments where a full run manifest is unavailable, display the gap explicitly. Never manufacture a run ID or claim that a source commit generated an output when that linkage is not evidenced.

### 5.7 Run detail

Describe one specific execution, not a summary of several runs. Only create this page when a run has a stable identifier and enough evidence to describe it. Include source revision, working-tree state, exact command, environment, dependencies, configuration, seed roles, input identities, output manifest, hashes, timestamp and deviations to the degree known. Unknown values remain unknown.

### 5.8 Research Publications index

Let readers discover formal outputs while understanding their release and evidence status.

Use a readable editorial list rather than a wall of equal-sized product cards. Each entry shows title, stable publication ID, summary, research scope, publication status, reproducibility level and release type/location only when applicable.

A candidate or draft must never look like a released paper. The first release should include the three currently registered candidates with their exact qualifications, not invented manuscript PDFs or DOI links.

### 5.9 Publication detail

Present the research as a carefully structured article.

Use an article reading layout with a narrow text measure, clear section hierarchy, citations, equation/figure support, an in-page contents navigator and a persistent evidence/provenance section. Include abstract, question, background, system, methods, results, analysis, limitations, reproducibility, artifact availability, conclusion and references as appropriate to the manuscript type.

Display release type and version history. An internal draft, repository commit, Observatory technical report, preprint and peer-reviewed article are different states and must be named correctly.

### 5.10 Discoveries & Evaluation index

Surface what the evidence currently supports and where important uncertainty remains. This is not a "winner" board. Organise findings by research question, method, evidence type and status. Show the difference between directly observed results, derived metrics, interpretations, hypotheses and unverified historical notes. A finding can be qualified, inconclusive or contradicted; the page should not only highlight positive results.

### 5.11 Finding detail

Make an individual claim inspectable. Include the claim in exact bounded language, claim type, evidence records and artifact links, calculation/analysis method, scope of the result, alternative explanations, uncertainty, limitations and related publications. Each quantitative finding should point to the metric definition, unit, sample size and underlying records.

### 5.12 About

Explain:
- what ARENA is and what the Research Observatory is;
- why the 2D world is an experimental visualisation rather than the research objective;
- the research scope and current roadmap;
- evidence, claim and reproducibility principles;
- citation and artifact-access guidance;
- how corrections and publication versions are handled.

## 6. Research content model

Keep these objects distinct. They form the conceptual backbone of the application.

| Entity | Meaning | Key relationships |
|---|---|---|
| Research area | A broad subject grouping. | Contains research questions, systems and investigations. |
| Research question | A specific answerable question. | Belongs to one or more areas; is examined by investigations; may be addressed by findings and publications. |
| Investigation | A coherent study or research strand. | Addresses a question; has experiment records, methods and analyses. |
| Experiment record | The durable record of an experiment design or investigation. | References source revisions, methods, configurations, run records, evidence and related publications. |
| Run / execution | One particular execution of an experiment. | Belongs to an experiment record; has its own source state, command, environment, seeds, inputs and outputs. |
| Configuration | Recorded parameter values for an investigation or run. | Referenced by experiment records and/or runs. |
| Dataset / input | Data used to construct, train or evaluate a method. | Referenced by a run and linked to identity, version and hash metadata where known. |
| Checkpoint / model artifact | A saved model, policy or state artifact. | Produced by or used in a run; linked by path, hash and provenance confidence. |
| Evidence artifact | A raw output, report, figure, log or other supporting item. | Supports records, analyses and findings. |
| Analysis | A defined calculation or interpretation applied to evidence. | Consumes identified outputs and produces derived results/figures. |
| Finding / claim | A bounded statement supported by evidence. | Links to evidence, analysis, questions and publications. |
| Publication | A formal research output with version and release lifecycle. | Curates questions, experiment records, findings, methods and artifacts. |
| Source reference | A repository commit, file, test or code location. | Linked to system components, experiment records and runs with explicit confidence. |
| Milestone | A project-history unit in the ARENA roadmap. | Links to source changes and system evolution; it is not itself a research result. |

### 6.1 Core relationship flow

    Research area
      → Research question
        → Investigation
          → Experiment record
            → Execution run
              → Configuration, seeds, datasets and checkpoints
              → Raw outputs and artifacts
                → Analysis
                  → Finding / claim
                    → Publication

Source references and ARENA milestones connect to the relevant system, experiment record or run. This is a content relationship model, not an assertion that every existing record already has every linked object.

### 6.2 Do not collapse status dimensions

The interface must avoid one broad status label that attempts to express implementation, testing, experiment execution, reproducibility and publication simultaneously.

Keep the following independent:

- **Implementation:** planned or implemented.
- **Test evidence:** tests present, tests executed with a recorded outcome, or not established.
- **Experiment evidence:** planned, executed, evidence reconciled, or not established.
- **Reproducibility:** R0–R5 using the definitions in the Phase 8 reproducibility audit.
- **Publication lifecycle:** candidate, evidence gathering, draftable, in preparation, under review, published or withdrawn.
- **Claim type:** directly observed, derived, interpreted, hypothesised or unverified.

A single investigation can be implemented, have tests present, have an executed historical run, remain at R1 and feed a draftable preliminary publication. These facts are compatible.

### 6.3 Initial corpus taxonomy

The first release should be honest about the difference between evidence-backed experiment strands and the broader ARENA system map.

**Current Phase 8 experiment strands represented by existing evidence records:**

- Supervised numerical function approximation — M79–M81.
- Imitation learning: dataset/training — M82.
- Imitation policy simulation evaluation — M83.
- Tabular reinforcement learning — M84–M86.

These can be grouped under a broader Learning Systems area, but their methods and evidence must remain distinct.

The broader system inventory can provide navigable context for simulation, agents and decision-making, resources, artificial-life lifecycle, evolutionary foundations and neuroevolution. These system/milestone pages must not be presented as standalone experiments or publications unless their own evidence records support that status.

No standalone Finding records are currently established by the publication/evidence register. The Findings & Evaluation area should initially show only claims that have been explicitly curated from evidence. Until then, it should use a transparent introductory/empty state and route readers to the existing experiment records; it must not promote every result paragraph into a separate formal finding.

## 7. Cross-linking and discovery rules

Every detail page should expose a compact "Related research" section. Links should be evidence-driven:

- question ↔ investigations;
- investigation ↔ experiment records;
- experiment record ↔ runs, source, tests, artifacts and analyses;
- finding ↔ supporting records and calculations;
- publication ↔ questions, findings, records and version history;
- milestone ↔ source changes and system components.

Avoid links that merely match a keyword. Each relationship should have a stated meaning such as "evaluates", "uses", "implements", "supports", "qualifies" or "extends".

## 8. Search and filtering

The first version needs global search across titles, IDs, summaries, keywords, research areas, methods and body text. Search results should show the content type and status so that an experiment record is not mistaken for a publication.

Filters should be facets over structured metadata rather than hand-written page-specific controls. Preserve selected filters in query parameters. Provide:
- an empty-state explanation;
- a clear-all action;
- result count only when it is computed from the actual index;
- keyboard-accessible controls;
- a useful result summary for screen readers.

A static build-time search index is sufficient for the current corpus. A hosted search service should be reconsidered only if corpus size, query quality or usage demonstrates a need.

## 9. Content governance

- Stable IDs are permanent; titles and summaries can change.
- Metadata and content must be schema-validated during the build.
- Referenced IDs must resolve, or the build should report a useful error.
- Missing values are explicit (unknown, not recorded, not applicable); they are not silently omitted when material.
- Experiment results and historical evidence are not edited merely to make the interface look complete.
- Corrections must preserve the prior released version and show what changed.
- Do not expose private checkpoints, secrets, ignored local paths or restricted artifacts in public pages.
- A figure must link to its data or evidence record where available and include a caption and provenance note.

## 10. Core reader journeys

**New visitor:** Home → Explore Research → research area → question/investigation → experiment record → evidence and limitations.

**Technical reader:** Experiment Archive → filter by method/phase → experiment record → source references → run/provenance and artifacts → related publications.

**Publication reader:** Research Publications → publication detail → methods/results → linked experiment records → evidence and version history.

**Critical reader:** Finding → exact bounded claim → supporting evidence and analysis → alternative explanations and limitations → publication, if any.

**Contributor:** Existing experiment evidence → structured metadata/relationship check → reviewed content change → build/link validation → release.

These journeys are the acceptance paths for navigation and end-to-end testing in R1.

## 11. First-release scope

**Include:** home, research index, publication index/detail, experiment archive/detail, finding index/detail, about, global search, related-content links, responsive navigation and accessible figures/tables.

**Defer:** user accounts, social features, comments, admin CMS, live simulation streaming, running experiments from the browser, public leaderboard rankings, a graph database, interactive 3D world and AI chat over the archive.

The first release should prove the archive's reading and evidence model before it adds live or personalised features.
