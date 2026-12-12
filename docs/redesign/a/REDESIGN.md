# Redesign handoff: "Starfield glass" resume UI

Audience: Claude Code, working in `StasSuhhonenko/stassuhhonenko.github.io`.
Goal: re-skin the existing React + Tailwind v4 resume with the sci-fi glass design in this bundle, without changing routing, SSG, i18n, theme storage or the data model beyond what is listed here.

## 0. Read this first

Source of truth, in order:

1. `reference/*.html` are rendered, working pages of the design (EN, ET, RU, each in dark and light). Every colour, size and radius in this document was copied from them. If this document and a reference page disagree, the reference page wins. Open them in a browser and use DevTools.
2. `screenshots/` are renders of those pages at 1440, 768 and 390 px.
3. This document explains how to map the design onto the repo.

The reference pages use inline styles and a small `<style>` block. They are not code to paste. Rebuild them with the repo's components and Tailwind.

Do not change the text in `src/data/*.json` on your own. Several strings in the reference differ from the approved JSON (section 12). Render the JSON as it is, and list the differences for the owner in the PR description.

## 1. What changes and what stays

Changes:

- Visual system: fonts, colours, glass panels, section headers, space backdrop, footer skyline.
- Layout: single 768 px column becomes a 1200 px page with an open hero (name and title directly on the backdrop, one glass card for the photo and languages), skills as ruled rows without panels, wide project cards, and two-column experience and education.
- Phone layout (640 px and below): an open ledger. No glass panels except the nav bar and one hero strip. Projects become ruled rows, experience and education become a timeline with a rail and nodes (section 9.1).
- Navigation: the full-screen mobile `<dialog>` is replaced by an inline expanding bar. Languages leaves the nav and moves into the hero card.
- New UI: two collapsible lists (course projects, Udemy courses) that start closed at every screen size, a pipeline list in the "This resume" card, a footer.

Stays:

- `vite-react-ssg` pages at `/`, `/et/`, `/ru/`, `LanguageProvider`, `labels.ts` pattern, JSON per language.
- Theme logic in `src/theme/useTheme.ts` and the inline script in `index.html` (`localStorage` key `theme`, class `dark` on `<html>`, circular View Transition).
- `useActiveSection`, `SkipLink`, `LanguageSwitch` routing and its `#section` hash behaviour.
- Print support (section 13).
- Test suite, lint, format, `pnpm check:dist`.

## 2. Bundle contents

```
REDESIGN.md                 this file
reference/dark.html         EN dark
reference/light.html        EN light
reference/{dark,light}.{et,ru}.html
reference/assets/           photo, two project screenshots, fonts (4 subsets each, see section 4)
reference/assets/art/       sky-{dark,light}.svg, skyline-{dark,light}.svg (standalone copies of the inline art)
screenshots/                desktop-{dark,light}-en, desktop-dark-ru, desktop-dark-en-expanded (both lists open), tablet-dark-en, phone-{dark,light}-en, phone-dark-ru, phone-dark-en-expanded (both lists open), phone-menu-open
tools/shoot.py              Playwright script: screenshots and overflow check for any URL
tools/contrast.py           Playwright script: contrast measurement on the reference pages
```

Suggested location in the repo: `docs/redesign/`.

## 3. Decisions with defaults

Follow the default unless the owner says otherwise. Mention each in the PR.

| # | Question | Default |
|---|----------|---------|
| D1 | Copy in the design differs from approved JSON (section 12) | Keep JSON text. Do not edit it. Report the list. |
| D2 | Hero shows an availability line ("On-site or hybrid in Tallinn, or remote in the EU. Estonian citizen.") | Add `basics.availability` (new field, three languages, text in section 11). Keep `about[]` untouched, so the same fact appears twice until the owner trims `about[4]`. |
| D3 | Design writes periods as "Apr 2023 to Mar 2026". `formatPeriod` puts an en dash between the dates, and Russian needs a genitive month that `Intl` cannot give | Keep `formatPeriod` and `formatYearMonth` unchanged. |
| D4 | Project-X live button says "Play live" in the design, others say "Live" | Use `labels.live` for every project. |
| D5 | Theme control is a text button showing the target theme ("Light" while dark). The hydration test looks for `button[aria-pressed]` | Build the text button, drop `aria-pressed`, update the test (section 15). |
| D6 | "Courses on Udemy" heading has a language-specific inflection (ET "Udemys") | New fixed label `coursesOnUdemy`. Drop the per-row `· issuer` suffix. Keep `issuer` in the data. |
| D7 | Language rows show "Russian, native" but only "English" and "Estonian" | New optional `native?: boolean` on `Language`. Visible text is the name, plus the lowercased label for the native row. The full label stays in a `sr-only` span for every row. |
| D8 | Skill group names appear as "DevOps and tools" and "AI tooling" | Keep JSON names ("DevOps & Tools", "AI Tooling"). CSS uppercases them. |
| D9 | Phone layout hides some project content: the description paragraph and the credit line of each featured project, the pipeline list in "This resume", and the "Course projects" heading (the toggle label already says it). Hidden content is `display: none`, so screen readers skip it on phones too | Build as designed and say so in the PR. If the owner wants the text kept for assistive tech, move it behind a collapsible or use `sr-only` instead of `display: none`. |

## 4. Setup

```sh
pnpm add @fontsource-variable/tektur @fontsource-variable/exo-2
pnpm remove @fontsource-variable/inter
```

In `src/main.ts` replace `import '@fontsource-variable/inter'` with:

```ts
import '@fontsource-variable/tektur'
import '@fontsource-variable/exo-2'
```

The packages register the families `'Tektur Variable'` and `'Exo 2 Variable'` (weight axis only). Browsers download only the subsets a page needs through `unicode-range`: latin on `/` and `/et/` (ET uses latin and latin-ext for õ ä ö ü š ž), cyrillic on `/ru/`. The reference ships only the four subsets latin, latin-ext, cyrillic and cyrillic-ext, and renamed the families to 'Tektur' and 'Exo 2'. The repo does not need that trick.

Weights used: Tektur 500, 600, 700. Exo 2 400 (body), 500, 600. No italics anywhere (the old italic project credit becomes upright).

Optional: preload the two latin files that every page needs (`tektur-latin-wght-normal.woff2`, about 12 KB, and `exo-2-latin-wght-normal.woff2`, about 40 KB) to cut text reflow, because Tektur is wide and swaps metrics.

After the redesign nothing should import `lucide-react` or `BrandIcons.tsx`, since the new buttons are text only. Confirm with `grep`, then remove both.

## 5. Design tokens

Keep the existing semantic token names where they fit, so components written for them keep working, and add the new ones. Theme switching stays: light values in `@theme`/`:root`, dark values in the screen-only `.dark` block. Print always uses light values, as now.

### 5.1 Fonts and breakpoints (in `@theme`)

```css
--font-sans: 'Exo 2 Variable', ui-sans-serif, system-ui, sans-serif;
--font-display: 'Tektur Variable', ui-sans-serif, system-ui, sans-serif;

/* The reference collapses the nav at 1100px, wraps its hero near 951px and dims the sky at 951px and below. */
--breakpoint-desk: 68.8rem; /* 1100.8px. max-desk: is the burger layout */
```

