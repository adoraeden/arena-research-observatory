# Visual Design System

## 1. Design intent

The Observatory should feel like a **serious scientific publication and research atlas**: thoughtful, precise, calm and visually distinctive. It should not resemble a generic SaaS dashboard, an analytics admin template or a game landing page.

The design should support two modes of reading:

- **Exploration:** scan research areas, questions, experiments, findings and relationships.
- **Inspection:** slow down and read methods, results, evidence, equations, charts, limitations and references.

Visual storytelling is welcome when it explains an actual system or finding. Decoration must not be mistaken for evidence.

## 2. Visual principles

1. **Editorial hierarchy:** a clear headline, strong section structure, restrained metadata and generous reading space.
2. **Scientific clarity:** charts, diagrams, tables and captions are precise and reproducible.
3. **Evidence before spectacle:** avoid glowing KPI tiles, made-up real-time metrics, giant animated dashboards and ornamental data graphics.
4. **Distinctive restraint:** use a small palette and a few repeatable visual motifs rather than a different style on every page.
5. **Quiet interactions:** transitions should help people understand navigation or state, not compete with the research.
6. **Readable at length:** publication pages must work for a 10-minute read, not just a screenshot.
7. **Responsive by construction:** the same content hierarchy must work on a phone without horizontal navigation or hover-only controls.

## 3. Brand direction and provisional tokens

The proposed palette uses a charcoal/midnight base, warm paper-like light surfaces, and restrained violet/cyan accents. Exact token values are provisional and must be contrast-tested in the R1 design implementation.

| Token role | Dark theme direction | Light theme direction | Usage |
|---|---|---|---|
| Canvas | Deep charcoal / midnight | Warm off-white | Page background. |
| Surface | Slightly lifted graphite | Clean paper / pale neutral | Navigation, reading panels and grouped content. |
| Elevated surface | Deep slate | White | Menus, search overlay and popovers. |
| Primary text | Soft near-white | Deep graphite | Main reading text. |
| Secondary text | Cool grey | Muted graphite | Captions and secondary metadata. |
| Border | Low-contrast graphite line | Warm grey line | Rules, dividers and table boundaries. |
| Accent A | Muted violet | Deep violet | Links, selected navigation and key research markers. |
| Accent B | Restrained cyan | Darker teal/cyan | Secondary highlights, interactive chart selection. |
| Warning / limitation | Muted amber or neutral outline | Deep ochre | Carefully labelled caveats where colour adds meaning. |

Do not use accent colours as the only means of communicating evidence or status. Every status uses readable text as well as any visual treatment. Check contrast for text, UI states and chart marks against WCAG 2.2 AA requirements. [1]

## 4. Typography

Use a small type system with clear roles:

- **Display / editorial heading:** distinctive display face with character; large but not oversized.
- **Body:** highly readable sans-serif with comfortable line-height and a moderate measure.
- **Metadata:** compact sans-serif, with consistent label/value alignment.
- **Code and technical identifiers:** monospace for commit SHAs, paths, commands, parameters and code.

Typography rules:

- Article body should target roughly 65–75 characters per line on desktop.
- Use a clear hierarchy for H1/H2/H3 and avoid decorative micro-headings.
- Keep captions and table labels readable; metadata should not be tiny.
- Use real typographic emphasis to show structure; do not turn every technical term into a pill.
- Figures and tables must remain readable on narrow screens.

Font selection is deferred to R1 after checking licensing, loading performance, language coverage and contrast in both themes.

## 5. Global shell

### Header

- Observatory wordmark / name at left.
- Six primary navigation destinations.
- Search entry point with a visible keyboard shortcut hint only if the shortcut is actually implemented.
- Theme control.
- Compact responsive menu on small screens.

Header should be clean and mostly static. Avoid a giant sticky header that steals article space. Provide a skip-to-content link and visible keyboard focus.

### Footer

Include project identity, links to research, publications, methodology/reproducibility, source repository and citation guidance. Do not include social or legal links that do not exist.

### Article frame

On long-form pages:

- title, summary and key metadata at top;
- narrow main reading column;
- optional right-hand contents navigation on wide screens;
- collapsible or stacked contents navigation on small screens;
- evidence/provenance section integrated into the article flow;
- related records at the end.

## 6. Page composition sketches

These are structural wireframe descriptions, not finished visual mockups.

### 6.1 Home

    ┌─────────────────────────────────────────────────────────────────┐
    │ ARENA Observatory     Research  Publications  Experiments  ...  │
    ├─────────────────────────────────────────────────────────────────┤
    │ RESEARCH OBSERVATORY                                             │
    │                                                                  │
    │ Studying how agents learn, decide and adapt in changing            │
    │ artificial-life environments.                                  │                                   │
    │ A short, precise explanation of ARENA and the research archive.  │
    │ [Explore research]  [Browse experiments]                         │
    │                                                                  │
    │                         restrained scientific illustration      │
    ├─────────────────────────────────────────────────────────────────┤
    │ RESEARCH IN FOCUS                                                │
    │ A question-led feature with linked investigation and evidence    │
    ├─────────────────────────────────────────────────────────────────┤
    │ RESEARCH AREAS                RECENT RECORDS                     │
    │ Compact topic index           M79–M81 / M82 / M83 / M84–M86      │
    ├─────────────────────────────────────────────────────────────────┤
    │ EVIDENCE & OPEN QUESTIONS      |  RESEARCH PUBLICATIONS             │
    ├─────────────────────────────────────────────────────────────────┤
    │ Research principles · reproducibility · about                   │
    └─────────────────────────────────────────────────────────────────┘

The headline in this sketch is a project-level positioning statement, not a formal experimental research question. Use the hero to communicate the research purpose, not to show a fake dashboard summary. The illustration may be a carefully labelled simulation still, system diagram or abstract scientific motif.

