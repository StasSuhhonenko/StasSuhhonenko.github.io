# Resume Page — Plan

Agreed decisions and milestones for this site. Update the checklist as milestones land.

## Goal

A one-page **resume + portfolio hybrid** for recruiters and hiring managers in Estonia.
Headline: **Full-Stack Web Developer**. Live at <https://stassuhhonenko.github.io/>.

## Content

- **Source:** a draft English master assembled from the RxResume exports (frontend, database,
  infrastructure) plus the projects, converted once into our own TypeScript type — no RxResume
  metadata, no HTML strings. The JSON files in this repo are the single source of truth.
- Draft prose is tracked in [`CONTENT-TODO.md`](CONTENT-TODO.md) (not inside the JSON, so "TODO"
  never shows on the live site); the owner rewrites it in their own, more confident words.
- **Languages:** English, Estonian, Russian — one resume file per language plus a small typed set
  of UI labels. ET/RU start as copies of EN; they are translated only once EN is final, then
  proofread by the owner.
- **Sections, in order:** Header → About → Skills → Projects → Experience → Education → Languages.
  Projects come before Experience: they are the strongest proof of current web skills.
  - Header: name, headline, photo (optional in the data; the layout works with and without),
    email, LinkedIn, GitHub, city, language switch, theme toggle, PDF button.
  - Skills grouped: Frontend / Backend / Databases / DevOps & Tools / AI Tooling. No "learning"
    labels.
  - Experience and Education show the company or school name only: no city, no link to the
    company's site.
  - Education includes a short **Courses** list (Udemy certificates from the exports).
  - Empty RxResume sections (interests, awards, …) and soft-skill tags are dropped.
- **Public contact details:** email, LinkedIn, GitHub, city. **No** phone, street address,
  or contact form.

### Projects

Featured (large cards: screenshot, pitch, tags, Code / Live, plus an optional "Engine demo" link
for a second live build — `demoUrl`). Screenshots are taken from the live sites at 1280×720 and
live in `public/projects/`; a game with two faces shows both side by side in one image.

1. **Project-X** — Live: <https://broken-mirror-native.vercel.app/>, Engine demo:
   <https://project-x-demo-module.vercel.app/>. Screenshot: Broken Mirror in orbit beside the
   independent Three.js demo. Shows the Broken Mirror port with the credit: _"Port of Flash Trek:
   Broken Mirror, with the kind permission of its creator, Vex Xiang."_ (Permission screenshot
   belongs in the Project-X repo's `docs/`, not here.)
2. **Translatio Imperii** — Live: <https://translatio-imperii.vercel.app/>. Screenshot: the landing
   page beside the `/play` map.
3. **This resume site** — its screenshot shows the header and About, so retake it whenever those
   change.

Course projects (compact row: title, tags, links):

4. **Forkify** — Live: <https://forkify-suhhonenko.netlify.app/>
5. **Omnifood** — Live: <https://omnifoodlearningprojectstas.netlify.app/>
6. **UsePopcorn** — Live: <https://usepopcornstas.netlify.app/>

## Behaviour

- **Language:** page-wide switch, chosen by `?lang=` URL param → saved choice (`localStorage`)
  → browser language → English. Built with React Context, no i18n library.
- **Theme:** light/dark, follows the system by default, user toggle overrides (`.dark` class on
  `<html>`). Clicking the toggle reveals the new theme as a circle growing from the button (View
  Transitions API); instant without browser support or with reduced motion.
- **PDF:** a "Download PDF" button opens the print dialog with a print stylesheet — always matches
  the current page and language.
- **Navigation:** a sticky bar with links to every section (current one highlighted) and the
  language / theme / PDF controls; `#section` links are shareable. Below 1100px the links and
  controls fold into the bar behind a Menu button. Hidden in print.
- **Link previews:** Open Graph / meta tags in `index.html` so the link previews nicely on LinkedIn
  and in chats. The 1200×630 card `public/og-image.jpg` is drawn from `docs/og-card.html`
  (regenerate it when the name or headline changes); `src/index-html.test.ts` checks the tags
  match the English resume.
- **No analytics** in v1.

## Look

"Starfield glass": frosted glass panels with asymmetric corners over a space backdrop (sky, planet
and a skyline footer drawn as inline SVG), dark and light. Below 640px it becomes an open ledger:
ruled rows and a timeline instead of panels. Fonts **Tektur** (headings) and **Exo 2** (text),
self-hosted via `@fontsource`, both with Estonian and Cyrillic. Accents cyan, amber and violet.
No icons: every button is text. The designer's handoff (`docs/redesign/a/REDESIGN.md`) is in git
history.

## Stack & tooling

- Vite + React + TypeScript, Tailwind CSS v4 (`@tailwindcss/vite`, tokens in `@theme`).
- **pnpm** (version pinned in `package.json` → `packageManager`).
- **Oxlint** (no ESLint), **Prettier** (+ Tailwind class sorting), **Vitest** (+ jsdom and
  Testing Library for components; test files sit next to the code as `*.test.ts(x)`).

## Git & CI/CD

- Repo `StasSuhhonenko/StasSuhhonenko.github.io` (public). Git auth via the existing
  VS Code / Git Credential Manager login; no GitHub CLI.
- One **feature branch + pull request per feature**. Claude branches, commits and pushes; the
  owner opens the PR, reviews it, watches CI and merges.
- **CI** (`.github/workflows/ci.yml`, on every PR): Oxlint, Prettier check, type-check, Vitest
  tests, build.
- **CD** (`.github/workflows/deploy.yml`, on every push to `main`): build → GitHub Pages.
- **Branch protection** on `main`: merging requires a PR with the `checks` job passing.

## Milestones

- [x] 1. Skeleton + pipeline: Vite/TS/Tailwind/Oxlint/Prettier, CI + deploy workflows, live
      placeholder page, this plan
- [x] 2. Data types + draft English content
- [x] 3. Header + About
- [x] 4. Skills / Experience / Projects / Education / Languages
- [x] 5. Language switch (EN / ET / RU)
- [x] 6. Dark mode
- [x] 7. Print / PDF
- [x] 8. Sticky navigation: section links + page controls in one bar, current section highlighted,
      full-screen menu on phones, skip link
- [x] 9. Vitest in CI (language files share one shape, language detection order, renders with and
      without photo) + branch protection on `main`
- [x] 10. Final English text, then Estonian and Russian translations (Russian proofread by the
      owner; Estonian live, awaiting an outside proofreader)
- [x] 11. Link previews: Open Graph tags and a preview image in `index.html`

## Needed from the owner

- [x] Photo
- [x] LinkedIn URL
- [x] Project screenshots (taken from the live sites)
- [x] Rewritten English text (see [`CONTENT-TODO.md`](CONTENT-TODO.md))
- [x] Link preview image (a card with the photo, name and headline)
