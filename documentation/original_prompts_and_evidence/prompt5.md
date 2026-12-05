Perform a safe dependency security update of the existing project.
Inspect the current package.json and package-lock.json.
Run npm audit fix without using the --force flag.
Resolve the TypeScript ESLint compatibility warning. The installed TypeScript version is 5.6.3, while the current @typescript-eslint parser does not officially support it. Update the related ESLint packages to compatible versions while preserving TypeScript 5.6.3 if possible.
Do not introduce breaking changes or unnecessary dependencies.
Do not use npm audit fix --force.
Inspect all dependency changes before accepting them.
Run the following commands again:
npm ci
npm run build
npm run lint
npm run typecheck
npm audit
npm audit --omit=dev
Report the actual results of every command, including remaining vulnerabilities and warnings.
Preserve the current website design and functionality.