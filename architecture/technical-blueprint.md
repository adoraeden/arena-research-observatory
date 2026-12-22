# Technical Blueprint

## 1. Recommendation

Build the first Observatory as a **static-first Next.js App Router application using TypeScript and React**, with research content stored in the repository as Markdown/MDX plus validated metadata.

This is a recommendation for R1, not an implementation already present in this repository. The current repository remains documentation-only.

### Why this shape

- The Observatory's core content is editorial and changes through reviewed Git history, not through user-generated live data.
- The initial evidence corpus is small and should be easy to inspect, version and review in pull requests.
- Individual research and publication pages benefit from pre-rendered HTML, stable URLs and metadata.
- A small number of custom client-side components can provide search, filters, chart interactions and diagrams without turning the whole application into a client-rendered dashboard.
- No database, account system, CMS or long-running service is needed for the first release.

Next.js currently documents MDX support in the App Router, including local MDX content, React components inside content and static generation of dynamic routes. [1][2]

## 2. Proposed technology decisions

| Concern | Recommendation | Rationale / boundary |
|---|---|---|
| Application framework | Next.js App Router | Route/layout structure, pre-rendering and integrated React rendering. |
| Language | TypeScript | Typed content models, route params and UI components. |
| UI | React | Reusable editorial, data and navigation components. |
| Research content | Git-tracked Markdown/MDX | Reviewable with the research record; MDX permits custom charts, callouts and diagrams in approved content. |
| Metadata parsing | YAML frontmatter + one parser, with a typed schema validator | Keep metadata queryable; the Next.js MDX integration does not parse frontmatter by default, so the project must choose and standardise a frontmatter parser. [1] |
| Styling | CSS variables/design tokens and a component-level styling convention | Keep the visual system controlled and avoid a large UI framework dictating the look. |
| Charts | Observable Plot for standard research charts; native SVG/HTML where simpler | Concise layered charts and transforms; retain data tables and textual interpretation. [3] |
| Complex graph visualisation | Defer; consider D3 for a concrete node-link use case | D3 force simulation is powerful but introduces mutable simulation state and layout complexity. [4] |
| Search | Build-time generated local index for v1 | Adequate for the current corpus; no search service or database initially. |
| Hosting | Deploy a standard Next.js build on the selected host; Vercel is a practical candidate | Keep initial runtime free of platform-specific databases and APIs. Confirm deployment details during R1. |
| Content editing | GitHub PR workflow | Preserves review, history and evidence governance. No CMS in v1. |

Do not pin exact package versions in this blueprint. At the start of R1, select compatible stable releases from official documentation, record the versions in the lockfile and verify the build and deployment path.

## 3. Rendering model

Use server-rendered or build-time-rendered pages for content that is known in the repository. Use client components only for controls that need browser interaction.

    Git-tracked research content
      → Content loader
        → Frontmatter and schema validation
          → Typed content registry
            → Next.js App Router pages
              → Pre-rendered research pages
              → Small interactive client components
                → Search, filters, charts and diagrams
            → Build-time search index
              → Static-first deployment

Suggested rendering boundaries:

- Home, research indexes, experiment records, publication articles, findings and About: server-rendered/pre-rendered content.
- Navigation shell and typography: server-rendered.
- Search dialog, filter controls, interactive chart controls and optional diagram interactions: client components.
- Charts should have a useful static first render; interaction should enhance, not be required to read the data.

Use dynamic route generation from known content IDs/slugs. Next.js documents generateStaticParams for pre-rendering dynamic route paths at build time. [2] Re-check the precise cache/rendering configuration against the selected Next.js release when implementation begins; do not copy settings from an older version of the docs.

## 4. Content storage and schema

The existing Observatory documents remain the initial evidence source of truth: experiment records under evidence/experiments/, the central evidence ledger and reproducibility audit under evidence/, and publication standards/register under publications/. R1 must not copy-paste those records into a second competing archive.

The application should first build a typed content registry that points to the canonical Markdown evidence files and adds only the structured metadata needed for routes, facets and relationships. If a document is later migrated to MDX or a richer content format, preserve its stable ID, history and provenance; the migration must be deliberate and non-destructive.

Suggested R1 content layout:

    content/
      registry/              # typed metadata and links; not duplicate evidence bodies
        research-areas/
        research-questions/
        investigations/
        experiments/
        runs/                 # only real, separately identified executions
        findings/
        publications/
        systems/
        taxonomy.yml
        sources.yml
        glossary.yml
      editorial/              # new Observatory-only explanatory pages

    public/
      figures/
      artifacts/            # only artifacts approved for public release
      icons/

    src/
      app/
      components/
        navigation/
        content/
        research/
        experiments/
        publications/
        findings/
        charts/
        diagrams/
      content/
        loader/
        schemas/
        relationships/
      lib/
        search/
        metadata/
      styles/

