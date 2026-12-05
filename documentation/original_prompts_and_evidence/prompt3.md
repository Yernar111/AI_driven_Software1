Perform a focused multilingual quality improvement of the existing portfolio website.

Preserve the current design, layout, colors, animations and functionality. Do not rebuild the website.

### 1. Localized Page Metadata

Add localized metadata fields to the existing translation dictionaries for all three languages.

Use the following content:

**Russian**
- Title: Суйнуллаев Ернар — портфолио AI / ML
- Description: Персональное портфолио Суйнуллаева Ернара, студента КБТУ по специальности «Вычислительная техника и программное обеспечение». Проекты и интересы в области Machine Learning, Deep Learning и AI Engineering.

**Kazakh**
- Title: Суйнуллаев Ернар — AI / ML портфолиосы
- Description: ҚБТУ-дың «Есептеу техникасы және бағдарламалық қамтамасыз ету» мамандығының студенті Суйнуллаев Ернардың жеке портфолиосы. Machine Learning, Deep Learning және AI Engineering бағыттарындағы жобалар мен қызығушылықтар.

**English**
- Title: Suinullayev Yernar — AI / ML Portfolio
- Description: Personal portfolio of Suinullayev Yernar, a KBTU Computer Technology and Software student interested in Machine Learning, Deep Learning and AI Engineering.

When the visitor switches languages, dynamically update:
- document.title
- meta description
- Open Graph title and description
- Twitter title and description

Keep Russian metadata as the initial HTML fallback.

### 2. Translation Completeness Audit

Review all user-facing text in App.tsx and translations.ts.

Ensure all essential content is available in Russian, Kazakh and English.

Pay particular attention to:
- Navigation.
- Buttons and interactive controls.
- Education and academic information.
- Completed disciplines.
- Achievements.
- Hobbies.
- Skills section headings.
- Project descriptions and implementation details.
- Career roadmap.
- Contact and privacy information.
- Accessibility labels and image alt text.

Keep technology names, model identifiers, libraries, datasets, acronyms and commonly used AI/ML terminology in English where appropriate.

Do not translate official product names or project identifiers.

Do not change the meaning of personal information or invent new claims.

### 3. Language Consistency

Verify that:
- All three dictionaries have identical structural keys.
- Corresponding arrays have matching lengths.
- All languages contain the same sections and information.
- Russian uses KBTU / КБТУ.
- Kazakh uses KBTU / ҚБТУ.
- English uses KBTU.
- The university's full names remain exactly as specified in the existing dictionaries.

### 4. Language Switching

Preserve the existing implementation.

Verify:
- Russian is the default on first visit.
- The language selector works from all sections.
- The selected language is stored in localStorage.
- The selected language persists after refreshing.
- Changing language does not unexpectedly reset the visitor's current scroll position.
- document.documentElement.lang is updated to ru, kk or en.

### 5. Encoding and Character Support

Verify UTF-8 encoding throughout the project.

Ensure the website correctly renders Russian Cyrillic and Kazakh-specific characters, including:

Ә ә, Ғ ғ, Қ қ, Ң ң, Ө ө, Ұ ұ, Ү ү, Һ һ, І і.

Do not introduce replacement characters, missing glyphs or encoding errors.

### 6. Final Verification

Inspect the complete website in all three languages.

Do not introduce unnecessary dependencies or redesign existing sections.

Run the existing build, lint and typecheck commands if available.

Report:
- Changes made.
- Any untranslated essential text found.
- Metadata implementation results.
- Language-switching verification results.
- Any remaining issues.

Do not claim that deployed-site verification was completed because the website has not yet been deployed.