# Suinullayev Yernar — Personal Portfolio

A single-page multilingual portfolio for Suinullayev Yernar, a third-year Computer Technology and Software student at Kazakhstan-British Technical University (KBTU).

## Features

- Russian-first interface with Russian, Kazakh and English translations
- Localized page title, description, Open Graph and Twitter metadata
- Persistent language selection through local browser storage with an in-memory fallback
- Responsive anchor navigation with a mobile menu
- Focus-managed certificate dialog with keyboard navigation and Escape-to-close
- Graceful localized fallbacks when a local image cannot load
- Education, academic portfolio, achievements, hobbies, skills, projects, roadmap and contact sections
- Supplied personal portrait and achievement photographs
- Clickable certificate gallery with an accessible full-size image viewer
- Accessible focus styles, meaningful image descriptions and reduced-motion support
- Static production output suitable for InfinityFree hosting
- No backend, authentication, analytics or personal-data collection

## Technology stack

- React 18
- TypeScript
- Vite
- Tailwind CSS with maintainable custom CSS
- Lucide React icons

## Dependencies and security

- Runtime dependencies are limited to React, React DOM and Lucide React.
- TypeScript is pinned to 5.6.3; the ESLint tooling (typescript-eslint 8.74.0) officially supports it.
- Dependency vulnerabilities are resolved through `npm audit fix` (never with `--force`); the current audit reports zero vulnerabilities in both full and production-only installs.
- After any dependency change, run `npm ci`, `npm run build`, `npm run lint`, `npm run typecheck`, `npm audit` and `npm audit --omit=dev` before accepting it.

## Project structure

```text
src/
  data/translations.ts  # Russian, Kazakh and English dictionaries
  App.tsx               # Portfolio sections and reusable UI helpers
  index.css             # Visual system and responsive layout
  main.tsx              # Application entry point
public/images/          # Supplied portrait and achievement photographs
README.md
AGENTS.md
```

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

## Production build

```bash
npm run build
```

The generated files are placed in `dist/`.

## Testing

The project has three test layers:

- **Vitest** — unit and integration tests for translation dictionaries, language state, metadata and the certificate dialog (files in `src/test/`).
- **React Testing Library** — renders real components in jsdom for the integration tests.
- **Playwright** — end-to-end browser tests against the production build (files in `tests/e2e/`).

Run all unit and integration tests:

```bash
npm test
```

Generate a coverage report (written to `coverage/`):

```bash
npm run test:coverage
```

Run the Playwright end-to-end suite (starts the preview server automatically; requires `npm run build` first and Playwright browsers installed once via `npx playwright install`):

```bash
npm run test:e2e
```

## InfinityFree deployment

1. Run the production build.
2. Open the generated `dist/` folder.
3. Upload the contents of `dist/` to the hosting account's public web directory, commonly named `htdocs`.
4. Keep the generated `index.html` at the root of that directory so the single-page portfolio loads correctly.

The site does not require a server runtime or database. It is a static website.
