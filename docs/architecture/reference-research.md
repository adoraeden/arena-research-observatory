# Reference Research

**Reviewed:** 2026-12-22  
**Purpose:** Identify reusable information, publication, visualisation and technical patterns for the ARENA Research Observatory.  
**Boundary:** References inform design; they are not copied wholesale and do not establish that ARENA already has equivalent content or capability.

## 1. Scientific and research publication references

### 1.1 Distill — interactive research explanation

**Reference:** https://distill.pub/about/

Distill described itself as a journal for clear, dynamic, web-native explanations. Its examples include reactive diagrams, interactive visualisation playgrounds and inspectable models. The site explicitly states that it operated from 2016 to 2021 and is now on indefinite hiatus. [1]

**Useful patterns**
- Treat the browser as a medium for explaining research, not merely displaying a PDF.
- Pair a clear narrative with diagrams that reveal how a system behaves.
- Let readers inspect selected inputs, internal states or transformations when the interaction improves understanding.
- Treat non-traditional research artifacts as meaningful supporting material.

**ARENA application**
- Use interactive explanation components for selected system diagrams or carefully validated experiment comparisons.
- Give every interactive figure a static equivalent, caption, data source and explanation.
- Do not make the homepage a continuous animation. Most content should remain readable and still.
- Keep interactive experiments distinct from actual ARENA runs: an explanatory widget must be labelled as an illustration unless it is connected to an identified run.

**Caution:** Distill is a design and communication reference, not a living platform to depend on. It is inactive.

### 1.2 Google DeepMind — research and publication catalogue

**Reference:** https://deepmind.google/research/publications/

The current publications page presents a publication count and a dated list of recent works. The wider information structure links research, publications, evaluation and science content as related but distinct destinations. [2]

**Useful patterns**
- Give publications a dedicated index instead of burying them in a news feed.
- Show publication dates and titles in a scannable, chronological list.
- Connect publications to related research themes and evaluation material.
- Separate high-level research stories from the formal publication record.

**ARENA application**
- Maintain a dedicated Research Publications index with stable IDs, statuses and release-type metadata.
- Keep findings/evaluation and publication status separate.
- Use chronological sorting only where dates are verified.
- Link each publication to the experiment records and findings it actually uses.

**Caution:** Do not copy a large-lab publication volume/count presentation. ARENA currently has three registered candidate outputs, none published. Show actual scale without manufacturing an institutional impression.

### 1.3 Nature — methods, data and code availability

**Reference:** https://www.nature.com/nature/for-authors/formatting-guide  
**Related policy:** https://www.nature.com/nature/editorial-policies/reporting-standards

Nature's guidance requires methods to contain what readers need to interpret and replicate the results and calls for separate data-availability and code-availability statements. Its reporting policy emphasises transparent access conditions for the minimum data needed to interpret and verify a study. [3][4]

**Useful patterns**
- Make methods and availability statements formal parts of an article.
- State what data and code are available, restricted or unavailable.
- Link the minimum evidence required to interpret reported claims.
- Keep methods sufficiently detailed for interpretation and attempted replication.

**ARENA application**
- Put provenance and artifact availability directly in the experiment and publication page.
- Distinguish unavailable historical artifacts from restricted artifacts and artifacts that were never generated.
- Provide code/source references, data manifests and run configuration where evidence supports them.
- Use explicit "not recorded" values for historical gaps.

**Caution:** These are reference standards from an established journal; adopting their information pattern does not make an ARENA output peer-reviewed or journal-compliant.

### 1.4 Papers with Code — paper-to-code-to-dataset relationships

**Reference archive:** https://github.com/huggingface/paperswithcode  
**Current community mirror:** https://paperswithcode.co

Papers with Code historically connected papers, code, models, datasets, tasks and benchmark results. The original service was retired in July 2025; the current community project describes itself as a maintained recreation and is not the original service. [5][6]

**Useful patterns**
- Make links between a paper, implementation, dataset, evaluation task and result explicit.
- Support browsing by method and research task, not only by publication title.
- Treat provenance and artifact lineage as a navigable relationship.

**ARENA application**
- Use the same relational idea inside a smaller, curated archive: question → investigation → experiment record → run → inputs/outputs → analysis → finding → publication.
- Preserve related-source links with clear relationship wording.
- Avoid leaderboards until there are genuinely comparable benchmarks, protocols and independent evidence.

**Caution:** Do not build an integration that depends on the retired Papers with Code service or copy a leaderboard-first interface into a research corpus that does not yet have benchmark comparability.

## 2. Technical references

### 2.1 Next.js App Router and MDX

**References**
- https://nextjs.org/docs/app/guides/mdx
- https://nextjs.org/docs/app/api-reference/functions/generate-static-params

The current Next.js App Router guide documents Markdown/MDX content, local MDX imports, React components inside MDX and shared component mappings. It also notes that frontmatter is not supported by the Next.js MDX integration by default, so a separate frontmatter convention/parser is required. generateStaticParams can pre-render known dynamic routes at build time. [7][8]

**ARENA application**
- Store research records in the same Git repository as the application.
- Use MDX for article content and a structured metadata layer for filters, IDs and relationships.
- Generate known research routes at build time.
- Avoid a CMS or database for the initial release.