### 6.2 Explore Research

    Title + short explanation
    Search research areas, questions and methods
    ┌───────────────────┬─────────────────────────────────────────────┐
    │ FILTERS           │ Research areas / questions                  │
    │ Domain            │ Each result: title, scope, availability,     │
    │ Method            │ evidence status, linked experiment count     │
    │ Phase             │                                             │
    │ Evidence          │ Empty state / clear filters                 │
    └───────────────────┴─────────────────────────────────────────────┘

Filters are a simple sidebar on desktop and a labelled drawer/dialog on mobile. The result list should prioritise titles and research descriptions over decorative cards.

### 6.3 Experiment record

    Breadcrumbs
    Record ID · Method · Phase/Milestones · Evidence state
    Title
    Research question and concise summary
    Key qualification / limitation
    Contents navigation              Main article
    - Overview                       Design and procedure
    - System                         Configuration and seeds
    - Methods                        Results and analysis
    - Results                        Artifacts and provenance
    - Evidence                       Tests / validation record
    - Limitations                    Reproducibility assessment
    Related questions / findings / publications

A reader should be able to distinguish what is known, what is inferred and what is missing without opening a separate README.

### 6.4 Publication

    Publication ID · Version · Release type · Status
    Title
    Authors / contribution statement (only when confirmed)
    Abstract
    Reading column                   Contents / key metadata
    Question and motivation          Citation
    Background                       Related records
    Methods
    Results and figures
    Analysis
    Limitations
    Reproducibility and artifacts
    Conclusion and references
    Version history

Drafts and candidates should have a clear text status at the top. They must not borrow the visual treatment of an externally released paper.

### 6.5 Findings & Evaluation

Use a curated list or grouped table of bounded claims with their claim type and evidence relationship. Clicking a finding opens its supporting records, metric definitions, calculation and limitations. Comparison visuals should appear only when the compared conditions are genuinely comparable.

## 7. Component language

Build a small component system around research content:

- **Record header:** title, ID, content type, status and key links.
- **Metadata list:** compact label/value presentation.
- **Evidence callout:** direct source, artifact or qualification with its confidence boundary.
- **Reproducibility label:** R0–R5 plus text definition/link; never use a colour-only badge.
- **Claim-type label:** observed, derived, interpreted, hypothesised or unverified.
- **Figure frame:** title, figure, caption, source/evidence link and optional table.
- **Code / commit reference:** copyable, wrapping identifier with link.
- **Related-record list:** explicit relationship wording.
- **Empty / missing state:** clear explanation of what is not available.
- **Version history:** immutable release entries and corrections.

Avoid excessive rounded tiles, gradients, glass effects, neon outlines and pill badges. Use rules, whitespace, typography and small accents to create the hierarchy.

## 8. Motion and interaction

Motion should be purposeful and optional:

- short, subtle transitions for navigation, menu opening and filter changes;
- no scroll-jacking or forced horizontal storytelling;
- no essential information revealed only on hover;
- no auto-playing video or continuous motion in the reading flow;
- provide a reduced-motion mode and remove nonessential animation when requested by the user's operating system;
- make every drag or spatial interaction available through a simpler pointer or keyboard alternative where practical.

Any animated scientific visual must have a static frame and a short textual explanation. A moving diagram must not imply that it represents a measured run unless it does.

## 9. Responsive behaviour

- **Large desktop:** editorial content width, optional side contents navigation, compact filter column.
- **Tablet:** reduce side-by-side panels; keep metadata readable; move filters into a clearly labelled control.
- **Mobile:** one-column layout, short header/menu, stacked metadata, horizontally scrollable tables only when necessary, figure/table alternatives, no hover-only interactions.

Wide tables should either reflow into labelled rows or have a clearly indicated horizontal scroll area. Code blocks must wrap or scroll without causing page-wide overflow. The contents navigation must not cover focused elements.

## 10. Accessibility acceptance requirements

Target WCAG 2.2 AA for the application.

- Semantic landmarks, headings in order, descriptive page titles and skip navigation.
- Full keyboard support for navigation, dialogs, search, filters and charts.
- Persistent, visible focus treatment.
- Sufficient text and non-text contrast; do not rely on colour alone for categories or states.
- Controls sized and spaced for reliable pointer use.
- Dialogs manage focus and can be closed without a pointer.
- Charts provide captions, textual summaries and data tables or equivalent access.
- Figures have useful alternative text; decorative motifs are hidden from assistive technology.
- Respect reduced-motion preferences.
- Ensure content on hover/focus is dismissible, hoverable and persistent when required.
- Test with keyboard-only navigation and at least one screen reader during R1 review.

WCAG 2.2 includes requirements for keyboard operation, minimum contrast, focus visibility and pointer target sizing. [1][2]

## 11. Visual QA criteria

Before release:

- Compare dark and light themes on every page template.
- Check contrast for body text, captions, metadata, borders, chart lines and focus states.
- Check article measure, heading hierarchy, table width and caption spacing.
- Ensure one page does not become a repeated grid of generic cards.
- Ensure status labels are explicit and not visually over-emphasised.
- Ensure charts and diagrams remain useful without interaction.
- Check responsive layouts at narrow phone, tablet and wide desktop widths.
- Test no-motion/reduced-motion behaviour.

## References

[1] W3C, “Web Content Accessibility Guidelines (WCAG) 2.2,” https://www.w3.org/TR/WCAG22/ (accessed 2026-12-22).  
[2] W3C WAI, “Understanding Success Criterion 2.4.7: Focus Visible,” https://www.w3.org/WAI/WCAG22/Understanding/focus-visible (accessed 2026-12-22).
