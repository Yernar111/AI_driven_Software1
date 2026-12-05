# Agentic Code Review — Decisions

Record of the 2025-12 code review findings and the actions taken. Findings follow the IDs from the review report.

## F-01, F-02 — Playwright test improvements — Accepted

The end-to-end homepage test asserted the `h1` contains the student's name, but the homepage `h1` is the translated hero headline ("Расти — это то, что действительно важно."); the name appears in the header brand. All translated strings were also hand-duplicated in the spec, which caused the drift.

Implemented: `tests/e2e/portfolio.spec.ts` now imports `translations` from `src/data/translations.ts` and derives every assertion (headline, nav labels, switcher names, dialog strings, project titles) from the dictionaries. The homepage test asserts on `hero.headline`. Verified by executing the suite (see Verification).

## F-05 — Placeholder share image — Accepted

`index.html` pointed `og:image` / `twitter:image` at `https://bolt.new/static/og_default.png`, a scaffolding placeholder outside the owner's control.

Implemented: both tags removed. Localized titles and descriptions remain. An absolute, project-owned sharing image can be added after a domain is deployed.

## F-09 — Testing documentation and artifacts — Accepted

The testing scripts existed but README/AGENTS documented nothing about them, and generated Playwright artifacts sat in the project root.

Implemented:

- `README.md` gained a "Testing" section: tools, unit/integration command (`npm test`), coverage command (`npm run test:coverage`), end-to-end command (`npm run test:e2e`), and the prerequisites (build first, `npx playwright install` once).
- `AGENTS.md` gained "Testing conventions": file locations, dictionary-first test copy, behavioral accessible-role assertions, per-test state restoration, and the rule against disabling tests to force a pass.
- Deleted the generated `test-results/` directory and added `test-results/` and `playwright-report/` to `.gitignore`.

## F-04 — Font hosting — Accepted (corrected scope)

The review originally suggested self-hosting to cut a third-party request. Corrected per instruction: Google Fonts is not claimed to "track" visitors; the motivation is removing an unnecessary third-party request and render-blocking dependency before static deployment.

Licensing verified from primary sources: both families are under the SIL Open Font License 1.1 — "Copyright 2020 The DM Mono Project Authors" (OFL-dmmono.txt) and "Copyright 2018 The Manrope Project Authors" (OFL-manrope.txt). OFL 1.1 permits redistribution and self-hosting provided the license accompanies the fonts; both license texts are stored in `public/fonts/`.

Implemented:

- Downloaded the exact WOFF2 subsets the site actually uses from Google's own CDN: Manrope variable (weights 400–800 in one file) in `cyrillic` and `cyrillic-ext` subsets (Russian and Kazakh content), and DM Mono 400/500 in `latin` and `latin-ext` subsets.
- Replaced the `@import url('https://fonts.googleapis.com/…')` in `src/index.css` with local `@font-face` declarations using the same `unicode-range` splitting and `font-display: swap`. Typography and visual appearance are unchanged (same families, same weights).
- No new dependencies; fonts are static assets served from `public/fonts/` and emitted into `dist/fonts/`.

## F-10 — Vite `base` — Rejected

Making the build path-agnostic (`base: './'`) was declined: the target deployment is the domain root on InfinityFree, where the current default is correct, and changing it adds a non-verifiable variable for a scenario that does not apply.

## Verification

Executed after these changes; results recorded in the delivery report of the same session:

- `npm test` — unit/integration suite passing.
- `npm run build` — passes; `dist/` includes `fonts/` with the six WOFF2 files.
- `npm run lint`, `npm run typecheck` — pass.
- `npm run test:e2e` — full Chromium + WebKit run; counts reported in the delivery report.