`sm` (40rem, 640 px) already matches the design's phone breakpoint. The reference uses inclusive bounds (`max-width: 640px`), Tailwind uses exclusive ones, so the switch happens 1 px apart. Ignore that.

The hero does not use a breakpoint to stack. It stacks because of `flex-wrap` and the flex-basis values in section 8.4. Copy those values and it wraps at the same width. The one media query there is the horizontal photo card between 641 and 951 px, written as `sm:max-[951px]:flex-row`.

### 5.2 Colours

Text and fills. "Cyan", "amber" and "violet" are the three accent hues. Each has a text value (used for type, passes contrast on its background) and a fill value (used for blocks, bullets and meter segments).

| Token | Dark | Light |
|-------|------|-------|
| `--color-page` (body background) | `#040a18` | `#eef6ff` |
| `--color-heading`, `--color-strong` | `#f4faff` | `#0c1a35` |
| `--color-body` | `#d8e8fb` | `#1d3050` |
| `--color-sub` (hero sub line) | `#c7dbf4` | `#2a4066` |
| `--color-muted` (credit, course dates) | `#a9c2e2` | `#455a7a` |
| `--color-nav` (nav links) | `#c4dcf7` | `#1d3050` |
| `--color-chip-ink` | `#dcecff` | `#132a4a` |
| `--color-btn-ink` | `#e8f6ff` | `#0b2a45` |
| `--color-on-amber` (text on hot buttons) | `#1c1002` | `#1c1002` |
| `--color-brand` (cyan text) | `#8fe6ff` | `#00607f` |
| `--color-amber` (amber text) | `#ffc777` | `#8a4b00` |
| `--color-violet` (violet text) | `#b9a4ff` | `#4f38b0` |
| `--color-cyan-fill` | `#8fe6ff` | `#1c9fc9` |
| `--color-amber-fill` | `#ffc777` | `#f2a23c` |
| `--color-violet-fill` | `#b9a4ff` | `#8c74e8` |
| `--color-hot` (hot button bg) | `#ffc777` | `#ffb757` |
| `--color-hot-line` (hot button border) | `#ffc777` | `#c97a14` |
| `--color-focus` | `#ffc777` | `#8a4b00` |
| `--color-rail` (section rule line) | `rgba(143,230,255,.35)` | `rgba(0,96,127,.28)` |
| `--color-rule` (dividers between skill rows) | `rgba(143,230,255,.2)` | `rgba(0,96,127,.2)` |
| link and nav hover colour | `--color-amber` | `--color-amber` |

The old `--color-line`, `--color-divider`, `--color-card`, `--color-inset`, `--color-tag*` and `--color-brand-fill` are replaced by the glass variables below. Delete them once nothing uses them. The old indigo `--color-accent-*` ramp goes too.

### 5.3 Glass, core, chip, button variables

Define as plain CSS variables in `:root` (light) and `.dark` (dark, inside `@media screen`).

| Variable | Dark | Light |
|----------|------|-------|
| `--glass-bg` | `linear-gradient(155deg,rgba(176,222,255,.15),rgba(80,130,220,.06) 45%,rgba(160,130,255,.11))` | `linear-gradient(155deg,rgba(255,255,255,.78),rgba(255,255,255,.46) 45%,rgba(222,210,255,.46))` |
| `--glass-blur` | `blur(22px) saturate(170%)` | `blur(22px) saturate(180%)` |
| `--glass-border` | `rgba(180,225,255,.24)` | `rgba(255,255,255,.95)` |
| `--glass-shadow` | `inset 0 1px 0 rgba(255,255,255,.32), inset 0 -26px 50px rgba(80,170,255,.08), 0 28px 60px rgba(0,4,18,.55)` | `0 0 0 1px rgba(40,90,150,.13), inset 0 1px 0 #fff, inset 0 -26px 50px rgba(90,180,240,.12), 0 24px 50px rgba(45,85,150,.17)` |
| `--glass-solid` (no-blur fallback) | `linear-gradient(155deg,rgba(27,48,94,.92),rgba(14,27,60,.92) 45%,rgba(36,31,84,.92))` | `linear-gradient(155deg,rgba(255,255,255,.95),rgba(245,250,255,.93) 45%,rgba(237,232,255,.94))` |
| `--bar-solid` (nav bar on small screens) | `rgba(13,26,58,.88)` | `rgba(255,255,255,.9)` |
| `--core-bg` | `rgba(5,14,34,.55)` | `rgba(255,255,255,.62)` |
| `--core-border` | `rgba(143,230,255,.18)` | `rgba(0,96,127,.18)` |
| `--chip-bg` | `rgba(143,230,255,.08)` | `rgba(255,255,255,.68)` |
| `--chip-border` | `rgba(143,230,255,.26)` | `rgba(0,96,127,.28)` |
| `--btn-bg` | `linear-gradient(180deg,rgba(143,230,255,.22),rgba(143,230,255,.06))` | `linear-gradient(180deg,rgba(255,255,255,.95),rgba(197,232,249,.72))` |
| `--btn-border` | `rgba(143,230,255,.45)` | `rgba(0,96,127,.45)` |
| `--btn-shadow` | `inset 0 1px 0 rgba(255,255,255,.28)` | `inset 0 1px 0 #fff, 0 4px 12px rgba(45,85,150,.12)` |
| `--frame-border` | `#8fe6ff` | `#1c9fc9` |
| `--frame-glow` | `0 0 0 8px rgba(143,230,255,.12), 0 0 48px rgba(80,190,255,.55)` | `0 0 0 8px rgba(28,159,201,.13), 0 0 44px rgba(60,170,225,.45)` |
| `--h1-glow` (text-shadow) | `0 0 34px rgba(110,200,255,.45)` | `0 0 28px rgba(255,255,255,.95)` |
| `--backdrop` (page wrapper background) | `linear-gradient(180deg,#040a18 0%,#071434 30%,#0a1030 62%,#050a1c 100%)` | `linear-gradient(180deg,#e4f2ff 0%,#f6f9ff 30%,#f1edff 62%,#fff1e6 100%)` |

The photo frame background is `#bfeaff` in both themes.

### 5.4 Primitive classes (put in `@layer components`)

These are the four shapes the whole design is built from. The asymmetric radius (two large corners, two tight ones, always on the same diagonal) is the main visual signature. Keep the corner order exactly.

```css
.glass {
  background: var(--glass-bg);
  -webkit-backdrop-filter: var(--glass-blur);
  backdrop-filter: var(--glass-blur);
  border: 1px solid var(--glass-border);
  border-radius: 34px 10px 34px 10px;
  box-shadow: var(--glass-shadow);
}
.core {
  background: var(--core-bg);
  border: 1px solid var(--core-border);
  border-radius: 22px 6px 22px 6px;
}
.chip {
  display: inline-block;
  padding: 5px 12px;
  font-size: 14px;
  line-height: 20px;
  color: var(--color-chip-ink);
  background: var(--chip-bg);
  border: 1px solid var(--chip-border);
  border-radius: 12px 3px 12px 3px;
}
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 44px;
  padding: 0 18px;
  font: 600 14px var(--font-sans);
  color: var(--color-btn-ink);
  background: var(--btn-bg);
  border: 1px solid var(--btn-border);
  border-radius: 16px 4px 16px 4px;
  box-shadow: var(--btn-shadow);
}
.btn:hover,
.btn-hot {
  background: var(--color-hot);
  border-color: var(--color-hot-line);
  color: var(--color-on-amber);
}
```

