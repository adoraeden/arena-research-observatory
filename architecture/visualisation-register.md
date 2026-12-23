# R1.5 — Scientific visualisation register

## Purpose

R1.5 adds a first set of static, evidence-linked figures to the four current Phase 8 experiment detail pages. The figures are rendered from values stated in the canonical Observatory evidence records. They are not screenshots or replacements for the original ARENA result artifacts.

## Figure register

| Evidence record | Figure | Displayed measure | Source section | Interpretation boundary |
|---|---|---|---|---|
| ARENA-P8-M79-M81 | Evaluation loss across learning rates | M81 mean evaluation MSE and sample SD across five seed-level runs | Section 4, M81 aggregate results | Five selected seeds; M80 single-seed best rate differs; no universal ranking. |
| ARENA-P8-M82 | Teacher-action distribution | Training and evaluation example counts for four teacher actions | Section 2, class distribution | Label frequency only; not model accuracy or policy performance. |
| ARENA-P8-M83 | Resources collected per agent by seed | Rule-based and imitation-policy seed-level means | Section 4, individual seed averages | Five seed groups, ten episodes per policy per seed; one scenario family; no significance test or confidence interval. |
| ARENA-P8-M84-M86 | Resource collection across training windows | Mean resources per episode and sample SD across five seed-level averages | Section 5, recovered M86 training results | Training episodes with exploration active; not frozen greedy evaluation, convergence or baseline superiority. |

## Rendering and accessibility

- Figures use native SVG and HTML; no charting dependency is added.
- Each figure has a title, description, source-record section, interpretation note and an equivalent HTML data table.
- SVGs include accessible titles and descriptions.
- Data tables are keyboard-scrollable on narrow screens.
- Responsive layouts preserve the underlying values rather than hiding the data table.
- The chart is a static representation; it does not animate or imply unrecorded temporal trajectories.
- Numeric uncertainty is shown in the table when available. The bar length represents the reported mean, not a confidence interval.

## Data integrity rules

1. Every displayed value must be traceable to the cited section of its canonical evidence record.
2. Do not substitute values read from a visual artifact when a canonical tabular value is available.
3. Keep seed-level averages, episode-level observations and seed-level aggregate statistics distinct.
4. Do not interpret sample standard deviation as a confidence interval.
5. Do not infer a trend line or intermediate observations from summary windows.
6. Preserve explicit caveats about exploration, scenario coverage, provenance and independent reruns.
7. If a figure cannot be tied to a source record and aggregation definition, do not publish it.

## Deliberate exclusions

- No figures are created for P1–P7 because there are no standalone curated experiment evidence records for those phases.
- No generic dashboard metrics or invented findings are added.
- The M82 chart shows class counts only; masked and raw model metrics are not combined.
- The M83 chart shows seed-level means rather than pretending the five seeds are 50 independent data points.
- The M86 chart does not claim the learned policy improved; exploration remains active and no frozen greedy-policy evaluation or matched baseline exists.
- The original ARENA images and local ignored artifacts are not copied into the Observatory by this change.

## Verification boundary

The production build validates the React/TypeScript figure components and their route integration. The data values and captions are curated from the canonical evidence records and are subject to the source-to-figure review above. No experiment was rerun and no original artifact hash was recalculated for R1.5.
