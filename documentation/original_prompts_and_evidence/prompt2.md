Perform a technical verification of the existing portfolio project.
Do not redesign the website or change its visual appearance.
Run npm ci using the existing package-lock.json.
Run npm run build.
Run npm run lint.
Run npm run typecheck.
Fix any errors found and rerun the relevant checks.
Confirm that the production build generates the dist directory and contains all required image assets.
Verify that no unused dependencies, placeholder content, fabricated personal information or exposed secrets remain.
Check README.md and AGENTS.md for consistency with the actual project.
Do not add unnecessary dependencies or new functionality.
Provide a concise report showing the actual results of each command. Do not claim that a check passed unless it was successfully executed.