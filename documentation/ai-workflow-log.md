# AI Workflow Log

## Project

**Project:** Multilingual personal portfolio website for Suinullayev Yernar  
**AI development tool:** Bolt.new  
**Model:** Not identified in the saved prompts or the supplied response PDF.  
**Project approach:** Iterative AI-assisted development, testing, debugging, refactoring, and independent review.

## Purpose and evidence

This log records the ten saved prompt-and-response exchanges used during the development of the portfolio. The original prompts are preserved separately in `initial-prompt.md` and `prompt1.md` through `prompt9.md`. The response summaries below are based on the supplied `responses.pdf`.

The log distinguishes between work that Bolt **reported** as completed and work for which the PDF contains a specific result. A reported result is not presented as an independently reproduced test. Where a response capture does not include a final command output or test count, that limitation is stated explicitly.

The six workflow categories used in this log are:

- **Planning** - defining the website's purpose, audience, requirements, scope, and constraints.
- **Implementation** - generating or changing application functionality and content.
- **Testing** - designing, running, and reporting tests or other verification checks.
- **Debugging** - diagnosing and correcting defects or failed tests.
- **Refactoring** - improving code structure, translations, dependencies, and documentation.
- **Review** - evaluating functionality, security, privacy, accessibility, and maintainability.

## Interaction log

### 1. Initial website specification and implementation

**Prompt file:** `initial-prompt.md`  
**Categories:** Planning, Implementation  
**Response evidence:** `responses.pdf`, page 1

**Objective and context provided**

The initial prompt defined the portfolio's target audience as IT professionals, AI/ML engineers, and recruiters. It specified a single-page portfolio built with React, Vite, TypeScript, and maintainable CSS, with anchor navigation and reusable components. It also established the target deployment environment: static hosting on InfinityFree, with production output in `dist` and no backend, database, authentication, or paid services.

The prompt supplied the personal and academic information, completed subjects, achievements, hobbies, technical skills, three AI/ML projects, GitHub repositories, LinkedIn profile, and a five-stage career roadmap. It required complete Russian, Kazakh, and English support, with Russian as the default language and language preference persistence. It also set privacy constraints and prohibited fabricated qualifications, performance metrics, or personal information.

**Bolt response and reported outcome**

Bolt reported that it inspected the starter project and replaced the starter screen with a complete multilingual portfolio. Its response described the dark editorial visual direction, responsive layouts, portrait and certificate images, project cards, education and skills sections, roadmap, contact links, and three language dictionaries. Bolt also reported adding `README.md` and `AGENTS.md`, completing type and lint checks, and generating a static production build in `dist` for InfinityFree hosting.

**Evidence note**

The response capture contains a completion summary and statements that the build, type checking, and linting passed. The PDF does not include the full terminal output for these checks.

### 2. Focused functional and multilingual refinement

**Prompt file:** `prompt1.md`  
**Categories:** Implementation, Refactoring, Testing  
**Response evidence:** `responses.pdf`, page 2

**Objective and context provided**

The prompt asked Bolt to preserve the existing design and refine specific areas rather than rebuild the website. The requested changes were:

- Make certificate and award images open in an accessible lightbox with close-button, Escape, and outside-click behavior.
- Use the correct full university names and abbreviations in English, Russian, and Kazakh.
- Move remaining user-facing hardcoded strings into the translation dictionaries, including disciplines, achievement descriptions, project bullet points, and accessibility labels.
- Add Hobbies and Skills to navigation.
- Remove the unused `@supabase/supabase-js` dependency.
- Recheck the language versions, image viewer, navigation, build, lint, and type checking.

**Bolt response and reported outcome**

Bolt reported identifying hardcoded labels, an English university abbreviation reused in other language versions, and a certificate strip that was not interactive. It updated the shared translation structure, localized names and content, and implemented accessible modal behavior while preserving the visual design. The response also records a Kazakh dictionary punctuation issue found during refinement and says it was corrected. Bolt then reported that the required checks passed and that localized footer names and documentation received a final accuracy review.

**Evidence note**

The response describes the changes and reports successful checks, but the PDF does not show the full command output or a test-by-test result list.

