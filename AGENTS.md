# ARENA Research Observatory — Contributor Guidance

## Product boundaries

- This repository builds the public-facing Research Observatory.
- The ARENA simulation engine lives in a separate repository. Do not modify it from Observatory tasks.
- The Observatory is a scientific archive and publication/exploration layer, not a generic SaaS dashboard or live simulation controller.
- Preserve the difference between a research record and an individual execution run.
- Do not invent experiments, runs, findings, artifact hashes, provenance, publication status or test results.
- Existing evidence Markdown under `evidence/` remains the canonical source of truth until a deliberate, reviewed content-loader migration is implemented.
- Never expose private checkpoints, ignored local paths, secrets or restricted artifacts.

## Engineering conventions

- Use Next.js App Router, TypeScript and React.
- Prefer Server Components. Add Client Components only for genuine browser interaction.
- Use semantic HTML, accessible names, keyboard support and visible focus styles.
- Respect reduced-motion preferences.
- Keep styles in the shared CSS design-token system; do not add a component library without a scoped reason.
- Avoid adding dependencies for functionality that can be implemented cleanly with platform APIs.
- Every chart or quantitative figure needs a caption, source/evidence reference, units and a non-visual alternative.
- Keep content, validation, reproducibility and publication states distinct.

## Validation

Before submitting a PR, run:

```powershell
npm run typecheck
npm run lint
npm run build
```

Do not claim checks passed unless the commands or CI workflow actually ran successfully.

## Git workflow

- Use the persistent `work/observatory` branch.
- Open a separate PR for each coherent work package.
- Review the entire PR diff before merging.
- Merge every PR using **Squash and Merge**.
- After merging, reset `work/observatory` to the latest `main` commit and verify both refs are identical.
- Do not create additional feature branches.
