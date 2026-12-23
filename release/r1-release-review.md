# R1.6 — Release-quality review

**Review status:** source review, preview deployment and HTTP route/header checks recorded; interactive browser, accessibility and performance verification remain pending.  
**Review baseline:** R1.8 application at commit e07a771, with preview build from e768b2a.  
**Release posture:** verified preview, not a production release.

This document records what the repository can establish and what still requires a real browser, hosting project or production environment. A source inspection is not represented as a WCAG audit, performance measurement, penetration test or deployment.

## 1. Responsive and interaction review

| Surface | Source-level observation | Verification status |
|---|---|---|
| Global layout | Shared page shell and responsive CSS breakpoints are present. | Source reviewed; desktop/tablet/mobile visual checks pending. |
| Navigation | Desktop links use a labelled navigation landmark; mobile navigation uses native `details`/`summary` disclosure and links. | Keyboard/browser interaction pending. |
| Skip navigation | A skip link targets the main landmark. | Source reviewed; focus/target behaviour pending browser check. |
| Theme control | Theme preference is stored locally when storage is available; session toggle still works when storage is unavailable. | Source reviewed; both themes need visual contrast review. |
| Research figures | SVG figures include accessible naming and are paired with HTML data tables. | Source reviewed; screen-reader and narrow-screen checks pending. |
| Tables and charts | Wide chart/table containers permit local horizontal scrolling. | Small viewport review pending. |

No screenshots or browser-driven viewport tests are included in this review. Do not mark the responsive acceptance criterion complete until the rendered site has been inspected at representative phone, tablet and desktop widths.

R1.8 adds long-form history and roadmap documents rendered from canonical Markdown, plus a mathematical-foundations page with labelled formula cards and responsive comparison layouts. The new routes have been fetched successfully over the protected preview deployment; this confirms HTTP delivery and server-rendered content, not visual fidelity at device breakpoints.

### 1.1 Deployed route and semantic HTML smoke check

The protected preview at https://arena-research-observatory-14fc0qor7-adora10.vercel.app (deployment dpl_2ktJ4Luu9hWXZwTRZbJKiEuZdiez) was checked after R1.8 integration.

All 13 valid routes returned HTTP 200:
- Home, research index, search, publications index, experiment archive, findings, About, history, mathematics and roadmap.
- Experiment detail: /experiments/arena-p8-m79-m81.
- Publication detail: /publications/ARENA-RP-01.
- Research-area detail: /research/p8-learning-systems.

An intentionally unknown route returned HTTP 404.

Across the 13 valid routes, the server-rendered HTML contained exactly one main landmark and one H1 per route, with no unnamed links and no images missing alt attributes. The four new reader-facing pages (About, history, mathematics and roadmap) had no heading-level jumps. The history table and all four roadmap tables included header cells. The mathematics page exposed 18 role=math elements, each with an aria-label.

These checks verify server-rendered structure and route delivery only. They do not exercise keyboard focus, interactive state, actual screen-reader output, CSS layout at viewport sizes, colour rendering or pointer target dimensions.


## 2. Accessibility review

Implemented or present in source:
- Semantic header, navigation, main and footer landmarks.
- Skip-to-content link.
- Visible `:focus-visible` styling.
- Native mobile disclosure navigation.
- Explicit labels on search inputs and filters.
- Textual figure headings, SVG accessible names, and equivalent data tables.
- Reduced-motion handling, including disabling smooth scrolling and shortening nonessential transitions/animations.

Still required before claiming WCAG 2.2 AA conformance:
- Keyboard-only walkthrough of every route and control.
- Screen-reader review of navigation, search results, figures and tables.
- Contrast measurements for both themes, including muted text, focus rings, borders and chart marks.
- Pointer target-size review at mobile widths.
- Browser checks for zoom/reflow, text spacing and horizontal overflow.

This is a source-level checklist, not a conformance certification.

The mathematical formula cards use a math role and an accessible text label. The long-form documents use semantic heading levels, GFM tables and ordinary links; raw HTML is not enabled in the Markdown renderer. Keyboard-only, screen-reader, zoom/reflow, focus-order and pointer-target testing remain pending.

