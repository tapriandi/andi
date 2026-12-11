# Phase 3 — portfolio content verification

## Status
Implemented and rechecked 2026-12-09. Phase 3 acceptance checks passed. Stop before Phase 4; Classic remains a separate approval gate.

## Delivered scope verified
- One Zod-validated typed source supplies profile, skills, projects, experience, achievements and contact. Explore reads that source through the shared semantic section renderer.
- Unknown owner details remain pending; no project, employment, contact, achievement or skill-rating claims are fabricated. Empty achievements stay hidden.
- Validation rejects malformed or duplicate IDs, dangling project references, unsafe external URLs, invalid dates and ranges, unapproved media, and invalid email addresses. External links render with `noopener noreferrer`; content is escaped as plain text.
- Project details use native `<details>`; experience uses an ordered semantic list; contact is sourced once. Dialog supports focus entry, focus return, Escape and mobile scrolling; movement pauses while open.
- Added a local-media test that rejects missing files, traversal beyond `public/`, external-style paths and query/fragment suffixes. Approved media list is empty, so no personal or unlicensed asset was introduced.
- Added browser coverage for small-screen dialog scrolling, initial focus, Escape close and focus return.

## Changed files in this verification
- `tests/content.test.ts`
- `tests/browser/portfolio.spec.ts`
- `docs/PHASE_3_REPORT.md`
- `docs/ROADMAP.md`

No application dependencies changed or installed. Legacy farming source and saves were not modified.

## Verification
- `npm run typecheck` — passed.
- `npm test` — passed: 24 Vitest tests plus 2 foundation tests.
- `npm run build` — passed.
- `npm run test:browser` — passed: 5 Chromium tests, including existing navigation, touch, fallback and save-preservation flows plus the new mobile dialog test.

Browser checks use Chromium/software WebGL and synthetic content fixtures; they are not physical-device accessibility or hardware-GPU certification. Build/browser tooling reports existing `/Users/andi/package-lock.json` tracing-root warning; parent lockfile was not changed.

## Remaining limits and next gate
- Owner has not supplied verified biography, skills, projects, experience, achievements, contact details, public language or approved imagery. Corresponding sections stay pending or hidden.
- Local-image existence check is exercised against the approved image manifest; manifest currently contains no images.
- Phase 4 Classic route, no-WebGL-independent Classic reading experience and cross-mode parity are not implemented or tested.
- Await separate approval before Phase 4. No deployment or publication performed.

pony tail: no external-asset host checks because no remote images are approved; add host policy and availability validation only if owner approves remote imagery.
