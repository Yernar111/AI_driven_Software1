Act as an independent senior software engineer and perform a comprehensive code review of the existing personal portfolio website.

**IMPORTANT: This is a review-only task. Do not modify, delete or rewrite any project files. First inspect the implementation and provide an evidence-based report.**

## 1. Project Context

The project is a static single-page personal portfolio for Suinullayev Yernar, a third-year Computer Technology and Software student at KBTU.

Target audience: recruiters and IT professionals.

Technology stack includes React, TypeScript, Vite, Tailwind CSS, Vitest, React Testing Library and Playwright. Check the actual installed versions in the repository.

The website must remain compatible with static hosting on InfinityFree.

## 2. Repository Inspection

Inspect the relevant project files, especially:

- `src/App.tsx`
- `src/data/translations.ts`
- `src/index.css`
- `src/main.tsx`
- `src/test/` and `tests/e2e/`
- `package.json` and `package-lock.json`
- `index.html`
- Vite, Vitest and Playwright configurations
- `README.md` and `AGENTS.md`

## 3. Review Scope

Evaluate the implementation against the following areas.

**A. Functional Requirements**

Verify FR-01–FR-09:
- Homepage and navigation.
- Russian, Kazakh and English language switching.
- Education and academic achievements.
- Hobbies and activities.
- Skills and projects.
- Future plans.
- LinkedIn and GitHub links.

Also check Russian as the default language, language persistence, localized university names, dynamic page metadata and certificate lightbox functionality.

**B. Security and Privacy**

Inspect:
- Exposed credentials, API keys and secrets.
- Vulnerable or unnecessary dependencies.
- External link security.
- localStorage error handling.
- Personal data exposure and unnecessary data collection.
- Unsafe HTML rendering or potential script injection.
- Static hosting compatibility.

The project intentionally has no backend, database, authentication or contact forms. Do not recommend adding unnecessary infrastructure.

**C. Accessibility**

Check semantic HTML, heading hierarchy, keyboard navigation, focus indicators, image alt text, color contrast, mobile navigation, lightbox focus management, Escape-key behavior and reduced-motion support.

**D. Maintainability and Testing**

Evaluate React component structure, TypeScript quality, translation consistency, code duplication, separation of content and presentation, error handling, dependency management, automated test quality and project documentation.

## 4. Existing Verification Evidence

The project owner reports that:
- Build, lint and TypeScript checks pass.
- Automated unit and Playwright tests pass.
- `npm audit` reports no remaining vulnerabilities after dependency updates.
- All 13 manual tests were completed successfully by another person.

Treat these as reported results, not independently verified facts. Inspect available evidence and do not fabricate verification results.

## 5. Required Review Report

For every finding or recommendation, provide:

1. Unique ID.
2. Category: Functional, Security, Accessibility or Maintainability.
3. Severity: Critical, High, Medium or Low.
4. Relevant file and line number, where available.
5. Specific code evidence or observation.
6. Related requirement or test ID.
7. Recommended action.
8. Reason and potential trade-offs.
9. Confidence level.

Clearly distinguish:
- Confirmed defects.
- Potential risks.
- Optional improvements.
- Suggestions that could introduce unnecessary complexity.

Provide a concise executive summary and a prioritized list of recommendations.

Focus on genuine issues. Do not invent problems merely to produce more findings.

**Final restriction: Do not make any code changes. Only inspect the project and return the review report. Wait for approval before implementing any recommendation.**