Other radii: nav bar `28px 8px 28px 8px`; image inside a `.core` frame `14px 4px 14px 4px`; photo arch `118px 118px 26px 26px`.

Focus: `outline: 2px solid var(--color-focus); outline-offset: 3px` on every `a` and `button` (`:focus-visible`). Buttons keep `min-height: 44px` (touch target).

Tablet and phone (`max-desk`) rules the reference applies to every `.glass` panel except the nav bar (including the hero photo card). Below 640 px most panels are removed altogether (section 9.1), and the same two lines then apply to what is left, the hero strip. The reference excludes a class `.idcard` in this rule; it matches nothing now, so do not carry it over:

- `backdrop-filter: none`
- `background: var(--glass-solid)`

Also apply the same two lines under `@media (prefers-reduced-transparency: reduce)` to every `.glass`. Phones lose the blur for performance, and the solid fill is why those panels still look right.

## 6. Page structure

```
<SpaceBackdrop>                      relative, overflow-x: clip, background var(--backdrop)
  sky svg, 3 glows                   absolute, aria-hidden, pointer-events-none
  <SkipLink/>
  <NavBar/>                          sticky
  <div wrap>                         max-w 1200, mx-auto, px 24, pt 72, flex col, gap 88
    <Header/>                        the hero (open text + one photo card)
    <main id="main" tabIndex=-1>     flex col, gap 88
      About, Skills, Projects, Experience, Education
  <SiteFooter/>
</SpaceBackdrop>
```

Rules that bite:

- Use `overflow-x: clip` on the backdrop wrapper, never `overflow: hidden`. `hidden` turns the wrapper into a scroll container and the sticky bar stops sticking. The reference was checked: the bar stays at `top: 12px` on desktop and `8px` on phones while scrolling.
- `wrap` on phones (below 640 px): `px 16`, `pt 48`, `gap 48`. The hero is the strip of 9.1.
- Section anchors need `scroll-margin-top: 96px`. Update the global rule in `index.css` (`header *, main, main * { scroll-margin-top: 5rem }`) to `6rem` so hash links clear the sticky bar.
- Default text on the wrapper: `font-family` Exo 2, 16 px, `line-height: 1.65`, colour `--color-body`.

### 6.1 SpaceBackdrop art

Three decorative layers, all `aria-hidden`:

Sky SVG: `viewBox="0 0 1440 900"`, `preserveAspectRatio="xMidYMin slice"`, absolutely at `left 0; top 0; width 100%; height 900px`. Below `desk`: `width 1000px; height 625px; left auto; right -90px`. Below `sm`: `width 720px; height 450px; right -55px; top 40px`. At 951 px and below also set `opacity: .35` on the sky (see 8.4, the hero text sits directly on it there). Source: `reference/assets/art/sky-dark.svg` and `sky-light.svg`.

Glows: three blurred discs, same in both themes, placed by percentage of the wrapper height so they track page length (the reference used pixels on a 5200 px page: 1150, 2000, 3150).

| Disc | Size | Horizontal | Top | Colour |
|------|------|------------|-----|--------|
| 1 | 720 px | `left: -220px` | 22% | `radial-gradient(circle, rgba(58,196,255,.34), rgba(58,196,255,0) 68%)` |
| 2 | 780 px | `right: -240px` | 38% | `radial-gradient(circle, rgba(165,120,255,.34), rgba(165,120,255,0) 68%)` |
| 3 | 700 px | `left: -160px` | 61% | `radial-gradient(circle, rgba(255,170,90,.24), rgba(255,170,90,0) 68%)` |

Skyline SVG (footer): `viewBox="0 0 1440 420"`, `preserveAspectRatio="xMidYMax slice"`, fills the footer. Source: `skyline-dark.svg` and `skyline-light.svg`.

Implement both SVGs as one inline React component each, with theme colours as CSS variables, for example `style={{ stopColor: 'var(--sky-planet-0)' }}`. Do not inline the dark and light files side by side and toggle them: their gradient ids (`planet`, `halo`, `ring`, `dusk`, `tower`) would collide. The theme class is set before first paint by the script in `index.html`, so variables cause no flash.

Sky colours that change with the theme (everything else is identical, including all coordinates):

| Part | Dark | Light |
|------|------|-------|
| planet gradient stops (0, .38, .72, 1) | `#8fd8ff #2a63b8 #14245c #060b22` | `#ffffff #bfe6fb #86bdec #8f93dc` |
| halo stop colour | `#58c8ff` | `#7fc8ee` |
| ring stop colour A (offsets 0 and .45) | `#ffc777` | `#e8932a` |
| ring stop colour B (offset 1) | `#b9a4ff` | `#7a5fe0` |
| star fill | `#ffffff` | `#3f6fb0` at `fill-opacity .45` |
| small moon fill | `#8c7bd8` | `#a994ee` |
| perspective grid stroke | `#8fe6ff`, opacity `.16` | `#00607f`, opacity `.17` |

Skyline colours:

| Part | Dark | Light |
|------|------|-------|
| dusk gradient stop (opacity at end) | `#ff9d6c`, `.5` | `#ffb98a`, `.65` |
| tower gradient (top to bottom) | `#24437f` to `#07102a` | `#ffffff` to `#a9c8ec` |
| sun disc | `#ffc777`, opacity `.28` | `#ffc15e`, opacity `.55` |
| arcs and tower outline stroke | `#8fe6ff` | `#1f6f9c` |
| lit windows | `#ffc777` | `#d47b12` |
| ships | `#8fe6ff` | `#007796` |

## 7. Typography

| Role | Font | Spec |
|------|------|------|
| h1 name | Tektur 700 | `clamp(34px, 6vw, 76px)`, line-height 1.04, colour heading, text-shadow `--h1-glow` |
| Hero kicker (location) | Tektur 500 | 14 px, tracking `.22em`, uppercase, amber |
| Hero headline | Exo 2 500 | 24 px, brand cyan |
| Section h2 | Tektur 600 | 24 px, line-height 1, tracking `.14em`, uppercase, heading colour. Below `sm`: 19 px, tracking `.1em` |
| Group and card labels (h3 in skills, "Course projects", "Courses on Udemy") | Tektur 600 | 16 px, tracking `.1em` (course-projects label `.14em`), uppercase, brand cyan |
| Project title, featured | Tektur 700 | 32 px (wide card), 28 px (others), line-height 1.15. Below `sm`: 24 px |
| Course project title (h4) | Tektur 600 | 20 px |
| Job title | Tektur 600 | 24 px, line-height 1.25 |
| Degree | Tektur 600 | 20 px, line-height 1.3 |
| Dates above titles | Tektur 600 | 14 px (13 px in education), tracking `.08em`, uppercase, amber |
| Nav links | Tektur 500 | 13 px, tracking `.08em`, uppercase |
| Pipeline steps | Tektur 500 | 14 px, tracking `.08em`, uppercase |
| CEFR code | Tektur 600 | 13 px |
| Brand "SS" (phones) | Tektur 700 | 18 px, tracking `.14em` |
| About lead | Exo 2 500 | 22 px, line-height 1.5, heading colour |
| Body | Exo 2 400 | 16 px, line-height 1.65 |
| Project tagline | Exo 2 600 | 16 px, amber |
| Project credit | Exo 2 400 | 14 px, muted, not italic |
| Course project blurb | Exo 2 400 | 15 px |

