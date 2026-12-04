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

- Localized metadata implemented: per-language title/description in translation dictionaries, dynamic updates to `document.title`, meta description, Open Graph, and Twitter tags on language switch; Russian metadata is the static HTML fallback.
- Verification baseline (all passed on last run): `npm ci`, `npm run build`, `npm run lint`, `npm run typecheck`; `dist/` builds with all five image assets present.
- Translation dictionaries audited: identical structural keys across ru/kk/en, matching array lengths, same sections; no untranslated essential text found (nav, buttons, education, disciplines, achievements, hobbies, skills, projects, roadmap, contacts, privacy, a11y labels/alt text).
- UTF-8 verified throughout; Kazakh-specific characters (Ә ә Ғ ғ Қ қ Ң ң Ө ө Ұ ұ Ү ү Һ һ І і) render correctly; no replacement characters.
- Language persistence via localStorage, confirmed working; language selector reachable from all sections.
- Supabase is fully absent from `package.json`/`package-lock.json` — keep it out; project is static.
- No unnecessary dependencies or new functionality; avoid adding UI/icon/theme packages (consistent with global instructions in `.bolt/prompt`).
- npm reports 13 pre-existing audit advisories; versions intentionally left unchanged (out of scope for verification).
- `README.md` and `AGENTS.md` verified consistent with the actual project — keep them in sync with any changes.

## Open questions & assumptions

- Whether the 13 npm audit advisories should ever be addressed (deferred).
- Assumed the five images in `dist/images/` are the complete required asset set.
- Deployed-site verification not yet possible (site undeployed); runtime metadata behavior inferred from build-level checks only.