# Design previews (temporary)

Two candidate redesigns run on the live site at hidden URLs, so reviewers can compare them with
the current design. Everything here is removed by one "promote the winner" PR.

| Candidate | Design          | Handoff                          | EN            | ET               | RU               |
| --------- | --------------- | -------------------------------- | ------------- | ---------------- | ---------------- |
| A         | Starfield glass | [`a/REDESIGN.md`](a/REDESIGN.md) | `/preview/a/` | `/preview/a/et/` | `/preview/a/ru/` |
| B         | Changelog       | [`b/README.md`](b/README.md)     | `/preview/b/` | `/preview/b/et/` | `/preview/b/ru/` |
| current   | live site       | —                                | `/`           | `/et/`           | `/ru/`           |

The handoff folders are the designers' packages as delivered. They are excluded from Prettier.
Only B's `reference.html` was changed: its image paths now point at the repo's `public/`.
A's screenshots were left out of the repo.

## Reviewers

- Links are sent privately. Nothing on the live site links to a preview.
- No banner and no switcher between candidates: each preview looks exactly as it would live.
- Each preview has all three languages, because a design that works in English can break in
  Russian or Estonian.

## Pages

- `previewPath(candidate, lang)` in `src/candidates/candidates.ts` builds the URLs. They mirror
  the live language paths under `/preview/<candidate>/`.
- `src/routes.tsx` adds one lazy route per candidate (`src/candidates/<x>/route.tsx`), with the same
  language children as the live site. The live pages never load candidate code.
- `<Shell candidate>` renders the candidate's page instead of `App`, keeping the language and
  theme logic, so a language switch stays inside the candidate, keeps `#section`, and doesn't
  reload the page.
- `<PageHead candidate>` adds `<meta name="robots" content="noindex">`, points the canonical and
  `og:url` at the preview itself, and leaves out the hreflang links. Title, description and OG
  image stay as on the live page, so a shared link shows a normal preview card.
- The `?lang=` redirect in `index.html` is unchanged; it only serves old links to the live page.

## Isolation rules

1. Each candidate lives in `src/candidates/a/` or `src/candidates/b/`, with its own copies of any
   component it changes.
2. Candidates may import shared logic: `useLanguage`, `useTheme`, `useActiveSection`, `lib/*`,
   `SkipLink`, `sections.ts`. They must not edit any existing component, data file, label file or
   test. Where a handoff wants a shared helper changed (B's `formatPeriod` separator), the
   candidate wraps it locally.
3. New content goes in a typed overlay in the candidate folder, with EN, ET and RU text. Not in
   `resume.*.json`, `types.ts` or `labels.ts`.
   - **A** renders the JSON text as it is and follows its handoff's defaults D1–D8 (section 3),
     using the ET and RU text the handoff gives for new labels, `availability` and `pipeline`. Its
     section 12 copy edits are **not** applied.
   - **B** uses its handoff's new copy, highlight kinds and the "Promoted from Junior to Middle"
     highlight (with that sentence removed from the Lesta summary). ET and RU are quick
     translations, good enough to judge the layout; they are not reviewed.
4. Each candidate gets its own language switch built on `previewPath`. Its own theme toggle uses the
   shared `useTheme`, so the theme choice is shared with the live site.
5. Styles are scoped to the candidate's wrapper, `data-candidate="a|b"`. Tokens keep the names from
   the handoff and are redefined under `[data-candidate="x"]` and `.dark [data-candidate="x"]`.
   Primitive classes (A's `.glass`, `.core`, `.chip`, `.btn`) are scoped the same way. The candidate
   CSS is imported by the candidate's route, so it ships only with the preview pages.
   Each candidate stylesheet is its own Tailwind build (`@import 'tailwindcss' source(none)` plus
   `@source '.'`), with an `@theme` block that registers the handoff's token names, so utilities
   such as `text-amber` exist. `src/index.css` has `@source not './candidates'`, so the live CSS
   doesn't grow with candidate classes.
6. Fonts: A adds `@fontsource-variable/tektur` and `@fontsource-variable/exo-2`; B adds
   `@fontsource-variable/geist` and `@fontsource-variable/geist-mono`. All four have Cyrillic.
   They are imported by the candidate only, so `/` still loads only Inter.

## Scope of each candidate

- Matches its handoff on screen at every breakpoint, light and dark, in all three languages.
- Every interaction works: A's burger bar, Escape handling and collapsible lists; B's phone menu;
  active-section highlighting; the theme transition; the language switch.
- The PDF button calls `window.print()` and prints whatever the page shows.

### Deferred to the promotion PR

- Print/PDF styles.
- The handoffs' remaining tests (data-shape tests, the live components' updated tests).
- Moving the winner's overlay content into `resume.*.json`, `types.ts` and `labels.ts`, with
  reviewed ET and RU text.
- A's section 12 copy edits, for the owner to approve one by one.
- Removing dependencies the winner no longer needs (Inter, `lucide-react`, the loser's fonts).
- `og-card.html` and `public/og-image.jpg`.

## Tests

- `checks/dist.test.ts`: the 6 preview pages exist, declare their language, contain the resume,
  have `noindex`, no hreflang, and a canonical and `og:url` pointing at themselves. The live pages
  are checked to stay indexable.
- Per candidate: a hydration smoke test (prerendered HTML equals the first client render in all
  three languages and both themes, and the theme control reflects the real theme).
- Per candidate: a behaviour test for each custom interaction listed under Scope.

## Pull requests

1. **Plumbing**: routes, `Shell`, `PageHead`, dist checks, handoff folders, this spec,
   and placeholder pages.
2. **Candidate A**, Starfield glass: replaces A's placeholder.
3. **Candidate B**, Changelog: replaces B's placeholder.

Each PR deploys on merge, so A can be sent to reviewers while B is still being built.

## Notes from the build

- **B's phone menu** reuses the live `.nav-overlay` dialog styles and scroll lock from
  `src/index.css` (the handoff keeps the dialog mechanics). Promoting A deletes them; promoting B
  keeps them.
- **B on desktop** passes `useActiveSection` a different order (`DESKTOP_SECTION_ORDER`), because
  Skills and Languages sit in the left column above the main sections.
- **A's "This resume" card** shows Live as well as Code: the JSON has a live URL, the mock doesn't.

## Promotion

One PR, once a winner is chosen:

1. Move the winner's components, tokens and fonts into the main app, following its handoff,
   including the deferred items above.
2. Delete `src/candidates/`, the preview routes, the `candidate` props on `Shell` and `PageHead`,
   the preview checks in `checks/dist.test.ts`, and `docs/redesign/`.
3. Remove the two `docs/redesign` lines from `.prettierignore` and the `@source not './candidates'`
   line from `src/index.css`.