### 2.1 Colour-token contrast measurement

A WCAG relative-luminance contrast calculation identified two light-theme tokens below the 4.5:1 AA threshold for normal-sized text when measured against the page background:

| Token | Previous value | Previous contrast on `#f4f2ed` | Revised value | Revised contrast on page |
|---|---|---:|---|---:|
| Muted text | `#687680` | 4.18:1 | `#5f6d77` | 4.76:1 |
| Cyan accent | `#147e8b` | 4.28:1 | `#0b6975` | 5.70:1 |

The revised muted token also measures 5.11:1 on the light surface (`#fbfaf7`) and 5.33:1 on white. The revised cyan token measures 6.11:1 on the light surface and 6.38:1 on white. The dark-theme muted and cyan tokens measure 7.41:1 and 10.86:1 respectively on the dark page background.

This is a reproducible calculation against the source-defined colour values, not a rendered-page contrast audit. Component-specific overlays, opacity, chart marks, focus indicators and all text/background pairings still require browser-based verification.

## 3. Performance and build review

The application is static-first and its research registries drive statically generated detail routes. No database, user account service or runtime API is required by the current archive.

The repository's CI workflow runs dependency installation, TypeScript type checking, ESLint and a Next.js production build. The final pull-request run must be checked on the exact PR head before merge.

Not measured in this review:
- Core Web Vitals or Lighthouse scores.
- Real-user performance.
- Bundle-size budgets or route-level JavaScript payloads.
- CDN cache behaviour under production traffic.

Do not publish performance scores until they have been measured against a named deployment and recorded with date, URL, device profile and test conditions.

The R1.8 preview build completed successfully on Node.js 22.x with Next.js 16.5.3. Dependency installation reported zero vulnerabilities. The Vercel build no longer reports the dynamic-filesystem tracing warning after the evidence loader was constrained to the approved evidence/experiments directory. These are build/dependency observations, not Lighthouse or Core Web Vitals measurements.

## 4. SEO and crawl metadata

The application now provides:
- Page titles and descriptions, including record-specific metadata on experiment and publication detail routes.
- Open Graph and Twitter summary metadata.
- A generated `robots.txt` route.
- A generated sitemap built from the public research-area, experiment and publication registries.
- An environment-aware metadata base.

Set `NEXT_PUBLIC_SITE_URL` to the final canonical HTTPS origin before production release. On Vercel, `VERCEL_PROJECT_PRODUCTION_URL` is used as a fallback once the project has a configured production domain. Without either value, the sitemap intentionally returns no URLs and canonical absolute URL generation remains unset; this avoids inventing a domain.

The planned P9–P12 roadmap entries are not emitted as detail-page URLs. The sitemap includes only actual routes represented by the current registries.

The R1.8 sitemap now includes /history, /mathematics and /roadmap. The preview returned HTTP 200 for these routes, /about, /sitemap.xml and /robots.txt. The preview response includes x-robots-tag: noindex, as expected for a non-production Vercel deployment.

## 5. Security and disclosure review