Cyrillic works in both families (Estonian and Russian pages were rendered and checked). Uppercase plus tracking is applied by CSS (`uppercase`, `tracking-*`), so JSON text stays in normal case.

## 8. Components

File names follow the repo. "New" means a new file.

### 8.1 `App.tsx`

Compose the structure in section 6. `Header` stays outside `<main>`. Pass `resume.languages` to the hero (see 8.4). Remove `Languages` from `<main>`. `SkipLink` stays first in the DOM.

### 8.2 `NavBar.tsx` (rewrite) and `NavMenu.tsx` (delete)

Container: `sticky top-3 z-5`, `max-w 1200`, `mx-auto`, `px 24`, `pt 14` (phones: `top-2`, `px 12`, `pt 10`). Inside it one `.glass` with radius `28px 8px 28px 8px`, `padding 8px 16px` (phones `6px 10px`), `display: flex; flex-wrap: wrap; align-items: center; gap: 8px 16px` (phones `6px 8px`). It keeps blur on all sizes. Below `desk` its background is `--bar-solid`.

DOM order: `brand`, `nav#menu`, `div#tools`, theme link, burger. Items:

- `brand`: a `span` with text "SS". Hidden at `desk` and up.
- `nav#menu` (`aria-label={labels.sectionsNav}`): five links (`SECTION_IDS`, now without `languages`), class `nav`: `inline-flex`, `min-height 44px`, `padding 0 12px`, Tektur 500 13 px, uppercase, tracking `.08em`, colour `--color-nav`. At `desk` and up it has `margin-right: auto`.
- `div#tools`: the language switch (EN, ET, RU as `.btn`, the current one `.btn-hot` with `aria-current="page"`, padding `0 14px`) and the PDF button (`.btn`, visible text `labels.savePdf`).
- Theme button (section 8.3).
- Burger: `.btn`, `type="button"`, hidden at `desk` and up. Text `labels.menuOpen` when closed, `labels.menuClose` when open. `aria-expanded`, `aria-controls="menu"`.

Below `desk`: the row shows brand (margin-right auto), theme button, burger. `menu` and `tools` get `order: 3` and `order: 4`, `flex-basis: 100%`, hidden until open. Menu is a column; tools is a row with `padding: 4px 0 8px`. Closed means `display: none`, so closed links are not focusable.

Behaviour (replaces the old dialog):

- Burger toggles `open` (React state, initial `false`, so SSG output is the closed state).
- Click on a menu link closes it.
- `Escape` closes it and returns focus to the burger.
- When the viewport reaches `desk`, reset `open` to `false` (the old `NavMenu` did this with `matchMedia`; keep that approach).
- Active link: keep `useActiveSection` and `aria-current="location"`. The mock has no active style. Proposed (not designed, check visually): amber text and a `2px` amber underline inset at the bottom of the link.
- Delete the `.nav-overlay` rules and the `html:has(.nav-overlay[open])` scroll lock from `index.css`.
- Hidden when printing.

### 8.3 `ThemeToggle.tsx`

A text button, `.btn`. Visible text is the name of the theme it switches to: "Light" while dark, "Dark" while light (`labels.themeLight`, `labels.themeDark`). Accessible name `labels.lightTheme` or `labels.darkTheme`, which contain the visible word, so label-in-name holds. Remove `aria-pressed` and the sun and moon icons, and delete the `theme-icon-in` keyframes. Keep the click handler that passes the button centre to `toggleTheme` so the circular View Transition still starts from the button.

### 8.4 `Header.tsx` (the hero)

Keep the component name and the `basics` prop so `Header.test.tsx` keeps working. Add an optional `languages` prop, or render the photo card from `App` with a new `HeroSide` component. Either way the `<header>` element contains both parts.

The hero has no panel behind the name and title. The text sits directly on the space backdrop, and only the photo and language list keep a glass card.

Header container: `flex flex-wrap items-stretch`, `gap: 32px 48px`, `min-height 440px`. It is not a `.glass` above 640 px. On phones it becomes the strip of 9.1.

Text block (no background, border or padding):

- Flex `999 1 560px`, `min-width: 0`, column, `justify-content: center`, gap 20. Its left edge lines up with the section rails below.
- Row: avatar next to the kicker (`basics.location`). The avatar is a 76 px circle, `2px` border, photo `object-fit: cover`. It is never visible on screen (the phone strip shows the arch instead) and exists for print only (section 13).
- h1 with the name on two lines. Render `{first} <br/> {rest}` where `first` is the text before the first space, so the accessible name stays "Stanislav Suhhonenko" and the existing heading test passes.
- Headline (`basics.headline`).
- Sub line (`basics.availability`, D2): max-width 560, colour `--color-sub`.
- Buttons row (flex wrap, gap 12, padding-top 8): email (`.btn-hot`, label is the address), LinkedIn, GitHub. Keep the existing link order and the existing print behaviour (`shortUrl` text in print). External links keep `target="_blank" rel="noreferrer"`.

Photo card (`.glass`, default radius):

- Flex `1 1 320px`, padding 28, column, `align-items: center`, `justify-content: space-between`, gap 22. On phones the card disappears and its photo and list join the hero strip (9.1).
- Photo and avatar render only when `basics.photo` is set (the existing test expects no `<img>` without it). Photo arch (`140 x 168` on phones, 9.1): `236 x 272`, radius `118px 118px 26px 26px`, background `#bfeaff`, `2px` border `--frame-border`, box-shadow `--frame-glow`. The image is `object-fit: cover` with `mix-blend-mode: multiply`; the multiply over the cyan background is what tints the white photo background. Keep `width`/`height` attributes on the `<img>` to avoid layout shift.
- Language list (section 8.5).
- Between 641 and 951 px the card becomes a row (`sm:max-[951px]:flex-row`, `justify-content: center`), and its list gets `flex: 1`, `align-self: center`, `max-width: 420px`.

Legibility, which matters because the text has no panel between 641 and 951 px: on desktop the planet sits behind the photo card, away from the text. From 951 px down the planet moves under the text, so the whole sky SVG drops to `opacity: .35` there. Without this, measured contrast fell to 1.24:1 (amber kicker, dark, 390 px, before the phone strip existed) and 2.91:1 (teal headline, light, 390 px). With it, every hero text style passes at 768, 951, 1024 and 1440 px. On phones the text sits inside the solid strip, so the dimming only affects the planet. Keep it, and re-measure if the sky art or the text colours change.

Photo `alt`: keep `alt=""`. The reference pages use an English alt text on every language, which would be wrong on `/et/` and `/ru/`, and the existing test asserts `alt=""`. The photo is decorative next to the name.

### 8.5 `Languages.tsx` (rework as the hero language list) and `LanguageMeter` (new)

