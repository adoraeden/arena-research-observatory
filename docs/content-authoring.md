# Research and Documentation Authoring Guide

This guide defines where content belongs and how to write, link, render and review it. It applies to reader-facing research material and the Observatory's own technical documentation.

## 1. Choose the canonical home

| Content | Canonical location | What belongs there |
|---|---|---|
| Scientific explanations | `research/` | Research history, conceptual guides, mathematical foundations, methods and domain explanations. |
| Evidence and provenance | `evidence/` | Experiment records, source maps, milestone catalogues, audits, artifact manifests and reproducibility assessments. |
| Publication workflow | `publications/` | Candidate register, manuscript standards, templates, review checklists and released manuscripts. |
| Observatory engineering | `docs/` | Contributor guidance, content-authoring rules, repository organization, maintenance and release procedures. |
| Product and technical blueprint | `docs/architecture/` | Information architecture, technical design, visual system, reference research and visualization specifications. |
| Application implementation | `app/` | Routes, components, content registries and presentation logic. |

Do not duplicate a canonical record merely to make it appear in another section. Link to it instead. If a document must be moved, update every inbound link, route loader, registry and navigation index in the same reviewed change.

## 2. Preserve the evidence hierarchy

Use these distinctions consistently:

- **Planned** — proposed, designed or on the roadmap; not implemented.
- **Implemented** — relevant source code exists; this does not imply that it has been tested.
- **Tested** — a stated automated or manual check was actually run; record its scope and outcome.
- **Experimentally evaluated** — a specific experiment execution produced results that are recorded.
- **Evidence-reconciled** — specified source records, outputs and summaries were checked for consistency to the stated extent.
- **Reproduced** — an independent or explicitly documented repeat execution was completed under stated conditions.
- **Published** — a formal output was released with a stable reference.

An experiment record, an execution run, a test run, an observation, an interpretation, a hypothesis, a finding and a publication are different things. Do not collapse them into one status or imply that one establishes another.

When a detail is unknown, say **not recorded**, **not available**, **not independently established** or **not verified**, whichever accurately describes the gap. Never fill a historical gap by inference from adjacent milestones.

## 3. Write for two reading depths

A reader should be able to understand the central idea before encountering dense notation or implementation detail.

For a substantial research topic, use this progression where appropriate:

1. **Question and intuition** — what problem or mechanism is being discussed, in plain language.
2. **Concrete example** — a small worked example with units and assumptions.
3. **Formal definition** — notation, equation, variable definitions and edge cases.
4. **Implementation mapping** — source revision and the code path that implements the method.
5. **Evidence mapping** — the experiment record, tests or measurements that support the specific claim.
6. **Limitations** — what the explanation or evidence does not establish.

Keep beginner explanations accurate. Simplification must not change the algorithm, hide an assumption or turn an illustrative example into an empirical result.

## 4. Mathematical notation

The website renders mathematics from Markdown using remark-math and KaTeX. Use dollar delimiters so the source also renders on GitHub:

- Inline: `$E_t / E_{\\max}$`
- Display:

```markdown
$$
Q_{t+\\Delta t}=\\min(Q_{\\max}, Q_t+\\rho\\Delta t)
$$
```

Define every symbol close to its first important use. State units, indexing conventions, assumptions, clipping rules, terminal conditions and aggregation level when they affect interpretation.

Label equations as one of:

- **Implementation equation** — a mathematical restatement of inspected code.
- **Standard definition** — conventional notation used to explain an algorithm, whether or not it appears literally in source.
- **Reported metric** — a quantity defined by a specific experiment record or analysis pipeline.

Do not invent a universal formula when the implementation has several paths or configuration-dependent costs. Do not claim that a formula was experimentally validated merely because the corresponding code exists.

Keep code examples inside fenced code blocks. Do not place raw mathematical dollar delimiters inside code blocks and expect the Markdown math renderer to process them.

## 5. Links and references

- Prefer relative links between source-controlled Markdown documents.
- Use stable record IDs for evidence and publication identity.
- Link implementation claims to a source-pinned repository revision, not a mutable branch, wherever the inspected revision is known.
- Link result claims directly to the canonical evidence record.
- Distinguish a source-code reference from a test record, an execution artifact and a publication citation.
- Preserve useful fragments/headings when moving documents, and update links in the same pull request.
- Do not leave links to old paths or silently redirect readers to a similarly named but non-equivalent document.

## 6. Figures, charts and interactive explanations

Every quantitative figure should provide:

- a descriptive title and caption;
- units, sample size and aggregation level where relevant;
- a link to its canonical evidence source;
- uncertainty or variation information when available;
- limitations and interpretation boundaries;
- an accessible text description and an equivalent table or other non-visual representation.

An illustrative simulation or interactive teaching example must be labelled as such. It must not look like a live ARENA run or measured result unless it is genuinely connected to an identified execution and its provenance is recorded.

## 7. Review checklist

Before merging a research or documentation change, verify:

- [ ] The document is in the correct canonical directory.
- [ ] Its purpose and intended reader are clear.
- [ ] Implementation, testing, execution, interpretation and publication are distinguished.
- [ ] Every factual research claim has an appropriate source or evidence link.
- [ ] Equations define their symbols and state assumptions and edge cases.
- [ ] Worked examples are labelled illustrative unless they come from a recorded experiment.
- [ ] Relative links, fragments, loaders, routes and indexes still resolve.
- [ ] Tables, figures, code blocks and equations remain readable on narrow screens.
- [ ] Accessibility and non-visual alternatives are considered.
- [ ] The change does not silently upgrade evidence or publication status.

A successful build is necessary for application changes, but it does not replace content review, link verification, browser checks or scientific review.
