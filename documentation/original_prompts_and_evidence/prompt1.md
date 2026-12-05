Perform a focused refinement of the existing portfolio website. Preserve the current visual design, color palette, layout, animations and all working functionality. Do not rebuild the website from scratch.

Implement the following changes:

### 1. Certificate Image Viewer
Make all certificate and award photographs clickable.
When a visitor clicks an image, open a centered full-size image viewer (lightbox/modal).
Include:
- Darkened background overlay.
- Close button.
- Close on Escape key.
- Close when clicking outside the image.
- Keyboard-accessible controls.
- Responsive behavior on mobile.
Preserve the original image quality and do not modify the certificate contents.

### 2. Correct University Names

Display the university's full name and abbreviation according to the selected language:

English:
- Kazakh-British Technical University
- KBTU

Russian:
- Казахстанско-Британский Технический Университет
- КБТУ

Kazakh:
- Қазақ-Британ Техникалық Университеты
- ҚБТУ

Apply these exact names consistently in the Education section and other relevant content. Do not leave the English abbreviation in the Russian or Kazakh versions.

Display the student's name as:
- English: Suinullayev Yernar
- Russian and Kazakh: Суйнуллаев Ернар

### 3. Complete Missing Translations

Move remaining user-facing hardcoded text into the existing translation dictionaries.

Translate:
- All completed academic disciplines.
- All achievement descriptions.
- Project implementation bullet points.
- Other essential interface text and accessibility labels.

Use these achievement descriptions:

Russian:
- ICPC 1/4 — 2024
- Mastercard DataQuest 2026 — 3-е место
- 2-е место на школьной олимпиаде по математике

Kazakh:
- ICPC 1/4 — 2024
- Mastercard DataQuest 2026 — 3-орын
- Мектептегі математика олимпиадасында 2-орын

Keep standard technology names, programming languages, framework names, model identifiers and widely used AI/ML terminology in English when appropriate.

Do not translate proper product names, repository URLs or model names.

Russian must remain the default language. Preserve localStorage language persistence.

### 4. Navigation

Add convenient navigation links to the Hobbies and Skills sections, in addition to the existing navigation links.

Ensure that the navigation remains responsive and does not overflow on desktop or mobile screens.

### 5. Dependency Review

Inspect package.json and remove the unused @supabase/supabase-js dependency, since the project does not use Supabase, a backend or a database.

Do not remove dependencies that are actually required by the existing application.

Update package-lock.json accordingly.

### 6. Final Verification

- Preserve all existing working links and buttons.
- Verify all three language versions.
- Verify the university names and abbreviations.
- Verify that every certificate image opens correctly.
- Verify desktop and mobile navigation.
- Ensure all project information remains accurate.
- Run npm run build, npm run lint and npm run typecheck.
- Fix errors introduced by these changes.
- Update README.md and AGENTS.md if needed.

Do not redesign the existing website or introduce unnecessary features. Focus only on the changes listed above.