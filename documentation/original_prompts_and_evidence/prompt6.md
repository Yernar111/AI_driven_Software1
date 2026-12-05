# Add Automated Testing to the Existing Portfolio Project

Implement a maintainable automated testing system for the existing React + Vite + TypeScript personal portfolio website.

IMPORTANT:
- Do not redesign or rebuild the website.
- Do not modify existing functionality unless a defect is discovered.
- Preserve the current architecture and visual design.
- Inspect existing dependencies and scripts before installing anything.
- Avoid unnecessary packages.
- Keep all existing functionality working.

## 1. Testing Tools

Use the following tools where appropriate:

- Vitest for unit and integration tests.
- React Testing Library for React component testing.
- Playwright for end-to-end browser testing.

Reuse existing testing dependencies if they are already installed. Configure only the necessary tools.

## 2. Automated Test Cases

Implement tests for the following scenarios:

1. First visit defaults to Russian.
2. Language switching between Russian, Kazakh and English works correctly.
3. Selected language persists after page refresh.
4. Invalid language preferences safely fall back to Russian.
5. All three translation dictionaries contain consistent keys and structures.
6. University names and abbreviations are correct for all languages.
7. The HTML lang attribute changes correctly between ru, kk and en.
8. Page title and meta descriptions update when the language changes.
9. All navigation links point to existing website sections.
10. All three project descriptions are present and accessible.
11. LinkedIn and GitHub links contain the correct destinations.
12. Certificate images open in the lightbox and can be closed.
13. Lightbox supports Escape, keyboard focus management and focus restoration.
14. Mobile layout does not produce unwanted horizontal scrolling.
15. The website handles unavailable or invalid localStorage gracefully.

## 3. Unit and Integration Testing

Use Vitest and React Testing Library to test application logic and component behavior.

Prioritize:
- Translation dictionary consistency.
- Language initialization.
- Language switching.
- localStorage persistence and error handling.
- Document language and metadata updates.
- Navigation links and section IDs.
- Certificate viewer interaction.
- Accessibility behavior.

Tests should verify actual behavior rather than merely checking that implementation constants exist.

## 4. End-to-End Testing

Use Playwright for realistic browser interactions.

Test:
- Homepage loading.
- Desktop navigation.
- Mobile navigation.
- Language switching.
- Language persistence after refresh.
- Opening and closing certificate images.
- Project section visibility.
- External profile link destinations.
- Responsive layout at representative desktop and mobile viewport sizes.

Use stable selectors and accessible roles instead of fragile CSS selectors whenever possible.

## 5. Test Organization

Create a clear test structure, for example:

- src/test/ — unit and integration tests.
- tests/e2e/ — Playwright end-to-end tests.

Keep test files separate from production components.

## 6. Package Scripts

Add appropriate scripts to package.json:

- npm test
- npm run test:coverage
- npm run test:e2e

Ensure that existing build, lint and typecheck scripts remain unchanged.

## 7. Documentation

Update README.md with:
- Testing tools.
- How to run unit and integration tests.
- How to run end-to-end tests.
- How to generate a coverage report.

Update AGENTS.md with testing conventions and instructions for adding future tests.

## 8. Final Verification

Run:
- npm ci
- npm run build
- npm run lint
- npm run typecheck
- npm test
- npm run test:coverage
- npm run test:e2e

Fix test failures caused by the implementation.

Report the actual number of passing and failing tests. Do not claim tests passed unless they were executed successfully.

Do not fabricate test results or disable tests merely to obtain a passing result.