Based on the completed Agentic Code Review, implement the following approved decisions.

Preserve the current website design, functionality and architecture. Do not perform unrelated refactoring.

## 1. Accepted Suggestions

**F-01 and F-02 — Playwright Test Improvements**

- Fix the incorrect homepage heading assertion.
- The homepage H1 contains the translated hero headline, not the student's name.
- Avoid duplicating translated text in Playwright tests.
- Reuse the existing translation dictionaries where appropriate.
- Prefer behavioral assertions and accessible selectors over fragile source-code string checks.

**F-05 — Open Graph Image**

- Remove the placeholder Bolt.new image from Open Graph and Twitter metadata.
- Do not introduce another placeholder image.
- Keep localized titles and descriptions.
- A project-owned absolute sharing image URL can be configured after deployment.

**F-09 — Testing Documentation**

Update README.md with a Testing section containing:
- Testing tools.
- Unit and integration test commands.
- Playwright E2E commands.
- Coverage report instructions.

Update AGENTS.md with testing conventions, file locations and instructions for maintaining tests.

Clean up generated Playwright artifacts and add `test-results/` to `.gitignore` where appropriate.

## 2. Corrected Suggestion

**F-04 — Font Hosting**

Investigate the current Google Fonts usage.

- Identify the exact font families and weights.
- Check their licensing conditions.
- If the licenses allow local hosting, download the required WOFF2 files and serve them from `public/fonts/`.
- Use font-display: swap.
- Preserve the existing typography and visual appearance.
- If licensing cannot be verified, retain the existing setup and document the limitation instead of making unsupported assumptions.

The objective is to reduce unnecessary third-party requests, not to claim that Google Fonts automatically performs tracking.

## 3. Playwright Verification (F-03)

After fixing the E2E assertions:

- Ensure the required Playwright browser engines are installed.
- Run the complete `npm run test:e2e` suite.
- Report actual passing and failing counts.
- Investigate any remaining failures.
- Do not disable or delete meaningful tests to obtain a passing result.

Also verify that existing unit and integration tests remain functional.

## 4. Additional Review

Preserve the existing Vite `base` configuration because the target deployment is the domain root on InfinityFree.

Do not implement F-10.

Do not unnecessarily redesign the application or change its established visual identity.

## 5. Documentation

Create `documentation/agentic-review-decisions.md` documenting:

- F-01/F-02: Accepted.
- F-05: Accepted.
- F-09: Accepted.
- F-04: Corrected.
- F-10: Rejected.

Include the reasons for each decision and the actual implementation evidence.

Do not claim an accepted suggestion was implemented unless the change was actually completed and verified.

## 6. Final Verification

Return a concise report showing the actual results and any remaining limitations.

Do not modify unrelated project files.