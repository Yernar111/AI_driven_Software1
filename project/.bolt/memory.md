# Project memory

## Product intent & audience

- Static multilingual portfolio website (Vite + React), production-grade; owner treats content accuracy and verification seriously (no placeholders, fabricated info, or exposed secrets).
- Includes five personal photographs served from `dist/images/`.

## Brand personality & voice

- Professional, precise, evidence-based; owner expects honest verification reporting and no overclaiming.

## Visual design & UX direction

- Visual appearance is considered settled; do not redesign or restyle without explicit request.
- Multilingual content is a core feature; docs and UI must stay consistent with it.

## Decisions, constraints & rationale

- Verification baseline (all passed on last run): `npm ci`, `npm run build`, `npm run lint`, `npm run typecheck`; `dist/` builds with all five image assets present.
- Supabase is fully absent from `package.json`/`package-lock.json` — keep it out; project is static.
- No unnecessary dependencies or new functionality; avoid adding UI/icon/theme packages (consistent with global instructions in `.bolt/prompt`).
- npm reports 13 pre-existing audit advisories; versions intentionally left unchanged (out of scope for verification).
- `README.md` and `AGENTS.md` verified consistent with the actual project — keep them in sync with any changes.

## Open questions & assumptions

- Whether the 13 npm audit advisories should ever be addressed (deferred).
- Assumed the five images in `dist/images/` are the complete required asset set.