`<ul aria-label={labels.sections.languages}>`, gap 10, each row a `.core` with `padding: 8px 14px`, flex, `justify-content: space-between`, gap 12.

- Left: language name at 14 px. If `native`, append `, ` and the lowercased `label` (D7). Always add `<span class="sr-only">, {label}</span>` for the full level text, except where the visible text already shows it.
- Right: meter of 6 segments (`10 x 12 px`, gap 3, `aria-hidden`) then the CEFR code in a 28 px wide right-aligned box.
- Filled segments by level: A1 1, A2 2, B1 3, B2 4, C1 5, C2 6.
- Colour cycles by row index: amber, cyan, violet. Code text uses the text tokens, filled segments the fill tokens, empty segments are the fill colour at low alpha:

| Row | Text | Filled (dark / light) | Empty (dark / light) |
|-----|------|-----------------------|----------------------|
| 1 amber | `--color-amber` | `#ffc777` / `#f2a23c` | `rgba(255,199,119,.18)` (not used by current data) / `rgba(242,162,60,.18)` |
| 2 cyan | `--color-brand` | `#8fe6ff` / `#1c9fc9` | `rgba(143,230,255,.18)` / `rgba(0,96,127,.16)` |
| 3 violet | `--color-violet` | `#b9a4ff` / `#8c74e8` | `rgba(185,164,255,.2)` / `rgba(79,56,176,.17)` |

The amber empty values are not in the reference (Russian is C2, so it never has an empty segment). They follow the same alpha pattern.

Delete the old `Section id="languages"` usage and drop `languages` from `SECTION_IDS`.

### 8.6 `Section.tsx` (rewrite as header rail plus shell)

`Section` no longer draws a card. It renders:

```
<section id aria-labelledby scroll-margin-top 96px  flex col gap 24>
  <div class="rail" flex items-center gap 8>
    cap     aria-hidden  54 x 20, radius 20px 0 0 20px      (phones: width 24)
    h2      padding 0 8px
    line    aria-hidden  flex 1, height 4, background --color-rail
    mid     aria-hidden  40 x 20, no radius                 (hidden below sm)
    end     aria-hidden  18 x 20, radius 0 20px 20px 0
  </div>
  {children}
</section>
```

Block colours rotate through `[amber, violet, cyan]` fills by section index `i` in `SECTION_IDS`: cap = `c[i % 3]`, mid = `c[(i + 1) % 3]`, end = `c[(i + 2) % 3]`. That gives About, Experience: amber, violet, cyan; Skills, Education: violet, cyan, amber; Projects: cyan, amber, violet. Check this against the screenshots.

Each section component now supplies its own `.glass` panels as children.

### 8.7 `About.tsx`

One `.glass` panel (class hook `ab`), padding `36px 40px`, column, gap 18. On phones it loses the panel (9.1). First paragraph is the lead (22 px). The rest sit in a flex-wrap container (`gap: 18px 40px`) with each paragraph `flex: 1 1 420px`.

### 8.8 `Skills.tsx`

No panels. Skills are ruled rows, one per group, in a column container (no gap). Each row: `flex flex-wrap`, `gap: 8px 24px`, `padding: 14px 0`, and a `border-top: 1px solid var(--color-rule)` on every row except the first. Inside a row:

- The group name: an h3 with the existing label style (Tektur 600, 16 px, `.1em` tracking, uppercase, brand colour), `flex: 0 0 170px`, `padding-top: 4px`. Long names ("DevOps and Tools", "DevOps и инструменты") wrap to two lines inside the 170 px.
- The chip list in a wrapper with `flex: 1 1 360px`, `min-width: 0`. The list itself is `flex-wrap`, gap 8.

There is no breakpoint. When the wrapper no longer fits next to the label (below about 560 px of content width) it wraps, and the group name sits on its own line above its chips. That is the phone layout. `TagList` becomes the `.chip` list. Group order stays as in the data.

### 8.9 `Projects.tsx`

Three featured variants, chosen by index in `projects.featured`. Each is an `<article class="glass">`. The markup is the same at every width. On phones the panels become ledger rows (9.1), so keep the class hooks `pj` (featured article), `pj-wrap` (the row holding variants 1 and 2) and `cp` (course project article).

| Variant | Index | Layout |
|---------|-------|--------|
| wide | 0 | Row, wrap, gap 28, padding 24. Left: `.core` (`flex 1 1 520px`, `min-width 0`, padding 10, `align-self: flex-start`) holding a 16:9 image. Right: `flex 1 1 420px`, column, gap 14, padding 8 |
| half | 1 | `flex 1 1 520px`, padding 24, column, gap 14. `.core` with image first, then text, tags, buttons (`margin-top: auto`) |
| side | 2 | `flex 1 1 360px`, padding 32, column, gap 14. No image. Shows the pipeline list when `pipeline` exists, otherwise falls back to the image |

Variants 1 and 2 sit in one wrap row with `gap: 24`. Content order in a card: title, tagline (amber, 600), description, credit (if any), pipeline (if any), tag chips, buttons (`flex-wrap`, gap 10, `padding-top: 6px`).

The "This resume" card currently has an `image` in the data. The design shows the pipeline instead. Keep the file and the field; render the pipeline when present.

Pipeline: `<ol aria-label={labels.pipeline}>`, column, gap 8, each step a `.core` row with padding `10px 16px` in the pipeline font style. The last step is amber. New field `pipeline?: string[]` on `Project` (section 11).

Course projects: an h3 (`labels.courseProjects`, `padding-top: 12px`), then a toggle button, then a wrap row (gap 20) of `.glass` cards with `flex 1 1 320px`, padding 24, column, gap 12: h4, tagline (15 px), chips, buttons with `margin-top: auto`.

Collapse (every screen size): the course-project row is hidden until the toggle is pressed. The toggle is a `.btn`, `align-self: flex-start`, always visible, with `aria-expanded` and `aria-controls`. Labels are in section 11. Default state is closed, so the SSG output is the collapsed page at every width. The collapsed content stays in the HTML (CSS `display: none`), not removed from it, and print forces it open (section 13). In the reference, the closed row is `display: none` and the open row is `display: flex`.

### 8.10 `ProjectLinks.tsx`

Render the links as `.btn`. Order: live, demo, code (the current order is code, live, demo). The live link is `.btn-hot`; the others are plain. Drop the icons. Keep these existing behaviours, because tests and print rely on them: `target="_blank" rel="noreferrer"`, the visible label span hidden in print, the `shortUrl` span shown only in print, and the `sr-only` suffix with the project name. Link names must still start with the label (`/^Code/`, `/^Live/`, `/^Engine demo/` in the existing test).

### 8.11 `Experience.tsx`

One `.glass` per job (class hook `xp`), padding `36px 40px`, flex wrap, `gap: 20px 40px`. On phones the jobs become a timeline (9.1).

- Left column, `flex 1 1 240px`: dates (amber, Tektur 14 px), position (h3, `padding-top: 8px`), company (cyan, 600).
- Right column, `flex 999 1 560px`, `min-width 0`, column, gap 14: summary (600, heading colour) then a bullet list, gap 10.
- Bullet marker: a decorative `18 x 6` block, radius `6px 0 6px 0`, `margin-top: 10px`, `flex: none`, with a 14 px gap to the text. Colour alternates by job index: cyan fill, violet fill, then repeat. Replace the native list markers.
- Dates still come from `formatPeriod` (D3).

