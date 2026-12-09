# Design handoff: "Changelog" resume redesign

This folder is the handoff for restyling the resume site (this repo) to the approved **Changelog** design: the resume reads like software release notes, newest release first, with a warm orange accent.

- `reference.html`: a static, working reference of the design. Open it in a browser and resize the window to see desktop, tablet and phone layouts. The theme button switches light and dark, and the Menu button works below 641px. It loads images from the repo's `public/` folder (`../../../public/`), so keep it at `docs/redesign/b/`.
- Design canvas (owner only): https://claude.ai/artifact/Ra6kFUYQq55Z9UH65KPSpd. It has seven frames: desktop, tablet and mobile in light and dark, plus mobile with the menu open.

`reference.html` is a picture of the target, not code to paste. Build the design with the existing React components, the Tailwind 4 tokens in `src/index.css`, and the data in `src/data/*.json`. Where this document and `reference.html` disagree, this document wins.

## 0. Ground rules

1. **Keep the existing infrastructure.** Do not change the i18n (`LanguageProvider`, `labels.ts`, three JSON files), `useTheme` (the `.dark` class and the view-transition circle), `useActiveSection`, the `<dialog>` phone menu mechanics, the skip link, the SSG build, the print/PDF stylesheet approach, or CI. This is a visual and structural redesign.
2. **The JSON stays the single source of truth.** Every visible string comes from `resume.<lang>.json` or `labels.ts`. New strings are added in all three languages. EN copy is final; the ET and RU fields get the English text plus an entry in `docs/CONTENT-TODO.md` so the owner can translate them.
3. **Print/PDF stays a plain resume.** Recruiters and applicant tracking systems (ATS) read the PDF. In print, hide every changelog decoration (version badges, change tags, eyebrow, screenshots, sidebar card styling), and use plain section headings in the standard order. See section 8.
4. Work in small commits and run `pnpm lint && pnpm typecheck && pnpm test && pnpm build && pnpm format:check` before each one. Update the existing tests that break because of intended changes; do not delete them.

## 1. Design tokens

Replace the indigo/slate values in `src/index.css`. Keep the token **names** the components already use where they exist, and add the new ones. The light values go in `@theme`, the dark values in the existing `@media screen { .dark { … } }` block.

| Token | Light | Dark | Used for |
|---|---|---|---|
| `--color-accent` | `#FF7A1A` | `#FF7A1A` | Source orange. Never used as a fill behind text. |
| `--color-brand` | `color-mix(in oklch, var(--color-accent) 80%, black)` | `var(--color-accent)` | Orange **text**: headline highlight, badge outline, active nav underline, focus outline |
| `--color-page` | `#F4F4F2` | `#0C1524` | Page background |
| `--color-card` | `#FFFFFF` | `#142033` | Cards, menu, top-bar controls |
| `--color-inset` | `#F4F4F2` | `#1D2B42` | Skill chips, education tiles, secondary buttons, status pill |
| `--color-line` / `--color-divider` | `#E4E4E1` | `#24334B` | Borders, dividers |
| `--color-heading` / `--color-strong` / `--color-body` | `#18181B` | `#E7ECF4` | One ink colour for all primary text |
| `--color-prose` / `--color-muted` | `#5F5F66` | `#9BA9BE` | Secondary text, dates, mono labels |
| `--color-faint` | `#B4B4BB` | `#4A5A75` | Link underline colour (resting) |
| `--color-cta` / `--color-cta-ink` (new) | `#18181B` / `#FFFFFF` | `#E7ECF4` / `#0C1524` | "Email me" button and the active language segment |
| `--color-tag` / `--color-tag-ink` | `#FFE8D6` / `#873600` | `#33291F` / `#FFB98A` | "Added" change tag |
| `--color-info` / `--color-info-ink` (new) | `#DCEBFF` / `#183F7A` | `#1A3054` / `#AFCBFF` | "Shipped" and "CI" change tags |
| `--color-promo` / `--color-promo-ink` (new) | `#ECE6FF` / `#45289A` | `#29274F` / `#CFC3FF` | "Promoted" change tag |
| `--color-ok` (new) | `#3E9A0C` | `#5FD08A` | "Open to work" dot |
| Card shadow | `0 1px 2px rgb(24 24 27 / 0.06)` | `0 0 0 1px #1C2A40` (hairline instead of shadow) | `shadow-card` utility |