### 3. Clean-install and project verification

**Prompt file:** `prompt2.md`  
**Categories:** Testing, Review  
**Response evidence:** `responses.pdf`, page 3

**Objective and context provided**

The prompt requested a technical verification without redesigning the site. Bolt was asked to run `npm ci`, `npm run build`, `npm run lint`, and `npm run typecheck`; verify the `dist` output and image assets; inspect dependencies, placeholders, fabricated information, secrets, `README.md`, and `AGENTS.md`; and report only results actually obtained.

**Bolt response and reported outcome**

Bolt reported that the lockfile installation succeeded and that the build, lint, and type checks passed. It also reported that:

- The production `dist` directory was recreated.
- All five supplied images were present in the generated output.
- The installed top-level packages matched the manifest.
- The Bolt Database package was absent from `package.json` and `package-lock.json`.
- No placeholder content, fabricated credentials, or exposed secrets were found.
- `README.md` and `AGENTS.md` matched the static multilingual portfolio.

The response also disclosed that npm initially reported 13 audit advisories. Bolt stated that no fixes were made during this verification-only pass because dependency changes were outside that prompt's scope.

**Evidence note**

The response explicitly lists the commands and their reported outcomes. The 13 audit advisories are recorded as an issue identified at this stage, not as the final dependency state.

### 4. Localized metadata and translation consistency

**Prompt file:** `prompt3.md`  
**Categories:** Implementation, Refactoring, Testing, Review  
**Response evidence:** `responses.pdf`, page 4

**Objective and context provided**

The prompt required localized page titles and descriptions, plus dynamic updates to the document title, meta description, Open Graph tags, Twitter tags, and HTML language attribute. It also requested a full translation-completeness audit, matching dictionary structures and array lengths, correct university naming, preservation of the visitor's scroll position during language changes, and UTF-8 verification for Russian and Kazakh characters.

The prompt explicitly prohibited claiming that deployed-site verification had been completed before deployment.

**Bolt response and reported outcome**

Bolt reported implementing Russian, Kazakh, and English metadata and connecting metadata updates to language selection. It stated that Russian remained the HTML fallback, that `document.lang` and metadata changed with the selected language, and that the language switch did not reset scroll position. Bolt also reported that the three translation dictionaries remained structurally aligned, that no essential untranslated text or encoding replacement characters were found, and that the build, lint, and type checks passed.

**Evidence note**

The response explicitly states that no deployed-site verification was performed. The reported checks apply to the local project at this stage.

### 5. Storage reliability, lightbox accessibility, and error handling

**Prompt file:** `prompt4.md`  
**Categories:** Implementation, Refactoring, Review, Testing  
**Response evidence:** `responses.pdf`, page 5

**Objective and context provided**

The prompt asked for safe handling of unavailable or invalid `localStorage`, robust language preference fallback, accessible lightbox focus management, graceful image/resource failure behavior, a security and dependency review, and documentation updates where needed. It reiterated that the site must not gain a backend, authentication, database, or contact form.

**Bolt response and reported outcome**

Bolt reported finding two concrete hardening opportunities: storage access could throw in restricted browser contexts, and the lightbox did not manage or restore keyboard focus. It stated that it added safe storage helpers with an in-memory fallback, moved focus into the dialog, kept keyboard focus within it, restored focus to the originating certificate button, and preserved Escape and outside-click closing. It also reported adding localized fallback behavior for failed local images and updating the implementation guidance to reflect the changes.

**Evidence note**

The supplied response page shows the implementation and documentation work, followed by a statement that Bolt was reinstalling from the lockfile before running build, lint, and type checks. It does not show the final command results for this specific exchange; therefore, this log does not mark those checks as confirmed by that page.

### 6. Dependency security update

**Prompt file:** `prompt5.md`  
**Categories:** Refactoring, Testing, Review  
**Response evidence:** `responses.pdf`, page 6

**Objective and context provided**

The prompt requested a non-breaking dependency security update using `npm audit fix` without `--force`. It specifically asked Bolt to resolve the TypeScript ESLint compatibility warning while retaining TypeScript 5.6.3 if possible, inspect dependency changes, and rerun installation, build, lint, type checking, and both full and production-only audits.

