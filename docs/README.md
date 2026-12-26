# Observatory Development Documentation

This directory contains documentation for building, maintaining and releasing the ARENA Research Observatory. It is distinct from the scientific knowledge in [`research/`](../research/README.md), the canonical scientific record in [`evidence/`](../evidence/README.md), and the publication framework in [`publications/`](../publications/README.md).

## Development references

- [Contributor guidance](../AGENTS.md) — engineering boundaries, validation, Git workflow and commit/PR conventions.
- [Research and documentation authoring guide](content-authoring.md) — canonical content locations, evidence vocabulary, mathematical notation, links, figures and review criteria.
- [Observatory roadmap](../ROADMAP.md) — current development priorities and the distinction between Observatory work and ARENA's P1–P12 research roadmap.
- [Content link validation](../scripts/check-markdown-links.mjs) — dependency-free local Markdown path checker run by CI.
- [Architecture blueprint](architecture/README.md) — information architecture, technical blueprint, visual design system, reference research and visualisation register.
- [R0 foundation review](../R0/README.md) — historical record of the approved Observatory foundation.
- [Release-quality review](../release/r1-release-review.md) — release gates, verification status, deployment safeguards and rollback procedure.

## Repository responsibilities

| Directory | Responsibility |
|---|---|
| [`research/`](../research/README.md) | Reader-facing scientific explanations and mathematical foundations. |
| [`evidence/`](../evidence/README.md) | Canonical experiment records, provenance, audits and reproducibility. |
| [`publications/`](../publications/README.md) | Publication candidates, standards, templates and review. |
| [`architecture/`](architecture/README.md) | Approved product, information, technical and visual-design blueprint. |
| [`app/`](../app) | Next.js routes, page components and application content registries. |

## Working principles

- Preserve the distinction between ARENA, the research engine, and the Observatory, its publication and exploration layer.
- Treat historical development records as historical evidence; do not silently rewrite their original decisions.
- Keep the application static-first and evidence-linked.
- Verify all affected links, loaders, routes and generated metadata when moving canonical content.
- Never claim release readiness from source inspection or a successful build alone.