Baseline response headers are configured:
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy` disabling camera, microphone and geolocation
- HSTS with a two-year max age and subdomain coverage; preload is intentionally not enabled before domain ownership and subdomain readiness are reviewed

The framework's `X-Powered-By` header is disabled.

The evidence renderer uses `react-markdown` and `remark-gfm` without enabling raw HTML. The content loader is scoped to canonical public experiment evidence. Search indexes curated public metadata rather than full evidence documents, local paths, ignored outputs or checkpoints.

A strict Content Security Policy is not added in this slice. The current pre-interactive theme initialisation uses an inline script; a robust CSP should use a nonce/hash strategy compatible with the deployed Next.js rendering mode rather than adding a permissive policy that gives a false sense of protection.

The protected preview response was checked directly. It returned X-Content-Type-Options: nosniff, X-Frame-Options: DENY, Referrer-Policy: strict-origin-when-cross-origin, Permissions-Policy: camera=(), microphone=(), geolocation=(), and HSTS with a two-year max age and subdomain coverage. X-Powered-By was absent. The preview also returned x-robots-tag: noindex. The Vercel preview is protected by team access.

This is not a penetration test, dependency audit or hosting security scan. Re-check headers on the deployed response and run dependency/security tooling before a public release.

## 6. Deployment state

The repository is linked to the dedicated Vercel project arena-research-observatory in the connected team. The project is configured for Next.js and Node.js 22.x. No custom domain or production release is configured.

**Verified preview**
- Preview URL: https://arena-research-observatory-3ds1qjje3-adora10.vercel.app
- Deployment ID: dpl_9z5MdNDSmMeJzB3EYFExXr4KgtHY (R1.8 code preview); follow-up status/HTML preview: dpl_2ktJ4Luu9hWXZwTRZbJKiEuZdiez
- Source commit: e768b2a371dd7f560b62ca30596a2260dbdd0d15
- Merged PR: #17 — R1.8, squash-merge commit e07a771f0a4f509821c4ae7953ab3e86678ab034
- PR-head CI: run 151 passed (typecheck, ESLint, production build)
- Main-branch CI: run 152 passed (typecheck, ESLint, production build)

The preview is protected by the team's Vercel access settings. HTTP checks confirmed that /history, /mathematics, /roadmap, /about, /sitemap.xml and /robots.txt return HTTP 200. The preview is explicitly noindex.

**Production protection**

The project uses an Ignored Build Step that skips deployments from the main branch. This was verified against the R1.8 main commit: Vercel canceled the production-target deployment because the guard returned exit code 0. No production deployment was released. This is a temporary preview-first safeguard, not a substitute for a deliberate release procedure.

Before public release:
1. Complete interactive desktop, tablet and mobile browser inspection; keyboard-only and screen-reader testing.
2. Complete rendered contrast, zoom/reflow, focus, text-spacing and pointer-target checks.
3. Measure Lighthouse/Core Web Vitals and route/bundle performance against a named deployment and documented test conditions.
4. Configure NEXT_PUBLIC_SITE_URL to the chosen canonical HTTPS origin and verify canonical metadata/sitemap against it.
5. Record the final release snapshot and rollback target.
6. Only after separate authorisation, remove or change the main-branch deployment guard and make a production release from the reviewed main revision.

No custom domain is assumed or configured here.

## 7. Release snapshot and rollback

The immutable release snapshot must record:
- release tag/version;
- exact `main` commit SHA;
- merged pull request;
- final PR-head CI run;
- production deployment ID and URL (when deployed);
- canonical site URL and release date;
- known limitations and any post-release checks.

Rollback procedure:
1. Identify the last known-good production deployment and its source commit.
2. Use the hosting provider's deployment rollback/promote mechanism to restore that known-good deployment, if available.
3. Verify the restored URL, key routes, headers and runtime status.
4. If a source correction is required, make a reviewed follow-up PR. Do not rewrite or force-push the release history.
5. Record the incident, affected release, rollback target and corrective PR.

For Vercel, rollback/promote actions must target the verified Observatory project and team. Do not use a similarly named project or any ARENA engine deployment.

## 8. Acceptance summary

| Requirement | Status |
|---|---|
| Responsive source review | Source reviewed; preview routes delivered; visual viewport checks pending |
| Accessibility source review | Source and structural HTML reviewed; keyboard, screen-reader and rendered contrast checks pending |
| Reduced-motion support | Implemented in source; browser preference test pending |
| Production build and static route generation | PR-head and main-branch CI passed; Vercel preview build READY |
| Metadata and social cards | Implemented; canonical origin configuration for public release pending |
| Robots and sitemap | HTTP 200 verified; preview is noindex; final public origin pending |
| Baseline security headers | Verified on protected preview responses |
| Security/disclosure source review | Reviewed; external scans/penetration test not performed |
| Preview deployment | READY; deployment ID, source commit and PR recorded above |
| Production deployment | Intentionally blocked; no production release performed |
| Release snapshot | Template established; production-specific fields remain pending |
| Rollback path | Procedure documented; no production deployment exists to roll back |

**R1.6 is not complete for public release until the pending browser, hosting and deployment checks are actually performed.** R0.2 evidence-foundation and R0.3 reproducibility-audit carryovers remain separate work; this release review does not close them.
