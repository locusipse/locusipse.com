# locusipse.com

The source of the Locus Ipse public website: a landing page, project pages
for Centurion, Planar and Forma, a blog and an about page. It is built with
[Hugo](https://gohugo.io) alone, with no theme dependency, and published to
GitHub Pages on every push to `main`.

## Status

The Projects index presents Centurion, Planar and Forma.
The editorial homepage follows the Colours demonstration. The Centurion
page explains execution and replay. Writing includes "Execution and replay in
Centurion" and the case studies on Colours, Forma, Planar, the shopping-list
export and the game loop. The six sample posts and the Undo and workflow
replay case studies are drafts.

## Getting started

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
| `content/projects/*.md` | One file per project; the card on the projects index and the project page both come from it |
| `content/writing/` | Blog posts. Six of them are lorem ipsum stubs |
| `content/about.md` | About introduction and essay |
| `hugo.toml` | Site title, GitHub link, motto and creed |
| `layouts/` | Templates |
| `assets/css/main.css` | All styling, including the dark and light themes |
| `assets/js/theme.js` | The theme toggle |
| `assets/images/` | Project artwork, as produced by `make art` |
| `scripts/engrave.py` | The image processing behind `make art` |

## Documentation

| Document | What it covers |
|---|---|
| [Writing guide](docs/writing-guide.md) | Technical voice, worked examples, evidence and editorial review |
| [Editorial style guide](docs/style-guide.md) | Typography, page composition, engraving scale and revision history |
| [Spec](docs/spec.md) | What the site does: pages, routes, front-matter fields, themes, publishing |
| [Architecture](docs/architecture.md) | How it is built: templates, styling, the artwork pipeline, build and deploy |
| [Decisions](docs/adr/README.md) | Why choices were made |
| [Writing a post](docs/guides/writing-a-post.md) | Adding a post, a filmed demonstration, tags |
| [Deploying](docs/guides/deploying.md) | The Pages workflow, the repository setting and the domain |
| [Contributing](CONTRIBUTING.md) | Prerequisites, checks and pull request rules |
| [AGENTS.md](AGENTS.md) | Rules for working here |

## License

The written content, everything under `content/`, is licensed under
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
([LICENSE-CONTENT](LICENSE-CONTENT)). The code, meaning the templates, styles,
scripts and configuration, is licensed under MIT ([LICENSE](LICENSE)).
