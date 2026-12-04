# Content to rewrite

Every prose passage in [`src/data/resume.en.json`](../src/data/resume.en.json) is a **draft**
assembled from the RxResume exports. Rewrite each one in your own, confident words, then tick it.
Estonian and Russian are translated only after every box here is ticked (milestone 10).

The draft markers live here rather than inside the JSON so that "TODO" text never appears on the
live site.

## About

- [ ] Paragraph 1 — the one-line pitch
- [ ] Paragraph 2 — TypeScript / React and the projects
- [ ] Paragraph 3 — server side and infrastructure (Pipedrive, Node.js, PostgreSQL)
- [ ] Paragraph 4 — Lesta Games and working in a product team
- [ ] Paragraph 5 — location, languages, what you are looking for

## Skills

- [ ] Check every group: remove anything you would not want to be interviewed on, add what is
      missing. "Backend" is the thinnest group — what else do you use there?

## Experience

- [ ] Lesta Games — summary and 5 highlights
- [ ] Pipedrive — summary and 3 highlights (the export only says "December 2022": confirm the
      dates)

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