**Bolt response and reported outcome**

Bolt reported that it ran `npm audit fix` without `--force`, resolving the 13 previously reported advisories. It stated that no runtime dependency was changed, TypeScript remained at 5.6.3, and the related TypeScript ESLint packages were updated from 8.8.1 to 8.74.0 to support that TypeScript version. It also reported that the package count changed from 272 to 244 after duplicate transitive packages were removed.

The response listed the following command results:

| Command | Result reported by Bolt |
|---|---|
| `npm ci` | Installed 243 packages; 0 vulnerabilities |
| `npm run build` | Passed; generated `dist` and included all five images |
| `npm run lint` | Passed with no warnings |
| `npm run typecheck` | Passed |
| `npm audit` | 0 vulnerabilities |
| `npm audit --omit=dev` | 0 vulnerabilities |

Bolt also noted that ESLint 9.39.5 printed a deprecation notice. It described this as an upstream package notice rather than a vulnerability and kept the existing major version to avoid an unnecessary breaking change.

**Evidence note**

This is the most detailed dependency-verification response in the PDF because it provides a command-by-command result summary and describes the dependency changes.

### 7. Automated testing infrastructure

**Prompt file:** `prompt6.md`  
**Categories:** Implementation, Testing  
**Response evidence:** `responses.pdf`, page 7

**Objective and context provided**

The prompt asked Bolt to establish a maintainable test system using Vitest, React Testing Library, and Playwright where appropriate. It specified 15 functional test objectives covering language initialization and switching, persistence, dictionary consistency, metadata, navigation, projects, external links, the certificate lightbox, responsive layout, and storage failure behavior.

It also specified test locations (`src/test/` and `tests/e2e/`), package scripts, documentation updates, and a requirement to report real test counts without disabling meaningful tests.

**Bolt response and reported outcome**

Bolt reported inspecting the source code, translation strings, and TypeScript configuration before setting up testing dependencies. The response records creation of the Vitest configuration, setup file, unit/integration tests, application integration tests, Playwright configuration, and end-to-end tests. During test authoring, Bolt noted two issues in an application test (`screen.querySelector` was not available and `vi` needed to be imported) and reported correcting them.

**Evidence note**

This page documents the test infrastructure work and test-authoring corrections. The actual unit-test totals and coverage result are reported in the subsequent debugging exchange.

### 8. Diagnosis and repair of automated test failures

**Prompt file:** `prompt7.md`  
**Categories:** Debugging, Testing, Refactoring  
**Response evidence:** `responses.pdf`, page 8

**Objective and context provided**

The prompt supplied the initial failure state: three of four test files failed, with 21 of 36 tests passing and 15 failing. It instructed Bolt to inspect actual failures, distinguish test assumptions from application defects, preserve the original functional test objectives, and avoid deleting or weakening tests.

It directed particular attention to localized accessible button names, dynamically rendered navigation, metadata fixtures, mock cleanup, external-link behavior, and accurate lightbox outside-click and focus tests.

**Bolt response and reported outcome**

Bolt attributed the failures to test assumptions and test-environment problems: test helpers used incorrect localized button names; setup code removed required metadata elements from the document head; a `localStorage` spy was not reliably restored; and some tests inspected `App.tsx` source strings instead of rendered behavior. Bolt reported correcting the helpers and setup, replacing source-string checks with rendered DOM tests, and renaming JSX-containing test files to `.tsx`.

The response then reported:

- **39 of 39 unit tests passed.**
- **87% statement coverage** was reported by the coverage run.
- The Playwright end-to-end suite was started against the built site.

**Evidence note**

The PDF gives explicit unit-test and coverage results. It does not show the final Playwright pass/fail counts for this exchange.

### 9. Independent agentic code review

**Prompt file:** `prompt8.md`  
**Categories:** Review, Testing  
**Response evidence:** `responses.pdf`, pages 10-14

**Objective and context provided**

The prompt asked Bolt to act as an independent senior software engineer and perform a review only. It prohibited all code changes and required evidence-based findings across functional requirements, security and privacy, accessibility, maintainability, and testing. It also required severity, file references, requirement links, recommended actions, trade-offs, and confidence levels.