**Caution:** Only trusted repository-authored MDX should be compiled. Do not execute arbitrary user-supplied MDX. Recheck rendering/cache details against the stable Next.js version selected at R1 start.

### 2.2 Observable Plot — research charting

**Reference:** https://observablehq.github.io/plot/what-is-plot

Observable Plot is an open-source JavaScript library for visualising tabular data. It uses scales, layered marks and transforms such as binning, making it a strong candidate for the first collection of research charts. [9]

**Useful patterns**
- Declarative layered marks instead of one-off chart code for every figure.
- Clear scales, axes, units and legends.
- Facets and transformations for comparing distributions and conditions.

**ARENA application**
- Use Plot for standard line, point, bar, distribution and comparison charts.
- Put sample size, unit, aggregation, uncertainty and source in the surrounding figure frame.
- Pair important charts with tables or accessible text.
- Prefer static-first figures with small, purposeful interactions.

**Caution:** Plot should not be selected as the universal solution for every interactive diagram. Its documentation describes limited built-in reactive updating and no general animated transitions at present. [10]

### 2.3 D3 — complex relational diagrams

**Reference:** https://d3js.org/d3-force/simulation

D3 force simulation provides a force-directed layout for nodes and links. Its simulation mutates node objects and runs a numerical layout process. [11]

**ARENA application**
- Keep D3 as an optional R1+ tool for a real knowledge graph or other complex relational visualisation.
- First define and validate the graph's nodes, edges and labels.
- Provide a list/table alternative so the graph is not the sole route to information.

**Caution:** Do not add a force graph merely because the archive has relationships. A graph is useful only when it helps answer a reader question better than ordinary navigation and related-record lists.

## 3. Accessibility reference

### WCAG 2.2

**Reference:** https://www.w3.org/TR/WCAG22/

WCAG 2.2 includes requirements covering keyboard access, minimum text contrast, focus visibility and minimum pointer target size. [12]

**ARENA application**
- Target WCAG 2.2 AA.
- Maintain visible focus, sufficient contrast and keyboard access for search, filters, navigation and chart controls.
- Do not rely solely on colour, hover or animation.
- Provide non-interactive explanations and data alternatives for scientific figures.

## 4. Consolidated design decisions

| Area | Decision | Reason |
|---|---|---|
| Overall experience | Scientific editorial archive with research-atlas navigation | Combines readable publications with a structured exploration model. |
| Homepage | Research question and curated entry points, not KPI dashboard | Current evidence is curated and historical, not a live operational data feed. |
| Publication catalogue | Dedicated index with explicit release status | Prevents candidates from being confused with published research. |
| Experiment archive | Separate record and run concepts | Preserves per-execution provenance and prevents invented run histories. |
| Research relationships | Typed content links first; graph visualisation later | Relationship semantics must be reliable before they become a visual network. |
| Content platform | Git-tracked Markdown/MDX plus validated structured metadata | Aligns content review with source control and the existing documentation corpus. |
| Rendering | Static-first Next.js App Router | Research pages are mostly known at build time and benefit from stable, fast pages. |
| Charts | Observable Plot candidate for standard figures | Appropriate for many tabular research results and repeatable visualisations. |
| Interactivity | Selected components only | Interaction should improve understanding, not turn the archive into an application dashboard. |
| Accessibility | WCAG 2.2 AA target | Research content must be accessible across input methods, themes and motion preferences. |

## Sources

[1] Distill, “About,” https://distill.pub/about/ (accessed 2026-12-22). Distill states it operated 2016–2021 and is on indefinite hiatus.  
[2] Google DeepMind, “Publications,” https://deepmind.google/research/publications/ (accessed 2026-12-22).  
[3] Nature, “Formatting Guide,” https://www.nature.com/nature/for-authors/formatting-guide (accessed 2026-12-22).  
[4] Nature Portfolio, “Reporting standards and availability of data, materials, code and protocols,” https://www.nature.com/nature/editorial-policies/reporting-standards (accessed 2026-12-22).  
[5] Hugging Face, “Papers with Code,” https://github.com/huggingface/paperswithcode (accessed 2026-12-22).  
[6] Coursera, “What Happened to Papers With Code + What to Use Instead,” https://www.coursera.org/articles/papers-with-code (updated 2026-10-05; accessed 2026-12-22). Used only to confirm historical service retirement and distinguish the community mirror from the original service.  
[7] Next.js, “How to use markdown and MDX in Next.js,” https://nextjs.org/docs/app/guides/mdx (accessed 2026-12-22).  
[8] Next.js, “generateStaticParams,” https://nextjs.org/docs/app/api-reference/functions/generate-static-params (accessed 2026-12-22).  
[9] Observable, “What is Plot?,” https://observablehq.github.io/plot/what-is-plot (accessed 2026-12-22).  
[10] Observable Plot, “Interactions,” https://observablehq.github.io/plot/features/interactions (accessed 2026-12-22).  
[11] D3, “Force simulations,” https://d3js.org/d3-force/simulation (accessed 2026-12-22).  
[12] W3C, “Web Content Accessibility Guidelines (WCAG) 2.2,” https://www.w3.org/TR/WCAG22/ (accessed 2026-12-22).
