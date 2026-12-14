# locusipse.com

The organization's public website: a landing page, a page for each project,
a blog and an about page. Built with [Hugo](https://gohugo.io) (built against
0.171.1) with no theme dependency, and published to GitHub Pages on every
push to `main`. [README.md](README.md) has the tasks and where everything
lives; this guide adds the rules.

## Context routing table

| If the work is about… | Read first |
|---|---|
| What the site does: pages, routes, front-matter fields, themes, publishing | [docs/spec.md](docs/spec.md) |
| How it is built: templates, styling, the artwork pipeline, build and deploy | [docs/architecture.md](docs/architecture.md) |
| Why a choice was made, and writing a new ADR | [docs/adr/README.md](docs/adr/README.md) |
| Running, building and the `make` tasks | [README.md](README.md#getting-started), [Makefile](Makefile) |
| Contributing from outside: prerequisites, checks, pull request rules | [CONTRIBUTING.md](CONTRIBUTING.md) |
| Public prose, headings, captions and link labels | [docs/writing-guide.md](docs/writing-guide.md) |
| Editorial direction, engravings and preserving iterations | [docs/style-guide.md](docs/style-guide.md) |
| Original redesign brief and visual directions | [docs/design-brief.md](docs/design-brief.md) |
| Interactive homepage studies | [Comparison](docs/compare.html), [docs/homepage.html](docs/homepage.html) |
| The landing page | [content/_index.md](content/_index.md), [layouts/home.html](layouts/home.html) |
| A project's card and page | `content/projects/<project>.md`, `layouts/projects/` |
| Blog posts | `content/writing/`, [docs/guides/writing-a-post.md](docs/guides/writing-a-post.md) |
| Site title, links, motto | [hugo.toml](hugo.toml) |
| Styling, themes, the theme toggle | [assets/css/main.css](assets/css/main.css), [assets/js/theme.js](assets/js/theme.js) |
| Project artwork and the engraving pipeline | `assets/images/`, [scripts/engrave.py](scripts/engrave.py) (`make art`) |
| Deploying and the domain | [docs/guides/deploying.md](docs/guides/deploying.md), [.github/workflows/deploy-pages.yml](.github/workflows/deploy-pages.yml), [static/CNAME](static/CNAME) |
| What a project is, to describe it accurately | that project's own public `README.md` (its status line) and `AGENTS.md`. Copy nothing from private material |
| Git, writing and agent-guide rules; Python and shell | [project-standards](https://github.com/locusipse/project-standards) |
| Raising a need or handing off work | [the inbox pattern](https://github.com/locusipse/project-standards/blob/main/general/inbox.md) |

Register every new top-level directory or document in this table.

## Handing off work

The organization's private guides route needs and handoffs for this site.
Public files here link to nothing private and copy nothing from it. How
handoffs work in general:
[the inbox pattern](https://github.com/locusipse/project-standards/blob/main/general/inbox.md).

## Rules

- **Writing.** Follow the [writing guide](docs/writing-guide.md). Explain the
  software in formal prose. Avoid sales language and arbitrary length limits.
- **Design.** Follow the [editorial style guide](docs/style-guide.md).
  Preserve earlier plates and previews under distinct names. Record changes
  to the direction and the reasons for them in the guide.
- **Public.** Everything here is published. Never name or describe private
  repositories' unreleased plans, funding or people.
- **Describe what is built.** A project page says what the project does
  today. Planned work is labelled as planned.
- **No theme or new build dependency** without saying why in the PR. The
  site builds with Hugo alone; `make art` alone needs Pillow and NumPy
  ([ADR-0001](docs/adr/0001-build-with-hugo-alone.md),
  [ADR-0003](docs/adr/0003-artwork-as-two-tinted-masks.md)).
- **Posts start as drafts** (`make post`), and are published by removing
  `draft: true`. The lorem ipsum posts are placeholders: don't present them as
  real writing.
- **Public links.** Check repository links and installation instructions
  without signing in before pushing. Where source is unavailable, link
  to the published case study instead.
- **Every push to `main` deploys.** Changes go through a branch and a draft
  PR, and the owner merges, per
  [project-standards' git rules](https://github.com/locusipse/project-standards/blob/main/general/git.md)
  ([ADR-0002](docs/adr/0002-deploy-to-github-pages-on-every-push-to-main.md)).
- **Docs change with the site.** A change to pages, front-matter fields,
  themes, templates or the deploy updates [docs/spec.md](docs/spec.md) or
  [docs/architecture.md](docs/architecture.md) in the same change. A new
  build dependency, theme or deploy change gets an ADR.

Before reporting work done, run `make build` and check it ends without errors
or warnings, and look at the changed pages with `make serve`. For a change
to the docs, also run `make check-docs` in the workspace.