The prompt provided the owner's reported build, lint, typecheck, automated test, audit, and manual test results, while explicitly instructing Bolt to treat owner-reported results as claims rather than independently verified facts.

**Bolt response and review findings**

Bolt produced a prioritized code review report with ten findings:

| Finding | Category and severity | Review observation |
|---|---|---|
| F-01 | Functional - High | A Playwright homepage assertion expected the student's name in the `h1`, while the rendered `h1` contained the translated hero headline. |
| F-02 | Maintainability - High | End-to-end tests duplicated translated UI text rather than importing the translation dictionaries, creating a risk of test/content drift. |
| F-03 | Maintainability / verification - High | The last recorded Playwright run had 16 failures and 6 passes. The mobile project used WebKit, which was unavailable during that run; WebKit was installed afterward, but the suite had not yet been rerun. |
| F-04 | Security / Privacy - Medium | The external Google Fonts import caused a third-party font request. Bolt recommended considering local font hosting to reduce the external request and dependency on that service. |
| F-05 | Maintainability / Branding - Medium | Open Graph and Twitter image metadata pointed to a Bolt placeholder image. |
| F-06 | Test quality - Medium | The horizontal-overflow test could be ineffective because `.site-shell` used `overflow: hidden`; the jsdom outside-click test also did not accurately reproduce a click on the lightbox overlay. |
| F-07 | Accessibility - Low | Some secondary text used very small font sizes and potentially borderline contrast. This was presented as a potential risk, not a confirmed blocking defect. |
| F-08 | Maintainability - Low | Russian metadata strings were duplicated in test setup instead of being sourced from the translation dictionary. |
| F-09 | Maintainability / Documentation - Low | README and AGENTS lacked a testing guide and conventions; generated Playwright artifacts needed cleanup or ignore rules. |
| F-10 | Functional / Deployment - Low | A relative Vite base path could help subfolder hosting, but the existing root base was appropriate for the planned InfinityFree domain-root deployment. |

Bolt also listed areas it considered clean: no repository secrets or unsafe HTML injection sinks, secure attributes on external links, safe `localStorage` fallback, no backend/forms/data collection, static-hosting compatibility, 39/39 passing unit tests, and core accessibility behavior.

The review report explicitly stated that no code changes had been made, consistent with the review-only restriction in the prompt.

**Important verification limitation**

The report's Playwright status was not a passing result: it recorded 16 failures and 6 passes in the last executed run, and explained that the WebKit project had not been rerun after the browser was installed. This was a verification gap that the next prompt addressed.

### 10. Implementation of approved review decisions

**Prompt file:** `prompt9.md`  
**Categories:** Implementation, Refactoring, Testing, Review  
**Response evidence:** `responses.pdf`, page 9

**Objective and context provided**

The prompt converted the independent review into a controlled implementation task. It instructed Bolt to preserve the existing design and architecture and implement only the approved decisions:

- **Accepted F-01/F-02:** Correct the Playwright homepage assertion and reuse translation dictionaries rather than duplicating translated strings.
- **Accepted F-05:** Remove the Bolt placeholder Open Graph and Twitter image metadata without adding another placeholder.
- **Accepted F-09:** Add testing instructions to README, testing conventions to AGENTS, and clean/ignore generated Playwright artifacts.
- **Corrected F-04:** Verify the font families, weights, and licenses first; self-host WOFF2 files only if the licensing conditions allow it. The intended goal was to reduce unnecessary third-party requests, not to make an unsupported claim that Google Fonts automatically tracks visitors.
- **Rejected F-10:** Preserve the existing Vite `base` setting because the target is the domain root on InfinityFree.

The prompt also required the Playwright browsers to be installed, the full E2E suite to be rerun, real pass/fail counts to be reported, and all remaining limitations to be disclosed.

**Bolt response and reported outcome**

The supplied response page shows Bolt presenting a six-item implementation plan covering the Playwright fixes, placeholder metadata removal, font licensing and self-hosting investigation, testing documentation, review-decision documentation, and final verification. The checklist items appear marked as completed in the captured plan.

