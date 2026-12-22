# R0 Final — Foundation Review and R1 Handoff

**Review date:** 2026-12-22  
**Decision:** Approved to begin R1.1 — Application Foundation, with explicit R0.2/R0.3 evidence carryovers.  
**R0.2 status:** In progress.  
**R0.3 status:** In progress.  
**R0.4 status:** Complete within publication-framework scope.  
**R0.5 status:** Complete within approved blueprint scope.  
**Application status:** Not yet implemented at the time of this review.

## 1. Purpose

This review considers the Observatory's inventory, evidence ledger, reproducibility audit, publication framework and architecture blueprint as one foundation. It determines whether the project can begin building the public website without misrepresenting incomplete research evidence.

The decision is deliberately split into two questions:

1. Is the Observatory architecture sufficiently defined to start implementing the application shell and content-reading experience?
2. Are all historical experiment artifacts and provenance questions resolved?

The answer to the first is **yes**. The answer to the second is **no**. The distinction is recorded below and must remain visible in R1.

## 2. Work-package review

| Work package | Review outcome | Qualification |
|---|---|---|
| R0.1 — Research inventory | Complete within documented scope. | M01–M06 numbered identities and M46/M49 milestone-specific provenance remain unresolved. The milestone map preserves original history and patch-level limits. |
| R0.2 — Evidence foundation | In progress. | Phase 8 records and evidence ledger exist, but artifact custody, some historical run-to-source lineage and final cross-record consistency actions remain open. |
| R0.3 — Reproducibility audit | In progress. | M79–M86 investigations are conservatively assessed at R1 — Configured. Historical M83 hashes are recorded but were not recomputed during the Observatory review; M86 output hashes and complete manifests remain outstanding. |
| R0.4 — Publication framework | Complete within scope. | Standards, template, checklist and register were cross-checked and strengthened. No publication candidate was promoted to Published. |
| R0.5 — Observatory blueprint | Complete within scope. | Information architecture, content model, technical recommendation, page specifications, visual direction, reference research and R1 build sequence are documented. |

This review does **not** reclassify R0.2 or R0.3 as complete. Their outstanding work remains recorded and must continue when the exact source artifacts or other primary evidence are available.

## 3. Foundation consistency review

The following design and evidence boundaries were checked together:

- ARENA remains the simulation/research engine; the Observatory is its public research archive and explanation layer.
- The site's six primary destinations are Home, Explore Research, Research Publications, Experiment Archive, Discoveries & Evaluation and About.
- The current Phase 8 evidence corpus is represented as four existing groups: M79–M81, M82, M83 and M84–M86.
- The three publication candidates remain at R1 — Configured. RP-02 remains a qualified preliminary draft candidate; RP-01 and RP-03 remain in evidence gathering.
- Experiment records and individual execution runs are separate entities. No run-specific page or ID may be fabricated from a seed count or aggregate report.
- Implementation, test execution, experiment execution, reconciliation, reproducibility and publication lifecycle remain separate status dimensions.
- The existing evidence Markdown remains the initial source of truth. R1 must not make competing duplicate records that can drift.
- The first release is static-first. No database, CMS, login system, live simulation API or AI chat is required to build the initial archive.
- The findings area must start with an honest introduction/empty state until standalone finding claims are explicitly curated.
- Charts and visualisations must trace to actual data and identify units, sample sizes, aggregation and limitations. No ornamental or invented measurements.
- Private checkpoints, ignored local paths, secrets and restricted files must not be exposed.

No contradiction was identified that prevents implementation of the application shell and verified-content reading experience.

## 4. Evidence carryovers — remain open

### R0.2 — Evidence foundation

1. Complete the final cross-record consistency review across the evidence index, experiment records, evidence ledger, reproducibility audit and publication register.
2. Recompute the historical M83 checkpoint/report hashes against the exact local files if those files remain accessible. Do not treat previously recorded values as freshly verified.
3. Establish whether the ordinary class-weighted M82 run's exact generating script/version can be recovered. If it cannot, retain the unknown provenance.
4. Make explicit artifact-custody decisions for ignored local checkpoints and reports. Do not copy private artifacts into the public repository merely to populate the website.

### R0.3 — Reproducibility audit

1. Record M86 artifact hashes and a manifest only if the exact recovered files are available.
2. Keep the exact generating source revision unknown unless run-level evidence establishes it.
3. Preserve the distinction between M83's historical hashes and a complete artifact-verifiable bundle.
4. Do not claim independent reruns, policy superiority, convergence or generalisation without the corresponding experiments.
5. Future experiments should emit full run manifests, including source revision, working-tree state, command, environment, configuration, seeds, input/output identities and hashes.

These are research-evidence tasks, not reasons to block the first implementation of the archive interface. The website must display their status rather than conceal them.

## 5. R1 authorisation

**Approved: begin R1.1 — Application Foundation.**

The first implementation slice may create the Next.js App Router and TypeScript application, shared layout, responsive navigation, theme tokens, typography, basic route structure and the first homepage composition.

R1.1 should establish a working application build and visible page shell. It must not silently start a large backend or attempt to integrate live simulation execution.

### First visible UI target

The first meaningful preview should contain:

- a distinctive Observatory header and primary navigation;
- a research-led homepage hero and clear entry points;
- a curated research-in-focus area based only on existing records;
- a compact research-area / experiment index;
- publication candidates shown with their actual states;
- evidence and open-question links;
- a clear route into the Experiment Archive;
- responsive dark and light themes.

The first preview is a real working website shell, not a Figma-only mock-up or a screenshot. Detailed archive pages, search and charts follow in later R1 slices.

### R1.1 acceptance criteria

- A clean install and production build succeed.
- The root page and all primary navigation destinations resolve.
- Shared layout and typography are consistent.
- The homepage uses verified record metadata only.
- Navigation and theme controls are keyboard accessible.
- Layout works at mobile, tablet and desktop widths.
- Theme colours and focus states are checked against WCAG 2.2 AA requirements.
- No database, CMS, live simulation connection or fabricated research data is introduced.
- CI/build output is available for review before merge.

## 6. Release and change-control rules

- Continue using only the persistent `work/observatory` branch alongside `main`.
- Each coherent work package is submitted as its own PR.
- Every PR is merged using **Squash and Merge**.
- After each merge, reset `work/observatory` to the new `main` commit and verify that both refs are identical.
- Review the complete PR diff before merging.
- Never stage, edit or modify the separate ARENA engine repository as part of Observatory work.

## 7. Final decision

The Observatory has enough verified inventory, publication policy and architecture to begin building its public interface. The remaining evidence gaps are important and remain open, but they can be represented honestly in the content model and UI.

**R0 Final review outcome: R1.1 authorised. R0.2 and R0.3 remain open carryover work.**