Remove the `--color-accent-50 … 950` indigo scale and `--color-brand-fill`, and update their users.

**Hard rule:** no solid orange fill behind text, in either theme. A dark page with a filled orange label reads as a well-known adult-site logo; that is why the fills were removed. Orange appears only as text, thin outlines, the 2px active-nav underline, and the pale "Added" tag tint.

All pairs above pass WCAG AA: 4.5:1 for text, 3:1 for the 24px+ headline. Re-check with a contrast tool if you change any value.

## 2. Typography

Replace `@fontsource-variable/inter` with `@fontsource-variable/geist` and `@fontsource-variable/geist-mono`. Set `--font-sans: 'Geist Variable', …` and `--font-mono: 'Geist Mono Variable', ui-monospace, Menlo, monospace`.

| Role | Size / line height | Weight | Notes |
|---|---|---|---|
| H1 headline | `clamp(2rem, 5vw, 3.5rem)` / 1.08 | 600 | letter-spacing `-0.03em`, max width ~46rem |
| Eyebrow | 14px | 400 | mono, uppercase, `tracking-[0.04em]`, muted |
| Lede | 20px (18px below 640px) / 1.6 | 400 | muted, max width 38rem |
| Section heading (H2) | 24px / 1.25 | 600 | `-0.02em` |
| Release title (H3) | 28px (22px below 640px) / 1.2 | 600 | `-0.02em` |
| Body | 17px / 1.6 | 400 | |
| Small | 15px | 400 to 500 | dates, secondary buttons, education period |
| Mono label | 13 to 14px | 400 to 500 | version ranges, card meta ("dependencies"), dates in badges |
| Change tag | 13px | 600 | |
| Side card heading | 18px / 1.3 | 600 | |

Only weights 400, 500 and 600. Nothing below 400.

## 3. Layout and breakpoints

- Page container: `max-w-[75rem] mx-auto`, padding `24px 32px 96px`, and `16px 16px 64px` below 640px. Vertical gap between top bar, hero and body: 48px (32px below 640px).
- **Desktop (≥1024px, `lg`):** two columns. Left `aside` is 300px wide (flex-basis, grows slightly) with three cards: Profile, Skills, Languages, gap 16px. The right `main` holds the sections Projects, Experience and Education, with 48px between sections and 16px between a heading and its cards. Gap between columns: 32px.
- **Tablet (640 to 1023px):** one grid with two equal columns, gap 16px. Order: Profile card (full width, laid out as a row: identity left, actions right, wrapping), then `main` (full width), then Skills and Languages side by side. Languages is top-aligned.
- **Phone (<640px):** single column in the same order: Profile, main, Skills, Languages. Card padding 20px, radius 16px. In change lists the tag sits **above** its text instead of beside it.
- `reference.html` reorders the aside cards with `display: contents`. A cleaner React way is to render the aside cards as siblings of `main` inside a CSS grid and position them with `lg:` grid areas. Either is fine, as long as the DOM order is Profile, main, Skills, Languages (good reading order for screen readers on every width).

Radii: cards 20px, inner tiles and screenshots 12px, skill chips 8px, change tags 6px, pills and nav controls full.

## 4. Sections and navigation

New section order, used for both the page and `SECTION_IDS`:

```ts
export const SECTION_IDS = ['projects', 'experience', 'education', 'skills', 'languages'] as const
```

`about` leaves the nav. Its content becomes the hero lede (see section 6). Keep the `about` key in `Labels` if print still uses it (section 8).

`Section.tsx` no longer draws one card per section. A section is now a heading row plus children:

