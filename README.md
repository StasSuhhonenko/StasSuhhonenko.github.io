# Stanislav Suhhonenko — Resume

Personal resume and portfolio site: <https://stassuhhonenko.github.io/>

Built with React, TypeScript, Vite and Tailwind CSS; deployed to GitHub Pages by GitHub Actions.
See [docs/PLAN.md](docs/PLAN.md) for the plan and progress.

## Pages

The site is prerendered (static site generation) with [vite-react-ssg](https://github.com/Daydreamer-riri/vite-react-ssg):
each language is a separate HTML page with the resume already in it, and React takes over
(hydrates) once its JavaScript loads.

| URL    | Language |
| ------ | -------- |
| `/`    | English  |
| `/et/` | Estonian |
| `/ru/` | Russian  |

Old links like `/?lang=et#projects` are redirected by a script in `index.html`.
Two candidate redesigns are temporarily live under `/preview/a/` and `/preview/b/` (not indexed);
see [docs/redesign/PREVIEWS.md](docs/redesign/PREVIEWS.md).
To add a language, see [docs/adding-a-language.md](docs/adding-a-language.md).

## Development

```sh
pnpm install
pnpm dev          # local dev server (renders in the browser, no prerendering)
pnpm lint         # Oxlint
pnpm format       # Prettier (write)
pnpm typecheck    # TypeScript
pnpm test         # Vitest, once (what CI runs)
pnpm test:watch   # Vitest, re-running on every save
pnpm build        # prerender every language into dist/
pnpm check:dist   # check the built pages (run after build)
pnpm preview      # serve dist/ locally
```

`pnpm dev` doesn't prerender, so it can't show prerendering problems. To see the real
output, run `pnpm build && pnpm preview` and watch the browser console for hydration warnings.
