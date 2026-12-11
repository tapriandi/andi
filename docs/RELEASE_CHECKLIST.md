# Release checklist — portfolio Phase 6

Authorized locally on 2026-12-09. **Not deployed; public release blocked pending owner content, rights and real-device review.** QA result: `PHASE_6_REPORT.md`.

## Reproduce locally

Use Node.js 24 and npm with committed/supplied `package-lock.json`. No environment variables, database or API credentials are required. Do not run dev and production build together against `.next`.

```sh
npm ci
npm run typecheck
npm test
npm run build
npm run test:browser
npm run start -- --hostname 127.0.0.1
# http://127.0.0.1:3002
```

Browser suite needs installed Playwright Chromium. If absent, install with `npx playwright install chromium` after permission to download. Browser suite owns production port 3012. Default start port is 3002. Use `npm run start -- --hostname 127.0.0.1 --port 8080` if another local port is needed. Explicit Next.js roots prevent parent lockfiles from widening build/tracing scope.

## Release blockers

- Owner must supply/approve biography, actual skills, project roles/contributions/status/links, employment dates/disclosure and contact channels in `src/data/portfolio.ts`. Current source contains verified name/headline only; remaining sections honestly show pending content. Achievements may remain empty/hidden.
- Confirm preferred public language and final copy. Never infer identity/contact from sibling repositories.
- Confirm rights to local procedural/source code and any employer/client disclosures. No repository license grants have been established; do not describe project as open source.
- Test physical iPhone/Safari, Android/Chrome and hardware-backed desktop browsers. Record device/OS/browser, loading, movement, touch/scroll, rotation, context loss, screen reader behavior and sustained frame pacing/thermal impact. Chromium mobile emulation does not meet this gate.
- Manual screen-reader and contrast audit, OS background/resume and genuine GPU context-loss recovery remain required. Automated semantic/focus tests are bounded coverage, not WCAG certification.
- Explicit owner permission for publication, hosting account/domain, content upload and any analytics. No deployment executed by this work.

## Asset and dependency review

Current world uses local procedural geometry in `PortfolioIsland.tsx` and `Avatar.tsx`. No `public/` assets, imported models, textures, fonts, HDRI or audio. No audio controls are offered; add audio only with licensed files, user gesture and mute.

Installed direct runtime dependencies reviewed from package metadata: `@react-three/drei` 10.7.9, `@react-three/fiber` 9.8.2, `next` 16.5.1, `react`/`react-dom` 19.2.9, `three` 0.187.0, `zod` 4.6.7, `zustand` 5.1.0: all declare MIT. Retain dependency copyright/license notices when distributing. Direct metadata review is not a full transitive legal/security audit; run organizational dependency/license/vulnerability checks before publication. No external audit service was contacted.

Legacy farming source, tests and `farm-island:v1` saves remain unchanged. Legacy browser suite is retained but not run against replaced portfolio route; domain farming tests still run.

## Deployment instructions — only after separate permission

1. Resolve blockers above. Run local checks from clean install; retain build/test evidence and approved content snapshot.
2. Choose a Node.js-capable host, Node.js 24, project directory as application root. Install with `npm ci`, build with `npm run build`. Start with `npm run start -- --hostname 0.0.0.0 --port "$PORT"` when host supplies `PORT`; otherwise set explicit port. Do not use `next dev` in production.
3. Put HTTPS/reverse proxy in front of Node process; keep host credentials outside source. Upload only approved project/build files, never sibling directories or local credentials. Current configuration is Node deployment, not a verified static-export setup.
4. Verify `/`, `/classic`, `/explore`, hard refresh, no-JavaScript Classic, WebGL-disabled fallback and contact/project destinations on deployed HTTPS origin. Check browser console, missing assets, narrow layouts and physical devices. Validate any added public URLs and media permissions again.
5. Keep previous approved build available for rollback; switch traffic back if smoke checks fail. Do not overwrite browser storage or remove legacy source as part of rollout.

No CI, hosting credentials, analytics, privacy tracking, monitoring service or speculative deployment dependency added. Add only when chosen hosting/release process requires it.