```
<section id aria-labelledby>
  <div class="flex items-baseline justify-between gap-3 px-1">
    <h2>Projects</h2>                       ← plain, classic name from labels.sections
    <span class="font-mono text-[13px] text-muted">v4.0 · latest release</span>
  </div>
  …cards
</section>
```

The classic names (Projects, Experience, Education, Skills, Languages) must stay the visible H2s. Recruiters scan for them. The version range is decoration next to the name, never a replacement for it.

The Skills and Languages cards in the aside are sections too: `id="skills"` / `id="languages"`, with the heading inside the card. Example: "Skills" plus a mono "dependencies" label right-aligned; "Languages" plus "locales".

### Top bar (`NavBar.tsx`)

Keep it sticky, with `bg-page/80` and backdrop blur, as today. Contents:

- **Left:** `stas/changelog` wordmark, Geist Mono 15px, weight 500. It links to `#top`.
- **≥1024px:** section links inline between the wordmark and the controls, 15px weight 500, muted. Hover and active use ink colour; active also gets a 2px `--color-brand` underline, 6px offset (`aria-current="location"`, as now). Gap 20px, tap padding 10px vertical.
- **768 to 1023px:** the same links move to a second row under the controls, with a 1px top border.
- **Right:** language segmented control (EN/ET/RU; the active one uses `cta` colours), theme toggle (44px circle), PDF button (pill, download icon plus "PDF", 44px tall).
- **<768px:** wordmark, theme toggle, and a "Menu" pill button (hamburger icon plus text label, 44px). Language and PDF move **into** the menu.

### Phone menu (`NavMenu.tsx`)

Keep the `<dialog>` and all of its behaviour: `showModal`, closing on a link tap, closing when the window grows past `md`, the scroll lock, and the slide animation. Restyle what's inside to match the "Mobile, menu open" frame:

- Each section is a row: label at 18px weight 500 on the left, its version range in mono 13px muted on the right (Projects `v4.0`, Experience `v2.1 → v3.0`, Education `v1.0 → v2.0`; Skills and Languages have none). Rows are at least 48px tall, with radius 12px and an `inset` background on hover.
- A divider, then a footer row with the language segmented control on the left and the PDF pill on the right.
- The close button shows an × icon plus the label from `labels.closeMenu`.

The canvas shows the menu as a card under the top bar. The full-screen dialog is fine to keep, as long as the contents look like the card.

## 5. Components

### Hero (replaces `Header.tsx`)

1. Eyebrow: `CHANGELOG · LATEST RELEASE FIRST`.
2. H1: `{basics.headline}. ` followed by `<span class="text-brand">{hero.highlight}</span>`. EN: "Full-stack web developer. Here's what shipped." In print, render only `basics.name` plus `basics.headline` (section 8).
3. Lede paragraph.

No photo here; the photo moves into the profile card.

### Profile card (aside, first)

- 72px photo, radius 18px, `object-position: center 25%`. Next to it: name (19px, weight 600) and location (15px, muted).
- Status pill: `inset` background, 10px `--color-ok` dot, text "Open to work · on-site, hybrid, EU remote" (14px, weight 500). New field `basics.availability`.
- Actions: full-width "Email me" button (`cta` colours, radius 12px, at least 44px tall, weight 600), then two equal secondary buttons, GitHub and LinkedIn (`inset` background, 15px). Keep the brand icons from `BrandIcons.tsx` if they fit; the design shows text only.

### Release card (used by Projects, Experience and Education)

```
card (bg-card, radius 20, padding 32 / 20 on phone, shadow-card, gap 20)
├─ meta row: [version badge] [date, mono 14 muted]
├─ title (H3) + optional one-line summary (muted)
├─ optional screenshot strip
└─ change list (gap 16): [tag] text…
```

