# R1.6 — Release-quality review

**Review status:** source-level release review recorded; deployment and browser verification remain pending.  
**Review baseline:** R1.5 application at the start of this work package.  
**Release posture:** build candidate, not a production release.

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

## 4. SEO and crawl metadata

The application now provides:
- Page titles and descriptions, including record-specific metadata on experiment and publication detail routes.
- Open Graph and Twitter summary metadata.
- A generated `robots.txt` route.
- A generated sitemap built from the public research-area, experiment and publication registries.
- An environment-aware metadata base.

Set `NEXT_PUBLIC_SITE_URL` to the final canonical HTTPS origin before production release. On Vercel, `VERCEL_PROJECT_PRODUCTION_URL` is used as a fallback once the project has a configured production domain. Without either value, the sitemap intentionally returns no URLs and canonical absolute URL generation remains unset; this avoids inventing a domain.

The planned P9–P12 roadmap entries are not emitted as detail-page URLs. The sitemap includes only actual routes represented by the current registries.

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

This is not a penetration test, dependency audit or hosting security scan. Re-check headers on the deployed response and run dependency/security tooling before a public release.

## 6. Deployment state

The Git repository is not currently linked to a Vercel project in the connected Vercel team context. No preview URL or production deployment is claimed by this review.

Before release:
1. Link the repository to the intended hosting project and verify the correct team, project root and production branch.
2. Configure `NEXT_PUBLIC_SITE_URL` to the chosen canonical HTTPS origin.
3. Deploy a preview from the reviewed release candidate.
4. Inspect the preview in desktop, tablet and mobile browsers; test all route families, search, themes, 404 behaviour, sitemap and response headers.
5. Record the preview URL, deployment ID, source commit and CI run.
6. Only then make a separately authorised production release from the reviewed `main` revision.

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
| Responsive source review | Reviewed; rendered viewport verification pending |
| Accessibility source review | Reviewed; keyboard/screen-reader/contrast verification pending |
| Reduced-motion support | Implemented in source; browser preference test pending |
| Production build and static route generation | Must be verified by final PR-head CI |
| Metadata and social cards | Implemented; canonical origin configuration pending |
| Robots and sitemap | Implemented; requires canonical production origin |
| Baseline security headers | Implemented; deployed response verification pending |
| Security/disclosure source review | Reviewed; external scans/penetration test not performed |
| Preview deployment | Pending; no Vercel project linked at review time |
| Production deployment | Not performed |
| Release snapshot | Template established; deployment-specific fields remain pending |
| Rollback path | Procedure documented; no production deployment exists to roll back |

**R1.6 is not complete for public release until the pending browser, hosting and deployment checks are actually performed.** R0.2 evidence-foundation and R0.3 reproducibility-audit carryovers remain separate work; this release review does not close them.