### 8.12 `Education.tsx`

Wrap row (class hook `ed`), gap 24, two `.glass` panels with padding 32 (hooks `ed-deg` and `ed-co`; each degree block is an `ed-item`). On phones they become a timeline and a plain list (9.1).

- Left, `flex 1 1 420px`, column, gap 22: each degree block has dates (amber, 13 px), h3 `{degree}, {field}` (`padding-top: 6px`), school.
- Right, `flex 1 1 520px`, column, gap 12: h3 `labels.coursesOnUdemy`, a toggle (same pattern as course projects, closed by default at every width), then a list (gap 10) of `.core` rows, padding `12px 16px`, flex, `justify-content: space-between`, gap 16. Name on the left, completion date on the right in muted colour (`flex: none`).

### 8.13 `SiteFooter.tsx` (new)

`<footer>` at the end of the backdrop, `position: relative`, `margin-top: 56px`, height 420 px (phones 300 px). Skyline SVG absolute and filling it. On top, a centred flex-wrap row (gap 12, padding 24) of three buttons: email (`.btn-hot`, label `labels.emailMe`), LinkedIn, GitHub. Hidden in print.

### 8.14 `SkipLink.tsx`

Keep behaviour. Restyle to the hot button (`.btn-hot`) so it matches, and keep it hidden in print.

### 8.15 `PdfButton.tsx`

Becomes a `.btn` with visible text `labels.savePdf` (no icon). Same `window.print()`.

### 8.16 Files to delete or retire

`NavMenu.tsx`, the `.nav-overlay` CSS block, the `theme-icon-in` keyframes and the `.theme-icon` rule, `BrandIcons.tsx` and `lucide-react` (after the `grep` check in section 4), the Inter dependency.

## 9. Responsive behaviour

| Width | Behaviour |
|-------|-----------|
| 1101 and up | Full nav in the bar. All panels blurred. Sky 100% x 900 px. Footer 420 px |
| 1100 and down | Bar shows `SS`, theme button and burger. Menu and tools expand inside the bar. Every panel except the bar loses blur and uses `--glass-solid` (this includes the hero photo card). Sky becomes `1000 x 625`, right-anchored |
| 952 and up | Hero text and photo card sit side by side (they wrap by themselves below this). Sky at full opacity |
| 951 and down | Sky `opacity: .35` so the hero text stays legible over the planet |
| 641 to 951 | Hero photo card becomes a row with the list at max 420 px |
| 640 and down | Open ledger layout (9.1). Page padding 16 and gap 48. Rail `mid` block hidden, cap width 24, h2 19 px. Chips 13 px with padding `4px 10px`. Sky `720 x 450` (at `.35` opacity). Footer 300 px |

Course projects and Udemy courses are collapsed at every width (8.9, 8.12). All six reference pages were rendered at 320, 390, 640, 641, 768, 951, 952, 1024, 1100, 1101, 1440 and 1920 px: there is no horizontal overflow at any of them. Keep that.

### 9.1 Phone layout (640 px and below): open ledger

At 640 px and below the page stops being a stack of panels. Only the nav bar and one hero strip stay as glass. Everything else sits directly on the backdrop, separated by hairlines and, for jobs and degrees, a timeline rail. The markup is the same as on desktop. Only CSS changes, using the class hooks named in section 8 (`ab`, `pj-wrap`, `pj`, `cp`, `xp`, `ed`, `ed-deg`, `ed-item`, `ed-co`). Tablet (641 to 951 px) keeps the desktop card layout.

Implementation note: the tablet rule that makes panels solid (`.glass:not(.bar)`, section 5.4) is `!important`, and the phone rules must beat it. In the reference they come later in the stylesheet with the same specificity. In Tailwind, use the important modifier on the phone variants (`max-[640px]:!bg-transparent` and so on).

Tokens for the lines and nodes:

| Token | Dark | Light |
|-------|------|-------|
| Hairline between rows (`--color-rule`, 5.2) | `rgba(143,230,255,.2)` | `rgba(0,96,127,.2)` |
| Timeline line (`--color-rail`) | `rgba(143,230,255,.35)` | `rgba(0,96,127,.28)` |
| Node cyan | `#8fe6ff` | `#1c9fc9` |
| Node violet | `#b9a4ff` | `#8c74e8` |
| Node amber | `#ffc777` | `#f2a23c` |
| Node emphasis | glow `0 0 16px <node colour>` | ring `0 0 0 3px rgba(255,255,255,.8)` |
| School name colour (education) | `#8fe6ff` | `#00607f` |

Rules, top to bottom:

| Part | Phone rule |
|------|------------|
| Nav bar | Unchanged: `SS`, theme button, burger. |
| Hero | The `<header>` becomes the panel: column, no wrap, `align-items: stretch`, gap 20, padding `24px 20px`, radius `44px 10px 44px 10px`, `--glass-solid` background, the `.glass` border and shadow, no blur. The photo card dissolves (`display: contents`), so the arch and the language list become direct children of the strip. Visual order: arch, text block, language list (the arch gets `order: -1`, the list `order: 1`). Arch `140 x 168`, radius `70px 70px 24px 24px`, left aligned. Circle avatar hidden. Text block gap 12, name 40 px, headline 19 px. Buttons keep their 44 px height, and the email button shows the address. |
| About | No panel: transparent, no border, shadow, radius or padding. Lead 20 px. Paragraphs stack, gap 20. |
| Skills | Unchanged (already ruled rows, label above chips). |
| Projects: section | Section gap 0. The rail row gets `margin-bottom: 24px`. |
| Projects: featured | Each article is a row: no panel, `border-top: 1px solid var(--color-rule)`, padding `18px 0`, column, gap 14. The wrap row (`pj-wrap`) is a column with gap 0. Order: image in its `.core` (padding 5, full width, image radius `10px 3px 10px 3px`), title 21 px / 1.2, tagline 15 px (amber), chips 12.5 px with padding `3px 10px`, buttons. Hidden: description, credit, pipeline list (D9). |
| Projects: course projects | The heading is hidden (D9). The toggle stays above the list, `margin-top: 10px`. Rows (`cp`): same hairline, padding `13px 0`, gap 8, title 17 px, tagline 15 px, chips as above, buttons. The list is a column with gap 0, and `margin-top: 10px` when open. |
| Experience | Each job (`xp`) has no panel and is a column with gap 10, padding `0 0 16px 36px` (last job: no bottom padding). Content order: date, title (22 px, `padding-top: 4px`), company, summary, bullets. Line: absolute, `left: 10px`, `top: 6px`, `width: 2px`, `bottom: -24px` (it crosses the 24 px section gap to the next job), `bottom: 0` on the last job. Node: absolute, `left: 2px`, `top: 6px`, `18 x 18`, radius `6px 1px 6px 1px`. Odd jobs cyan, even jobs violet. |
| Education: degrees | The wrap row (`ed`) is a column with gap 28. The degrees panel has no panel styling and no gap. Each `ed-item`: relative, padding `0 0 40px 36px` (last: none), same line (top 6, `bottom: 0`) and node as above. First node violet, second amber. Date 14 px, title 22 px / 1.25, school in the school colour, weight 600. |
| Education: Udemy | No panel. The heading and toggle as before. List gap 0. Rows lose the `.core` box: flex row, `justify-content: space-between`, gap 20, padding `11px 0`, `border-top` hairline on every row except the first. Name left, date right. |
| Footer | Unchanged (height 300). |

