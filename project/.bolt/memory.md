# Project memory

## Product intent & audience

- Static multilingual portfolio website (Vite + React), production-grade; owner treats content accuracy and verification seriously (no placeholders, fabricated info, or exposed secrets).
- Includes five personal photographs served from `dist/images/`.
- Three languages: Russian (default on first visit), Kazakh, English. Owner is Suinullayev Yernar, KBTU "Computer Technology and Software" student; content focuses on ML/DL/AI Engineering projects, education, skills, roadmap, hobbies, contacts.

## Brand personality & voice

- Professional, precise, evidence-based; owner expects honest verification reporting and no overclaiming (e.g., no claims of deployed-site verification).
- Language conventions: ru uses КБТУ, kk uses ҚБТУ, en uses KBTU; official university full names and product/project identifiers stay as-is; technology names, model identifiers, libraries, datasets, acronyms stay in English.

## Visual design & UX direction

- Visual appearance is considered settled; do not redesign or restyle without explicit request. Preserve design, layout, colors, animations, and functionality.
- Multilingual content is a core feature; docs and UI must stay consistent with it.
- Language switching must not reset scroll position; `document.documentElement.lang` updated per locale.

## Decisions, constraints & rationale

- Dependency security update completed (2025 cycle): all 13 prior audit advisories resolved via `npm audit fix` (no `--force`). Only build-tool/ESLint internals changed; runtime deps untouched (React 18.3.1, React DOM 18.3.1, lucide-react 0.446.0). Package count reduced 272 → 244.
- TypeScript pinned at **5.6.3** — preserve it. typescript-eslint packages at **8.74.0** (peer range officially supports TS 5.6.3); do not downgrade to 8.8.1.
- `eslint-plugin-react-hooks` stays on 5.1.0 release-candidate — deliberately left alone to avoid breaking changes.
- ESLint 9.39.5 prints an upstream deprecation notice (warning only, not a vulnerability); fixing it requires a major version change — out of scope per no-breaking-changes constraint.
- Verification baseline (all passed after update): `npm ci` (0 vulnerabilities), `npm run build` (dist with all five images), `npm run lint` (no warnings), `npm run typecheck`, `npm audit` (0), `npm audit --omit=dev` (0).
- Localized metadata: per-language title/description in translation dictionaries, dynamic updates to `document.title`, meta description, Open Graph, and Twitter tags on language switch; Russian metadata is the static HTML fallback.
- Translation dictionaries audited: identical structural keys across ru/kk/en, matching array lengths; no untranslated essential text. UTF-8 verified, Kazakh-specific characters render correctly.
- Language persistence via localStorage, confirmed working; language selector reachable from all sections.
- Supabase is fully absent from manifests — keep it out; project is static.
- No unnecessary dependencies or new functionality; avoid adding UI/icon/theme packages (consistent with global instructions in `.bolt/prompt`).
- `README.md` and `AGENTS.md` updated with dependency/verification notes — keep them in sync with any future changes.

## Open questions & assumptions

- The 13 npm audit advisories are now resolved; no known pending security issues.
- Assumed the five images in `dist/images/` are the complete required asset set.
- Deployed-site verification not yet possible (site undeployed); runtime metadata behavior inferred from build-level checks only.
- Whether to eventually move off the ESLint 9.39.5 deprecation path (deferred; requires major upgrade).