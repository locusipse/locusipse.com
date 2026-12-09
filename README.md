# locusipse.com

The Locus Ipse site: a landing page, project pages for Centurion and Planar, a blog, and an about page. Built with [Hugo](https://gohugo.io), no theme dependency.

What the site does is in [docs/spec.md](docs/spec.md), how it is built in
[docs/architecture.md](docs/architecture.md), and why in
[docs/adr/](docs/adr/README.md). Rules for working here are in
[AGENTS.md](AGENTS.md).

## Run it locally

```sh
brew install hugo
make serve
```

Then open http://localhost:1313. The site was built against Hugo 0.171.1.

Run `make` on its own to list every task:

| Task | What it does |
| --- | --- |
| `make serve` | Run the site locally with live reload |
| `make drafts` | Same, but also shows drafts and future-dated posts |
| `make build` | Build the production site into `public/` |
| `make clean` | Remove build output and Hugo's caches |
| `make post SLUG=my-post` | Start a new draft post |
| `make art SRC=image.png NAME=centurion` | Turn an engraving into the two themed image files (needs Pillow and NumPy) |

## Where things live

| Path | What it is |
| --- | --- |
| `content/_index.md` | Landing page headline and intro |
| `content/projects/*.md` | One file per project; the card on the landing page and the project page both come from it |
| `content/writing/*.md` | Blog posts. The six there now are lorem ipsum stubs |
| `content/about.md` | About page rows |
| `hugo.toml` | Site title, GitHub link, motto and creed |
| `layouts/` | Templates |
| `assets/css/main.css` | All styling, including the dark and light themes |
| `assets/js/theme.js` | The theme toggle |
| `assets/images/` | Project artwork, as produced by `make art` |
| `scripts/engrave.py` | The image processing behind `make art` |

## Writing a post

For a filmed demonstration, use a Hugo page bundle at `content/writing/<slug>/index.md`. The existing `demo-video` shortcode takes an accessible title and reads `colours.mp4`, `poster.jpg` and `captions.vtt` beside the article. See the [Colours post](content/writing/colours/index.md) for the embed, direct video link and narration credit. The current shortcode fixes the MP4 filename to `colours.mp4`. Preview with `make drafts` before publishing.

Add `tags: [demo, machina]` to an AI-generated demonstration, or `tags: [overview, machina]` to an AI-generated overview. Tag descriptions live under `content/tags/`.

Add a Markdown file to `content/writing/`:

```md
---
title: "Post title"
date: 2026-12-05
description: "One line shown under the title and in the post list."
---

Post body.
```

`make post SLUG=my-post` creates that file for you as a draft; remove `draft: true` to publish it.

Posts are numbered automatically by date (NOTE 01 is the oldest). An RSS feed is generated at `/index.xml`.

## Deploying

`.github/workflows/deploy-pages.yml` builds and publishes to GitHub Pages on every push to `main`. In the repo settings, set Pages to deploy from GitHub Actions. `static/CNAME` points the site at locusipse.com.