Print overrides win over all of this (section 13). An A4 page is about 794 px wide, so these phone rules do not apply to it.

## 10. Accessibility and interaction

- Contrast was measured on the reference by rendering each text style over its real background and taking the worst-case background pixel (inner area of the element, so rounded corners and borders do not count). It was measured on the English pages in both themes at 1440, 1024, 951, 768, 640 and 390 px, with both collapsible lists open: 214 measurements, no failures. Checked: nav, kicker, name, headline, hero sub line, About lead and body, chips, skill group names, taglines, credit, dates, company, bullets, buttons (normal and hot), language names, course dates, section headings. Every normal-size style is at least 4.5:1 and every large style at least 3:1. Lowest normal-size values: 4.6:1 (dark nav link on the bar at 1440), 5.14:1 (light tagline at 640) and 5.29:1 (light skill group name). Lowest large-text value: 5.17:1 (light headline at 951). Between 641 and 951 px the hero name, kicker, headline and sub line sit directly on the backdrop, so they depend on the sky dimming (8.4). On phones the open ledger puts About, projects and the timeline text directly on the backdrop too, which is fine because the planet sits behind the hero strip at that width. Do not change text colours or the sky art without re-measuring. `tools/contrast.py` is the script (see its header).
- Decorative elements (`rail` blocks, meters, glows, sky, skyline, pipeline arrows if any) are `aria-hidden`.
- Headings: h1 name, h2 sections, h3 groups, projects, jobs, degrees and the "Course projects" and courses labels, h4 course project names.
- Interactive targets are at least 44 px tall.
- Hover: `.btn` turns amber; nav links and plain links turn amber. No other motion. Add `transition-colors` at most, and respect `prefers-reduced-motion` (the existing smooth-scroll rule already does).
- `prefers-reduced-transparency`: solid fills (section 5.4).
- Language switch links keep `lang`, `hrefLang`, `aria-current` and the `sr-only` language name.

## 11. i18n and data changes

### 11.1 `src/i18n/labels.ts`

Add these keys to the `Labels` type and to all three languages. `SectionId` is `keyof Labels['sections']`; `languages` stays in `sections` (the hero list uses it) while `SECTION_IDS` drops it, which still satisfies the type.

| Key | EN | ET | RU |
|-----|----|----|----|
| `menuOpen` | Menu | Menüü | Меню |
| `menuClose` | Close | Sulge | Закрыть |
| `themeLight` (visible) | Light | Hele | Светлая |
| `themeDark` (visible) | Dark | Tume | Тёмная |
| `lightTheme` (accessible name) | Light theme | Hele teema | Светлая тема |
| `pipeline` | Pipeline | Torustik | Пайплайн |
| `coursesOnUdemy` | Courses on Udemy | Kursused Udemys | Курсы на Udemy |
| `emailMe` | Email me | Kirjuta mulle | Написать мне |
| `hideCourseProjects` | Hide course projects | Peida kursuseprojektid | Скрыть учебные проекты |
| `hideCourses` | Hide courses | Peida kursused | Скрыть курсы |

`darkTheme` already exists ("Dark theme", "Tume teema", "Тёмная тема"). Keep it as the accessible name of the toggle while the page is light.

Counted labels take a number `n` (3 course projects, 4 courses today). Write them as functions, using `Intl.PluralRules(lang)` where the language has more than one form:

| Label | EN | ET (one form) | RU (one / few / many) |
|-------|----|---------------|------------------------|
| `showCourseProjects(n)` | Show 1 course project / Show 3 course projects | Näita 3 kursuseprojekti | Показать 1 учебный проект / 3 учебных проекта / 5 учебных проектов |
| `showCourses(n)` | Show 1 course / Show 4 courses | Näita 4 kursust | Показать 1 курс / 4 курса / 5 курсов |

The `closeMenu` label ("Close menu") is no longer used by a dialog. Remove it if nothing else uses it.

### 11.2 `src/data/types.ts` and the three JSON files

All three language files must stay structurally identical (`resume.test.ts` compares their shapes), so add each new field to EN, ET and RU together.

| Change | Detail |
|--------|--------|
| `Basics.availability: string` | EN: `On-site or hybrid in Tallinn, or remote in the EU. Estonian citizen.` ET: `Kontoris või hübriidselt Tallinnas või kaugtööna ELis. Eesti kodanik.` RU: `В офисе или гибридно в Таллине либо удалённо в ЕС. Гражданин Эстонии.` |
| `Project.pipeline?: string[]` on "This resume" only | EN: `Pull request`, `Lint and format`, `Type-check and build`, `Deploy to Pages`. ET: `Pull request`, `Lint ja vormindus`, `Tüübikontroll ja build`, `Avaldamine Pagesis`. RU: `Pull request`, `Линтер и форматирование`, `Проверка типов и сборка`, `Публикация на Pages` |
| `Language.native?: boolean` | `true` on the Russian entry in all three files |

`availability` is new content that the owner has not reviewed in the JSON. List it in the PR.

## 12. Copy in the design that differs from the JSON

The design was written with edits to the owner's text. Do not apply them without approval (D1). Strings that only differ because the UI composes them (period dates, degree plus field, "name, label" language rows, section labels, button labels) are not listed here, nor are the new labels in section 11.

Current English JSON on the left, the design's wording on the right.

| Where | JSON | Design |
|-------|------|--------|
| `about[0]` | Software Developer with an extensive production experience. | Software developer with extensive production experience. |
| `about[1]` to `about[3]` | Three paragraphs on stack, infrastructure, Lesta Games | Two paragraphs: stack and tools in one, Lesta Games in the other, reworded and shorter (see `reference/dark.html`) |
| `about[4]` | Estonian citizen, ready to work on-site, hybrid in Tallinn or remotely in the EU. | Moved into the hero as the availability line, removed from About |
| `experience[0].summary` | ...in a cross-functional team of artists, designers, engineers and QA. | Worked on two AAA live-service titles with artists, designers, engineers and QA. Promoted from Junior to Middle within the first year. |
| `experience[0].highlights[1]` | Reviewed new mechanics and features against historical and setting standards before release. | Developed historically appropriate names and terminology for game mechanics and entities. |
| `experience[0].highlights[2]` | ...used during implementation; tracked tasks and bugs in Jira and documented in Confluence. | ...used during implementation. Tracked tasks and bugs in Jira and documented in Confluence. |
| `experience[1].position` | Internship, Infrastructure Department (ET: Praktika, taristuosakond. RU: Стажировка, Инфраструктурный департамент) | Infrastructure Intern (ET: Taristupraktikant. RU: Стажёр, инфраструктура) |
| `projects.featured[*].description` | Three texts | Reworded in the design. The "This resume" text drops the em dashes and reads "GitHub Actions checks every pull request for lint, formatting, types and build. Merging deploys to GitHub Pages automatically." |
| `projects.course[0..1].tagline` | Forkify, Omnifood | "Recipe search and bookmarking app. Final project of Jonas Schmedtmann's JavaScript course." and "Responsive landing page. Final project of Jonas Schmedtmann's HTML and CSS course." |
| `courses[0].name` | The Ultimate React Course 2025: React, Next.js, Redux & More | ...Redux and More |

