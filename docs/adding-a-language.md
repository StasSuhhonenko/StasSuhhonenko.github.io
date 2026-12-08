# Adding a language

Example: adding Finnish (`fi`).

1. **`src/i18n/languages.ts`**: add `'fi'` to `LANGUAGES`. TypeScript then lists every
   place that still needs a Finnish entry:
   - `LANGUAGE_NAMES`: `fi: 'Suomi'`
   - `OG_LOCALES`: `fi: 'fi_FI'`
   - `labels` in `src/i18n/labels.ts`
   - `resumes` in `src/data/resume.ts`, which imports a new `src/data/resume.fi.json`
2. **`src/data/resume.fi.json`**: copy `resume.en.json` and translate it. Translate
   `basics.metaDescription` too: search results and link previews show it.
   `src/data/resume.test.ts` fails if entries, dates or links differ from English.
3. **`index.html`**: add `fi: '/fi/'` to `paths` in the `?lang=` redirect script, so
   `/?lang=fi` links work.

Nothing else needs changing. The routes (`src/routes.tsx`), head tags (`src/PageHead.tsx`),
the language switch and the `pnpm check:dist` tests all follow `LANGUAGES`. Run
`pnpm build && pnpm check:dist` and check that `dist/fi/index.html` exists.
