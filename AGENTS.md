# ARENA Research Observatory — Contributor Guidance

## Product boundaries

- This repository builds the public-facing ARENA Research Observatory.
- The ARENA simulation and intelligence research engine lives in a separate repository. Never modify ARENA engine code as part of Observatory work.
- The Observatory is a scientific publication, research archive and interactive explanation environment—not a generic SaaS dashboard or live simulation controller.
- Keep research questions, experiment protocols, individual execution runs, evidence, observations, interpretations, hypotheses, findings and publications distinct.
- Never invent experiments, runs, measurements, artifact hashes, provenance, publication status, test results or scientific conclusions.
- Existing evidence Markdown under `evidence/` remains canonical unless a deliberate, reviewed content-source migration is implemented.
- Never expose private checkpoints, ignored local paths, credentials or restricted artifacts.
- Label educational reconstructions and illustrative demonstrations so they cannot be mistaken for ARENA execution or measured research results.

## Engineering conventions

- Use the existing Next.js App Router, TypeScript, React and CSS architecture unless a scoped technical decision justifies a change.
- Prefer Server Components. Add Client Components only for genuine browser interaction.
- Use semantic HTML, accessible names, keyboard support and visible focus styles.
- Respect reduced-motion preferences.
- Keep styles in the shared CSS design-token system. Do not add a component library or animation dependency without a specific, approved use case.
- Avoid dependencies for functionality that can be implemented cleanly with platform APIs.
- Every chart or quantitative figure needs a caption, source/evidence reference, units, sample/aggregation context where relevant, limitations and a non-visual alternative.
- Preserve static-first rendering unless a documented requirement needs runtime services.
- Keep content, validation, reproducibility and publication states distinct.

## Research-content conventions

- `research/` is for reader-facing scientific knowledge and explanatory material.
- `evidence/` is for traceable records, provenance, experiment records and audits.
- `publications/` is for publication candidates, standards, review criteria and manuscripts.
- `docs/` is for maintaining and developing the Observatory itself.
- `architecture/` contains the approved product/technical/design blueprint until its reviewed migration into developer documentation is complete.
- Do not move or rename canonical evidence files without updating every dependent link, registry, loader, route, sitemap and documentation index in the same reviewed change.
- Preserve original ARENA identifiers, source revisions, historical uncertainty and evidence limitations.
- Do not turn future ARENA phases into completed research pages or claim future algorithms are implemented.

## Validation

Before submitting a PR, run:

```powershell
npm run typecheck
npm run lint
npm run build
```

Also run any focused checks introduced by the change, such as Markdown-link integrity, content-registry validation or route checks. Do not claim checks passed unless the commands or CI workflow actually ran successfully. Record checks that could not be run and why.

## Git and pull-request workflow

- `main` is the only permanent development branch and the integration target.
- Do not maintain a persistent `work/*` branch.
- Create a short-lived, descriptively named branch only when required to prepare a pull request (for example, `docs/research-structure`, `fix/markdown-math-rendering` or `refactor/evidence-paths`).
- Open each pull request against `main`; keep each PR focused on one coherent work package.
- Review the complete diff, verify affected links/routes/loaders and inspect CI results before merging.
- Merge approved, passing PRs using **Squash and Merge**. Use a technically descriptive squash title and body, then delete the temporary source branch.
- After each merge, verify the merge result and that `main` points to the expected commit before starting the next work package.
- Do not force-push, rewrite historical commits or commit directly to `main`.

## Commit and PR naming

Use Conventional Commits:

```text
<type>(<scope>): <imperative, specific summary>
```

Allowed types include `feat`, `fix`, `docs`, `refactor`, `test`, `build`, `ci`, `perf`, `style` and `chore`.

Examples:

- `docs(repo): define research and evidence directory responsibilities`
- `refactor(docs): migrate scientific foundations into research tree`
- `fix(markdown): render mathematical expressions consistently`
- `test(content): validate internal links and research registries`
- `feat(visualization): add interactive agent perception explorer`

Use the same Conventional Commit form for PR titles. Be specific about the technical change; avoid vague titles such as `updates`, `misc fixes` or `improvements`. The squash-merge commit should describe the complete PR outcome, not merely repeat an incidental file edit.

## Pull-request description

Every PR should state:

1. **Summary** — what changed.
2. **Rationale** — why the change is needed.
3. **Scope** — files, routes, records or systems affected.
4. **Scientific integrity** — whether any evidence, claims or statuses changed; explicitly state when they did not.
5. **Validation** — exact checks and their outcomes.
6. **Risks / follow-up** — unresolved work, migration notes or known limitations.

Never report a test, browser check, deployment or research run as successful unless it was actually observed.