The Lesta bullet is a factual claim about the owner's work, not a style edit. The owner must confirm it. Estonian and Russian carry the same edits in the reference pages (`dark.et.html`, `dark.ru.html`); the matching ET and RU JSON strings would need the same treatment.

## 13. Print

Printing and "Save as PDF" must keep working and must look like the current output: light colours, no art, flat blocks. `html` already forces light tokens in print and sets `print-color-adjust: exact`, which also keeps the language meter segments visible.

On A4 the page is about 794 CSS px wide, which is below `desk`, so the "narrow screen" rules apply in print. Override them in print variants instead of assuming desktop.

- Hide: nav bar, skip link, footer, sky, glows, photo arch, all toggle buttons, rail decoration blocks (keep the h2 text, with a bottom border as today).
- Show: avatar circle in the hero kicker row (the current print shows the photo), name, headline, location, availability, links as printed URLs (existing `shortUrl` behaviour).
- `.glass` and `.core`: transparent, no border, no shadow, no blur, no radius, no padding.
- `.chip`: transparent with a light grey border. `.btn`: no border, no background, no padding, `min-height: 0`; the existing print URL labels remain.
- Force the collapsed lists (course projects, Udemy courses) open.
- Panels, jobs and degrees get `break-inside: avoid`.
- Meters: keep the CEFR code, hide the segments.
- Record the page count of the current build's print preview before you start. The new print output should not exceed it by more than one page.

## 14. Performance

- There are around 20 blurred panels on desktop. The design removes blur below `desk`, which is the likely bottleneck on phones. Test scroll on a real mid-range phone and a mid-range laptop.
- If desktop scroll is not smooth, make blur a variable (`--glass-blur`) and set it to `none` on lower sections first. Do not add `will-change`.
- The two latin font files are about 53 KB together. The other subsets load only where needed.
- Avoid `overflow: hidden` on the wrapper (section 6).
- Images keep `loading="lazy"` except the photo and the first project image.

## 15. Tests

Update:

- `Header.test.tsx`: keep both tests. They still hold (links appear in email, LinkedIn, GitHub order with no languages; the photo has `src="/photo.jpg"` and `alt=""`). Add a check that the name heading has the accessible name "Mari Maasikas".
- `hydration.test.tsx`: it finds the toggle with `button[aria-pressed]`, which no longer exists (D5). Find the toggle by its accessible name instead, and assert its visible text equals the target theme for the real theme after hydration (`Light` when `dark` is true, `Dark` otherwise). That keeps the original purpose: no hydration mismatch, and the control reflects the actual theme.
- `resume.test.ts`: it should pass after the new fields are added to all three files. Add assertions that `availability` is non-empty and that exactly one language has `native: true` in each file.
- `ProjectLinks.test.tsx`: passes unchanged if link names still start with their labels.

Add:

- NavBar: burger toggles `aria-expanded`, link click closes, `Escape` closes and restores focus to the burger.
- Collapsible lists: both start closed (collapsed in the SSG output at every width); the toggle changes `aria-expanded` and the label and shows the list; pressing it again hides it.
- Language meter: segment count per CEFR level, and the `native` rule.
- Section rail colour rotation for the five section indices.
- Phone layout is CSS only: render the page at 390 px in a browser test (Playwright or Vitest browser mode) and assert that the About, project, job and degree blocks have no background and no border, that the hero is the only panel besides the bar, and that nothing overflows horizontally. A jsdom test cannot see media queries.

## 16. Acceptance checklist

Commands, all green: `pnpm lint`, `pnpm format:check`, `pnpm typecheck`, `pnpm test`, `pnpm build`, `pnpm check:dist`. `pnpm build && pnpm preview` shows no hydration warnings in the console on `/`, `/et/` and `/ru/`.

Visual, in dark and light, at 1440, 768 and 390 px, compared with `screenshots/` and the reference pages side by side:

- Same panel shapes (asymmetric corners on the same diagonal), blur on desktop, solid panels on tablet. On phones only the bar and the hero strip are panels.
- Same hero composition: name, headline, availability and three buttons directly on the backdrop (no panel), and one glass card with the photo arch and language meters. Planet and rings top right, behind the card.
- Section rails with the colour rotation of 8.6.
- Skills are five ruled rows without panels, with the group name in a 170 px column on desktop and above its chips on phones.
- At 390 px, dark and light, `/`, `/et/` and `/ru/`: hero strip with the arch on top, About without a panel, projects as ruled rows without descriptions, a timeline with nodes for experience and education, and Udemy courses as ruled rows. Compare with `phone-dark-en.jpg`, `phone-light-en.jpg`, `phone-dark-ru.jpg` and `phone-dark-en-expanded.jpg`.
- Projects: wide card, then two cards, then the "Course projects" heading with its closed toggle. Pressing the toggle shows three course cards. Pipeline in "This resume".
- Footer skyline with the three buttons above it.
- `/ru/` and `/et/`: Cyrillic and õ ä ö ü š ž render in Tektur and Exo 2 (not a fallback font). Check Network for the cyrillic file on `/ru/` only.
- No horizontal scroll at 320, 390, 768, 1024, 1440 and 1920 px. `tools/shoot.py` prints this check.
- Menu: opens, closes on link click and on Escape, focus returns to the burger. Both collapsible lists (course projects, Udemy courses) start closed at every width and open and close with their toggles.
- Sticky bar stays pinned while scrolling on desktop and phone.
- Keyboard: every control reachable, focus ring visible on dark and light.
- Language switch keeps the current section (`#projects` stays after switching).
- Theme switch keeps the circular transition and persists.
- Print preview: section 13.
- With "reduce transparency" enabled, panels are solid and readable.
- Lighthouse accessibility score on each language page is not lower than the current site's.

## 17. Suggested order of work

Use small pull requests, each leaving the site working:

1. Fonts, tokens, primitives and `SpaceBackdrop`, with the old components still in place.
2. `Section` rail, `About`, `Skills`, `Education`, `Experience`.
3. `NavBar`, `ThemeToggle`, `PdfButton`, `LanguageSwitch` restyle, delete `NavMenu`.
4. Hero, `LanguageMeter`, data and label additions.
5. `Projects`, `ProjectLinks`, pipeline.
6. `SiteFooter`, print, tests, clean-up of unused tokens and dependencies.

## 18. Not designed

These exist in the product but have no mock. Decide them in review, and say so in the PR:

- Active nav link style (a proposal is in 8.2).
- Hover and pressed states beyond amber on buttons and links.
- Widths above 1920 px (the page stays centred at 1200 px and the sky scales with the width).
- `og-card.html` and `public/og-image.jpg` still show the old look.
- A `theme-color` meta tag per theme.
