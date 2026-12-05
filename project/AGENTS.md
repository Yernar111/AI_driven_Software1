# AGENTS.md

## Project scope

This project is a static, single-page personal portfolio for Suinullayev Yernar. It presents verified education, academic disciplines, achievements, interests, technical skills, projects, personal ambitions and professional contact links.

## Architecture

- React + TypeScript + Vite
- `src/App.tsx` owns the page composition and small reusable presentation helpers.
- `src/data/translations.ts` owns all user-facing Russian, Kazakh and English copy.
- `src/index.css` owns the visual system, responsive layout and accessibility states.
- Supplied photographs live in `public/images/` and are referenced as static assets.
- The app has no backend, database, authentication, tracking or registration flow.

## Coding conventions

- Use TypeScript and explicit types for function parameters.
- Use the `@/` alias for imports from `src`.
- Use Lucide React for interface icons.
- Prefer semantic HTML, reusable small helpers and direct, readable CSS.
- Keep content in the translation dictionaries rather than embedding new prose in presentation markup.
- Keep the interface responsive from mobile to desktop.
- Preserve visible focus states and `prefers-reduced-motion` support.
- Keep modal focus inside open dialogs and restore focus to the triggering control after close.
- Provide graceful localized fallbacks for missing local images.
- Do not add packages unless the existing stack cannot reasonably support the requirement.

## Language requirements

- Russian is the default language for a first visit.
- Russian, Kazakh and English must remain complete and switchable.
- Persist the selected language in local storage and update the document `lang` attribute; storage failures must fall back to in-memory state.
- Update page title, description, Open Graph and Twitter metadata with the selected language.
- Keep technical names, model names, repository names and URLs unchanged.
- Do not leave essential copy in only one language.

## Privacy and accuracy constraints

- Do not invent GPA, grades, employment history, dates, metrics, dataset sizes or qualifications.
- Do not publish student IDs, private identifiers, home addresses, phone numbers, private email addresses, passwords, API keys or credentials.
- Use only the supplied original photographs for the portrait, certificates and awards.
- Do not claim ownership of certificate or award designs belonging to issuing organizations.
- Preserve the public LinkedIn and GitHub links provided by the owner.

## Testing conventions

- Unit and integration tests live in `src/test/` and run with Vitest + React Testing Library (`npm test`).
- End-to-end browser tests live in `tests/e2e/` and run with Playwright (`npm run test:e2e`) against the production build.
- Import copy from `src/data/translations.ts` in tests instead of duplicating translated strings; duplicated strings drift when dictionaries change.
- Test rendered behavior through accessible roles and names, not source-code string matching or fragile CSS selectors.
- Restore global state after each test (`src/test/setup.ts` resets mocks, storage, title and meta fixtures); a failed test must not contaminate later tests.
- Do not disable or delete meaningful tests to obtain a passing result; fix the defect the test exposes.
- Generated Playwright output (`test-results/`, `playwright-report/`) is ignored and must not be committed.

## Acceptance criteria

- All main sections remain available through anchor navigation.
- The mobile menu and three-language selector work with keyboard access.
- The portfolio contains all three project descriptions, listed disciplines, achievements, skills and roadmap steps.
- Certificate and award photographs open in a keyboard-accessible viewer with focus trapping, focus restoration, Escape and outside-click dismissal.
- External professional links open safely in a new tab.
- The application remains static with no authentication, backend, database, form submission or data collection.
- No horizontal overflow is introduced at mobile widths.
- `npm run build` completes successfully and creates `dist/`.
- Keep TypeScript at 5.6.3; ESLint packages must officially support the installed TypeScript version.
- After dependency updates run `npm ci`, `npm run build`, `npm run lint`, `npm run typecheck`, `npm audit` and `npm audit --omit=dev`; all must pass with zero vulnerabilities.
- The site remains deployable as static files on InfinityFree.