This is a proposed structure. It does not imply any of these files or directories have been created.

### 4.1 Metadata contract

Each content type should have a dedicated schema, not a universal set of loosely typed optional fields. A common envelope should include:

| Field | Purpose |
|---|---|
| id | Permanent record identifier. |
| slug | Stable URL segment. |
| title | Human-readable title. |
| contentType | research area, question, investigation, experiment, run, finding, publication or system. |
| summary | Plain-language overview for indexes and search. |
| lifecycleStatus | Status meaningful to that content type. |
| createdAt / updatedAt | Dates only when supported by the record. |
| relatedIds | Explicit links to other stable records. |
| tags | Controlled vocabulary, not free-form status duplication. |
| sourceRefs | Source commits/files/tests with qualification. |

Experiment and run-specific schemas should support source revision, working-tree state, exact command, runtime/platform, dependency snapshot, configuration, seed roles, input identities, output manifest, hash values, execution timestamps and deviations. Historical unknowns must remain unknown.

Publication records should separately store publication ID, version, manuscript/release state, release type, canonical URL, release date, immutable tag/archive ID, checksum and supersession links.

### 4.2 Validation requirements

During content loading/build:

- reject duplicate IDs and duplicate slugs;
- reject malformed dates and invalid enums;
- report links to unknown related IDs;
- report a publication marked published without a stable release location and version record;
- do not let a missing value silently become zero, false or a fabricated date;
- check that external links and local artifact paths are valid;
- enforce the rule that a run page requires a real run record;
- make reproducibility status use the canonical R0–R5 definitions rather than duplicating a second vocabulary.

A schema failure should stop a production build with the offending content path and field named.

## 5. Content rendering and MDX

MDX is useful because it combines Markdown authoring with approved JSX components, allowing a research article to include interactive or custom visual elements where they are genuinely useful. Next.js documents local MDX rendering and the use of shared components for content elements. [1]

Recommended rules:

- Keep the normal article body predominantly Markdown.
- Use MDX components only for recurring scientific content: figures, equations, evidence callouts, metric definitions, comparison tables, experiment metadata and diagrams.
- Use a controlled MDX component registry.
- Keep frontmatter parsing and schema validation separate from visual rendering.
- Allow only trusted repository-authored MDX in the first release. Do not allow arbitrary public user uploads to execute as MDX.
- Preserve a non-interactive explanation and data source for every interactive figure.

The Next.js guide notes that frontmatter is not supported by the MDX integration by default and lists parser options; make one deliberate choice in R1 rather than mixing frontmatter conventions. [1]

## 6. Charts, figures and diagrams

### 6.1 Standard research charts

Use Observable Plot as the first candidate for line plots, distributions, histograms, dot plots, facets and comparable summary graphics. Its grammar uses layered marks and scales and includes transforms such as binning; this fits many of the Phase 8 report figures. [3]

Every quantitative visual should include:

- a human-readable title and caption;
- axis labels, units and sample counts;
- uncertainty definition where shown;
- a statement of the aggregation level (episode, seed, run, etc.);
- source data or evidence-record link;
- a textual summary of the main pattern and its limitations;
- a machine-readable or tabular alternative.

Do not use chart animation to imply a process that the recorded data do not show. Observable Plot does not currently provide general animated transitions or incremental re-rendering as a built-in capability; replace a plot when a filter changes or use another tool only where a concrete interaction requires it. [5]

### 6.2 Custom diagrams

Use semantic HTML/SVG for simple system diagrams and flow diagrams. A knowledge graph or force-directed network is a later enhancement, not the first release's centrepiece. D3's force simulation mutates node objects and continuously ticks its layout, so it should be introduced only after the underlying relationship data and interaction requirements are established. [4]

A graph must never be the only way to understand the archive. Provide the same relationships as a navigable list or table.

### 6.3 Existing figures and artifacts

Existing ARENA figures are evidence artifacts, not automatically polished UI assets. Preserve original files, identify their origin, and only publish them after checking readability, labels, units, provenance and public-access permissions. Do not redraw or smooth a chart in a way that changes its evidential meaning.

## 7. Search and navigation implementation

First release:

1. Extract searchable fields from validated content at build time.
2. Generate a compact JSON index with record ID, title, summary, content type, tags, area, method and route.
3. Include article text only to the degree required for useful search; avoid shipping raw artifacts or private paths into the index.
4. Filter the typed content registry for facets.
5. Store active query and filters in URL parameters so results can be shared.
6. Provide deterministic ranking and an empty state.

Do not add a hosted vector database or semantic-search API before ordinary search has been evaluated against real user queries. Search quality should be measured against a small hand-built set of representative queries.

## 8. Security, privacy and content integrity