- **Version badge:** mono 14px weight 500, radius 8px, padding `2px 9px`. The latest release gets a 1px `--color-brand` border with brand-colour text. Older releases have no border and an `inset` background with ink text.
- **Date:** formatted with the existing `formatPeriod`. The design shows `Apr 2023 → Mar 2026`, so make `formatPeriod` take a separator argument and pass `' → '` in this view.
- **Change tag:** 13px weight 600, radius 6px, padding `2px 8px`. The colour comes from the change kind:

  | kind | label (EN) | tokens |
  |---|---|---|
  | `added` | Added | `tag` / `tag-ink` |
  | `shipped` | Shipped | `info` / `info-ink` |
  | `ci` | CI | `info` / `info-ink` |
  | `promoted` | Promoted | `promo` / `promo-ink` |

  Labels go in `labels.ts` under `changeKinds`, in all three languages.

### Projects section (one release card)

- Meta: badge `v4.0 · latest` and year `2026`. Title and summary come from the new `projects.release` object (see section 6).
- Screenshot strip: the featured projects' `image`s in a three-column grid at every width, gap 12px, aspect ratio 16:10, radius 12px, `object-cover`. The resume screenshot uses `object-position: left top`.
- One change row per featured project, tagged `added`, or `ci` for "This resume". This is where the build goes **beyond the mock** on purpose: the data has more than the mock shows, and recruiters value it. Each row renders:
  - **name.** then the tagline (ink, body size), then the links from the existing `ProjectLinks` (Live / Engine demo / Code) inline, separated by `·`;
  - the description on the next line (muted, 15px);
  - `credit` when present (muted, 14px, italic). **Required for Project-X:** it is the permission note from the original game's creator.
  - tags as small `inset` chips (13px). Hide them below 640px if the rows get too tall.
- Under the card, a single muted line: "Course projects: Forkify, Omnifood, UsePopcorn". Each name links to its `liveUrl`, with `codeUrl` available on the same item.

### Experience section (one release card per job, newest first)

- Badge: the new `experience[].version` field (`v3.0`, `v2.1`).
- Title: `labels.positionAt(position, company)`. EN gives "Historical Consultant at Lesta Games". Use a function in `labels.ts`, because ET and RU word order differ.
- Summary: `summary` (muted).
- Change list: `highlights`, now typed (see section 6). Show all of them; the mock shortens the list.

### Education section (one release card)

- Badge `v1.0 → v2.0`, date `2017 → 2023`. Title: `labels.initialRelease(school)` ("Initial release: Saint Petersburg State University").
- Degrees as `inset` tiles in an auto-fit grid (min 220px): degree and field in weight 600, period in 15px muted.
- Courses: one muted 15px line, `Courses: {names joined with ", "}`. Keep the full course names from the data; the mock shortens them.

### Skills card (aside)

One block per `skills` group: group name (14px, weight 600), then chips (`inset` background, radius 8px, 14px, padding `3px 9px`, gap 6px). Show every skill in the data; the mock shortens the list.

### Languages card (aside)

One row per language: name on the left, `level` plus `label` in mono 15px on the right (for example "C2 native"). Gap 12px.

## 6. Data and label changes

Extend `src/data/types.ts` and all three JSON files. Update `resume.test.ts` so it checks that every new field exists in every language.

```ts
export type ChangeKind = 'added' | 'shipped' | 'promoted' | 'ci'
export type Highlight = { kind: ChangeKind; text: string }

export type Basics = {
  // …existing
  availability: string        // "Open to work · on-site, hybrid, EU remote"
  lede: string                // hero paragraph
  headlineHighlight: string   // "Here's what shipped."
}

export type Experience = {
  // …existing
  version: string             // "v3.0"
  highlights: Highlight[]     // was string[]
}

export type Release = { version: string; date: string; title: string; summary?: string }

export type Resume = {
  // …existing
  projects: { release: Release; featured: Project[]; course: Project[] }
  educationRelease: { version: string; date: string }
}
```

Mark the `kind` of each existing highlight. Suggested EN mapping for the owner to confirm:

