# Diagnose and Fix Automated Test Failures

The initial Vitest execution produced:

- 4 test files: 3 failed, 1 passed.
- 36 tests: 21 passed, 15 failed.

The goal is to diagnose and fix these failures properly.

IMPORTANT:
Do not modify working website functionality merely to satisfy incorrect test expectations. Do not delete failing tests, disable assertions or replace meaningful tests with superficial checks.

## 1. Diagnose Failures

First run:

npm test -- --reporter=verbose

Inspect every failure and identify its actual root cause.

Separate:
- Incorrect test assumptions.
- Test environment or setup problems.
- Actual application defects.

## 2. Known Issues to Investigate

### A. Localized Accessible Button Names

The language-switching buttons use accessible names based on the currently selected language.

For example:
- In Russian, the English button is named "Переключить на английский".
- In English, the Kazakh button is named "Switch to Kazakh".
- In Kazakh, the Russian button is named using the Kazakh translation.

Update test helpers so they locate the correct button regardless of the current language.

Do not introduce incorrect or artificial accessible labels just to satisfy tests.

### B. Navigation Tests

The navigation links are generated from a navItems array and rendered dynamically.

Do not test navigation by searching App.tsx for literal JSX strings such as `href="#portfolio"`.

Use React Testing Library or Playwright to inspect the rendered DOM:
- Verify that all eight navigation links exist.
- Verify that each link points to an existing section.
- Verify actual navigation behavior.

Replace brittle source-code string assertions with behavioral tests.

### C. Metadata Test Setup

Review src/test/setup.ts.

Do not indiscriminately clear the entire document head in a way that removes required metadata fixtures.

Ensure the jsdom environment contains the description, Open Graph and Twitter meta elements required by the tests.

Restore the test environment correctly after each test.

### D. Mock Cleanup

Ensure mocked functions are always restored, even when a test fails.

Use appropriate afterEach cleanup and `vi.restoreAllMocks()` where necessary.

A failed test must not contaminate subsequent tests.

### E. External Link Tests

Prefer testing rendered link elements and their actual href, target and rel attributes instead of reading App.tsx as plain text.

### F. Certificate Lightbox

Test the actual lightbox behavior:
- Open an image.
- Close through the close button.
- Close with Escape.
- Close through an outside click.
- Verify focus management and restoration.

Ensure the outside-click test actually targets the overlay rather than the inner image panel.

## 3. Testing Requirements

Preserve the original 15 functional test objectives and improve their implementation.

Tests must verify real application behavior.

Do not weaken test coverage or use hardcoded passing results.

## 4. Run All Checks

After fixing the failures, run:

npm test -- --reporter=verbose
npm run test:coverage
npm run test:e2e
npm run build
npm run lint
npm run typecheck

Fix all actual application and test defects discovered.

If an end-to-end test cannot run because Playwright browsers are unavailable, report this separately instead of claiming success.

## 5. Final Report

Provide:
- Original failure causes.
- Application defects found.
- Test infrastructure changes.
- Number of passing and failing unit tests.
- Playwright results.
- Build, lint and typecheck results.
- Remaining limitations.

Do not claim success unless the corresponding command actually completed successfully.