- No credentials, API keys or private experiment files in content, metadata, public assets or build logs.
- Public artifact paths must be allow-listed; never construct paths from unchecked user input.
- Treat external links and imported data as untrusted.
- Do not execute user-supplied Markdown/MDX or load arbitrary remote MDX.
- Keep internal paths, private local paths and restricted checkpoint locations out of public pages.
- Add a pre-release check for accidental secrets and restricted data.
- A hash proves the identity of the file currently hashed; it does not retroactively prove the file's origin or generating run.
- Published versions must have immutable, retrievable snapshots as required by the publication standards.

## 9. Quality strategy for R1

### Automated checks

- TypeScript type checking.
- Lint and formatting.
- Content schema validation.
- Link and relationship integrity.
- Production build.
- Unit tests for content loaders, search normalization, filters and metadata mapping.
- Component tests for navigation, search, status labels and empty/error states.
- End-to-end checks for key journeys: homepage → experiment → evidence; research area → publication; search → record.
- Accessibility checks for keyboard operation, focus visibility, contrast, headings, landmarks and reduced motion.

### Manual review

- Compare mobile, tablet and desktop layouts.
- Check long article readability, equations, wide tables and code blocks.
- Verify a user can tell a draft from a published release.
- Verify a reader can find provenance and limitations without hunting.
- Check chart captions, tables and accessible alternatives.
- Confirm no page suggests a live run when it is showing a static historical artifact.

No such application tests are claimed as completed during R0.5.

## 10. Deployment and operational model

Initial release should be build-and-deploy from the reviewed main branch. The application should not require a database or a persistent service to render the research archive. Use preview deployments for PR review and a production deployment tied to main after merge. The hosting provider remains a deployment decision to verify during R1; the application should not depend on a proprietary data service.

Operational requirements:

- public site uses HTTPS;
- canonical URLs and metadata are stable;
- error pages explain missing records without disclosing internal paths;
- build logs identify schema and link errors;
- every deployed content snapshot can be traced to a repository commit;
- a rollback restores a known-good deployment and content revision.

## 11. R1 implementation sequence

The first actual UI starts after R0 Final approves the foundation.

| R1 slice | Deliverable | Acceptance evidence |
|---|---|---|
| R1.1 — Application foundation | Next.js/TypeScript app, layout shell, theme tokens, navigation, typography, route conventions, CI/build. | Clean install/build; responsive shell; accessible navigation; no broken placeholder routes. |
| R1.2 — Content engine | MDX/Markdown loader, schemas, stable IDs, relationship validation, seeded content from verified records. | Invalid metadata fails build; known content resolves; no invented records. |
| R1.3 — Main pages | Home, research index, experiment archive/detail, publication index/detail, findings, About. | Page acceptance checks and cross-links verified against current content. The findings index starts with an honest empty/introduction state until standalone finding records are curated. |
| R1.4 — Discovery | Global search, filters, related research and URL-state behaviour. | Representative query set returns relevant records; keyboard interaction works. |
| R1.5 — Scientific visuals | Reusable figure component, first charts and evidence tables, responsive diagrams. | Figures trace to source data; captions/alternatives present; no fabricated data. |
| R1.6 — Release quality | Responsive/accessibility/performance/security review, metadata, deployment and release snapshot. | Review checklist passed; preview and production build verified; rollback path documented. |

R1 should be built in vertical slices that produce visible, testable pages. Do not spend weeks building a generic design system before the first research content renders.

## 12. Architecture decisions intentionally deferred

- CMS vs Git-only content editing: defer until a real editorial team/workflow exists.
- Database and user accounts: not required for the first release.
- Semantic search: defer until a measured need exists.
- Live simulation integration: defer to a separately scoped project; not a prerequisite for the Observatory.
- Interactive knowledge graph: defer until relationship metadata is complete and a reader task justifies it.
- Final charting library version and any supplemental library: validate in a small R1 proof before committing to a broad dependency.
- Exact hosting provider and domain: confirm deployment and ownership requirements at R1 start.

## References

[1] Next.js, “How to use markdown and MDX in Next.js,” current App Router guide, accessed 2026-12-22: https://nextjs.org/docs/app/guides/mdx  
[2] Next.js, “generateStaticParams,” App Router API reference, accessed 2026-12-22: https://nextjs.org/docs/app/api-reference/functions/generate-static-params  
[3] Observable, “What is Plot?”, accessed 2026-12-22: https://observablehq.github.io/plot/what-is-plot  
[4] D3, “Force simulations,” accessed 2026-12-22: https://d3js.org/d3-force/simulation  
[5] Observable Plot, “Interactions,” accessed 2026-12-22: https://observablehq.github.io/plot/features/interactions  
[6] W3C, “Web Content Accessibility Guidelines (WCAG) 2.2,” accessed 2026-12-22: https://www.w3.org/TR/WCAG22/