- **Lesta Games:**
  1. Validated content with QA: `shipped`
  2. Reviewed mechanics: `shipped`
  3. Wrote specifications: `added`
  4. Research briefs and reference packages: `added`
  5. Historical articles: `added`
  6. Add one highlight, `promoted`: "Promoted from Junior to Middle within the first year." Then remove that sentence from `summary` so it isn't said twice.
- **Pipedrive:** all four highlights are `added`.
- **Featured projects:** each row's kind sits in the component (`ci` for the resume site, `added` for the others). If the owner prefers, it can be an optional `Project.kind`.

New EN copy (put it in ET and RU too, and log it in `CONTENT-TODO.md`):

| Field | EN |
|---|---|
| `basics.lede` | React, TypeScript and Node.js, with real infrastructure experience behind them. Three years in AAA game production before that. |
| `basics.headlineHighlight` | Here's what shipped. |
| `basics.availability` | Open to work · on-site, hybrid, EU remote |
| `projects.release` | `{ version: "v4.0 · latest", date: "2026", title: "Full-stack developer, shipping my own projects", summary: "Two playable browser games and the site you are reading, each with tests and CI." }` |
| `educationRelease` | `{ version: "v1.0 → v2.0", date: "2017 → 2023" }` |

New `labels.ts` keys: `changeKinds` (Added / Shipped / Promoted / CI), `eyebrow` ("Changelog · latest release first"), `positionAt(position, company)`, `initialRelease(school)`, `emailMe`, `menu`, `sectionMeta` (`dependencies`, `locales`), `releaseRange` (the per-section version ranges used in the headings and the phone menu), `coursesLine`.

## 7. Interaction and accessibility

- Every control is at least 44px tall. The focus-visible outline is 2px `--color-brand` with a 2px offset, applied everywhere, as today.
- The theme toggle keeps `aria-pressed` and the view-transition circle.
- The Menu button keeps `aria-haspopup="dialog"`. Use `aria-label` only if the visible text is not the label.
- Links in body text are underlined with `--color-faint`, which turns ink on hover. Do not rely on colour alone.
- Keep `prefers-reduced-motion` handling. The redesign adds no new animation.
- Decorative SVGs get `aria-hidden="true"`. Screenshots keep `labels.screenshotOf(name)` as their alt text.

## 8. Print / PDF

Keep A4, the existing `@page` margins and light colours in print. In `print:` styles:

- Hide: the top bar, eyebrow, `headlineHighlight`, version badges, change tags (show the text as a normal bullet list instead), the screenshot strip, skill chip backgrounds (print the skills as comma-separated text), and card backgrounds, shadows and rounding.
- Show: name (H1), headline, contact line (email, LinkedIn and GitHub as short URLs, as now), location, availability.
- Order and headings: About (the lede), Experience, Projects, Education, Skills, Languages, under the plain `labels.sections` names. This is the ATS-friendly order. The screen order stays as in section 4.
- Make sure the two-column layout collapses to one column in print.

## 9. Acceptance checks

- [ ] `pnpm lint`, `typecheck`, `test`, `build`, `format:check` and `check:dist` all pass.
- [ ] At 390, 834 and 1280px, light and dark, the page matches the canvas frames and `reference.html`, with no horizontal scroll at 320px.
- [ ] No orange-filled element behind text anywhere, in either theme.
- [ ] Section headings read Projects, Experience, Education, Skills, Languages in EN, and use the translated `labels.sections` names in ET and RU.
- [ ] Phone menu: opens and closes, closes on a link tap and on Esc, and is keyboard-reachable. Its language switch and PDF button work.
- [ ] Active section highlighting works in the desktop nav and the phone menu.
- [ ] The Project-X credit line is visible.
- [ ] Print preview (Chrome, A4) is a single-column, plain resume with no badges, tags or screenshots, and fits the same page count as before or fewer.
- [ ] ET and RU pages render without missing-key errors. New copy is logged in `docs/CONTENT-TODO.md`.
- [ ] `docs/PLAN.md` is updated: section order, fonts and accent colour.
