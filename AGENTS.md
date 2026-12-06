# locusipse.com

The organization's public website: a landing page, a page for each project,
a blog and an about page. Built with [Hugo](https://gohugo.io) (built against
0.171.1) with no theme dependency, and published to GitHub Pages on every
push to `main`. [README.md](README.md) has the tasks and where everything
lives; this guide adds the rules.

## Context routing table

| If the work is about… | Read first |
|---|---|
| Running, building and the `make` tasks | [README.md](README.md#run-it-locally), [Makefile](Makefile) |
| The landing page | [content/_index.md](content/_index.md), [layouts/home.html](layouts/home.html) |
| A project's card and page | `content/projects/<project>.md`, `layouts/projects/` |
| Blog posts | `content/writing/`, [README.md](README.md#writing-a-post) |
| Site title, links, motto | [hugo.toml](hugo.toml) |
| Styling, themes, the theme toggle | [assets/css/main.css](assets/css/main.css), [assets/js/theme.js](assets/js/theme.js) |
| Project artwork and the engraving pipeline | `assets/images/`, [scripts/engrave.py](scripts/engrave.py) (`make art`) |
| Deploying and the domain | [.github/workflows/pages.yml](.github/workflows/pages.yml), [static/CNAME](static/CNAME) |
| What a project is, to describe it accurately | that project's own `README.md` and `AGENTS.md`; products' positioning documents |
| Git, writing and agent-guide rules; Python and shell | [project-standards](https://github.com/locusipse/project-standards) |

Register every new top-level directory or document in this table.

## Rules

- **Public.** Everything here is published. Never name or describe private
  repositories' unreleased plans, funding or people.
- **Describe what is built.** A project page says what the project does
  today. Planned work is labelled as planned.
- **No theme or new build dependency** without saying why in the PR. The
  site builds with Hugo alone; `make art` alone needs Pillow and NumPy.
- **Posts start as drafts** (`make post`), and are published by removing
  `draft: true`. The lorem ipsum posts are placeholders: don't present them as
  real writing.
- **Every push to `main` deploys.** Changes go through a branch and a draft
  PR, and the owner merges, per
  [project-standards' git rules](https://github.com/locusipse/project-standards/blob/main/general/git.md).

Before reporting work done, run `make build` and check it ends without errors
or warnings, and look at the changed pages with `make serve`.
