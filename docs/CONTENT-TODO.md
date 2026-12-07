# Content to rewrite

Every prose passage in [`src/data/resume.en.json`](../src/data/resume.en.json) is a **draft**
assembled from the RxResume exports. Rewrite each one in your own, confident words, then tick it.
Estonian and Russian are translated only after every box here is ticked (milestone 10).

The draft markers live here rather than inside the JSON so that "TODO" text never appears on the
live site.

## About

Rewritten by the owner, with the headline changed to "Full-Stack Web Developer". The first
paragraph is shown larger, as the pitch.

- [x] Pitch — "Software Developer with an extensive production experience."
- [x] Paragraph 2 — stack, version control and where projects are deployed
- [x] Paragraph 3 — infrastructure and deployment
- [x] Paragraph 4 — Lesta Games: shipped content and design documentation
- [x] Paragraph 5 — citizenship and work format (on-site, hybrid in Tallinn, remote in the EU)

## Skills

- [x] AI Tooling group added: Claude Code, Codex, T3 Code, n8n, Agentic Workflows, MCP Connectors
- [x] Docker and Kubernetes added to DevOps & Tools
- [ ] Check every group: remove anything you would not want to be interviewed on, add what is
      missing. "Backend" is the thinnest group — what else do you use there?
- [ ] About mentions Jinja2 and YAML, but no skill group lists them: add them, or drop them from
      About

## Experience

- [x] Lesta Games — summary and 5 highlights (approved as they are)
- [x] Pipedrive dates — December 2022 only, confirmed
- [ ] Pipedrive — summary and 3 highlights

## Projects

- [ ] Project-X — tagline and description
- [ ] Translatio Imperii — tagline and description
- [ ] This resume — tagline and description
- [ ] Forkify, Omnifood, UsePopcorn — taglines

## Education & courses

- [ ] Keep the Courses list? (It came from the database / infrastructure exports.)
- [ ] Course names and completion months are correct

## Page labels (Estonian and Russian)

The site's own words — section headings, "present", "Code" / "Live" and so on — live in
[`src/i18n/labels.ts`](../src/i18n/labels.ts) and are already translated. Proofread them:

- [ ] Estonian labels (e.g. "Minust", "Töökogemus", "tänaseni", "Demo")
- [ ] Russian labels (e.g. "Обо мне", "Опыт работы", "по настоящее время", "Демо")
- [ ] "Dark theme" button name: "Tume teema" / "Тёмная тема"
- [ ] "Save as PDF" button: "Salvesta PDF-ina" / "Сохранить в PDF"
- [ ] Navigation: "Jaotised" / "Разделы" (Sections), "Sulge menüü" / "Закрыть меню" (Close menu),
      "Liigu sisu juurde" / "Перейти к содержанию" (Skip to content)