**Evidence limitation**

The supplied PDF page does not include the final command output, exact Playwright counts, or a detailed file-by-file implementation report for this exchange. Therefore, the plan's visual completion state is recorded, but this PDF alone does not establish the final E2E result. The earlier code review's 16-failed / 6-passed result must not be replaced by an assumed passing result.

## Review decision record

The following dispositions were specified in `prompt9.md` after the independent review:

| Finding | Decision | Rationale recorded in the prompt |
|---|---|---|
| F-01 and F-02 | Accepted | Fix the incorrect assertion and use the source translation dictionaries to reduce test fragility and content drift. |
| F-05 | Accepted | Remove the Bolt-owned placeholder share image; add a project-owned absolute image URL only after deployment, if desired. |
| F-09 | Accepted | Document the test tools and commands, establish test conventions, and clean or ignore generated test artifacts. |
| F-04 | Corrected | Verify the exact font files and licensing before self-hosting; do not overstate the privacy implications of Google Fonts. |
| F-10 | Rejected | Keep the current root deployment configuration because the planned hosting target is the domain root on InfinityFree. |

The dispositions above are documented as decisions in the saved prompt. The response PDF's page 9 does not provide enough detail to independently verify every resulting file change or the final E2E execution.

## Coverage of the six workflow categories

| Category | Exchanges that provide evidence |
|---|---|
| Planning | Initial prompt |
| Implementation | Initial prompt; prompts 1, 3, 4, 6, and 9 |
| Testing | Prompts 1-9, with explicit command/test reporting in prompts 2, 3, 5, 7, and 8 |
| Debugging | Prompt 7 |
| Refactoring | Prompts 1, 3, 4, 5, 7, and 9 |
| Review | Prompts 2, 3, 4, 5, 8, and 9 |

## Context engineering and human direction

The workflow used progressively more specific context rather than repeatedly asking for a complete rebuild. The prompts supplied:

1. The target audience, personal content, required sections, and multilingual content rules.
2. Architecture and deployment constraints, especially static output for InfinityFree and the absence of a backend, database, authentication, or contact form.
3. Privacy and accuracy constraints, including the prohibition on fabricated claims, credentials, and private personal information.
4. Existing implementation context and narrow change requests, such as preserving the visual design while improving the lightbox, translations, metadata, and storage behavior.
5. Exact verification commands and test objectives, with repeated instructions not to claim success unless a command had actually run.
6. A review-only boundary for the independent code review, followed by an explicit decision list controlling which recommendations could be implemented.

This sequencing allowed the AI tool to work on implementation, then verification and debugging, then an independent review, and finally a limited set of approved changes.

## Evidence limitations and record-keeping notes

- The AI tool identifiable from the supplied materials is **Bolt.new**. The model name is not visible in the saved prompts or response PDF and is therefore not guessed.
- Most response summaries are Bolt's own statements. They are recorded as reported outcomes, not as independent reproductions of every test.
- The PDF reports **39/39 passing unit tests** and **87% statement coverage** in the debugging exchange.
- The independent review later records a Playwright run with **16 failures and 6 passes**, and says the full suite was not rerun after WebKit was installed.
- The final implementation prompt asks for a new complete Playwright run, but the supplied response page does not show the final counts. The E2E result therefore remains unverified by this PDF.
- The PDF's page order is not fully chronological: the implementation-plan capture for `prompt9.md` appears on page 9, while the code review report for `prompt8.md` appears on pages 10-14. The mapping in this log follows the content of each response, not its physical order in the PDF.

## Conclusion

The saved interaction history contains ten meaningful AI-assisted exchanges and covers all six required workflow categories. It demonstrates an iterative process: initial planning and implementation, focused functional and multilingual refinements, technical and security verification, automated test setup, debugging, independent review, and controlled implementation of approved review decisions.

The strongest explicit verification evidence in the response PDF is the dependency update report (zero vulnerabilities reported by both audit commands), the 39/39 unit-test result, and the 87% statement-coverage result. The Playwright result requires a separate final execution record because the independent review documented failures and the supplied response to the final implementation prompt does not include the rerun counts.
