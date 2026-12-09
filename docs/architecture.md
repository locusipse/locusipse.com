# How the site is built

Status (2026-12-07): describes the site as built at `8a38b3d`.

The site is a static site built by [Hugo](https://gohugo.io) from Markdown
content, Go templates and one stylesheet, with no theme
([ADR-0001](adr/0001-build-with-hugo-alone.md)). GitHub Actions builds it
and publishes it to GitHub Pages
([ADR-0002](adr/0002-deploy-to-github-pages-on-every-push-to-main.md)).
What the site does is in [spec.md](spec.md); the file layout is in
[README.md](../README.md#where-things-live).

## Parts

```mermaid
flowchart LR
    content["content/*.md<br/>pages and posts"] --> hugo["Hugo<br/>(no theme)"]
    config["hugo.toml<br/>site parameters"] --> hugo
    layouts["layouts/<br/>templates"] --> hugo
    assets["assets/<br/>main.css, theme.js, images"] --> hugo
    static["static/CNAME"] --> hugo
    hugo --> public["public/<br/>the built site"]
    public --> pages["GitHub Pages<br/>locusipse.com"]
    src["source engraving"] --> engrave["scripts/engrave.py<br/>(make art)"]
    engrave --> assets
```

## Templates

`layouts/baseof.html` is the frame of every page: the head, header and
footer partials from `layouts/_partials/`, and the `main` block that each
page template fills. Hugo picks the template for a page by its kind and
section:

| Page | Template |
|---|---|
| Landing page | `layouts/home.html` |
| `/projects/` | `layouts/projects/list.html` |
| A project | `layouts/projects/single.html` |
| `/writing/` | `layouts/writing/list.html` |
| A post | `layouts/writing/single.html` |
| About (`layout: about`) | `layouts/about.html` |
| Any other list or single page | `layouts/list.html`, `layouts/single.html` |
| Not found | `layouts/404.html` |

Two partials are shared between templates: `project-card.html` (the landing
page and `/projects/`) and `post-row.html` (the landing page and
`/writing/`). A post's number is not stored: the list templates count down
from the number of posts, and `writing/single.html` finds the post's place
in the section sorted by date.

The "Where it sits" section of `projects/single.html` looks up
`/projects/planar` and `/projects/centurion` with `site.GetPage`, so it
links a project only while its page exists.

## Styling and theme

`assets/css/main.css` holds both themes as CSS variables. Dark is the
default; a `prefers-color-scheme: light` rule switches to light unless the
`<html>` element carries `data-theme`. An inline script in
`_partials/head.html` sets `data-theme` from `localStorage` before the first
paint, and `assets/js/theme.js` runs the toggle. Hugo minifies and
fingerprints the stylesheet and the script.

The fonts (Instrument Serif, JetBrains Mono, Space Grotesk) load from Google
Fonts at page load; they are not part of the build.

## Artwork

A project's engraving is two alpha masks, coloured by CSS, so one image
matches both themes ([ADR-0003](adr/0003-artwork-as-two-tinted-masks.md)).

`scripts/engrave.py` reads a source engraving in greyscale, scales it to
880 px wide and writes two WebP files to `assets/images/`:

- **ink** (`<name>-ink.webp`): opaque where the ink is. Levels are stretched
  so the darkest ink is fully opaque and plain paper is clear, with a gamma
  below 1 to thicken the lines slightly.
- **paper** (`<name>-paper.webp`): opaque where the paper is, stretched to
  the brightest highlights so a glow stays brighter than plain paper. It is
  lit only near the drawing (a blurred ink mask), so a mostly empty sheet
  glows around the figure instead of showing as a pale box.

The constants at the top of the script (`WIDTH`, `GAMMA`, `GLOW`, `HALO`)
set these. In `.engraving` in the stylesheet, the ink mask is painted with
the text colour in the light theme and the paper mask with a soft colour in
the dark theme, and both get a soft edge fade. Pillow and NumPy are needed
only for `make art`; the built images are committed.

## Build and deploy

```mermaid
sequenceDiagram
    participant Dev as Owner
    participant GH as GitHub
    participant Build as build job
    participant Deploy as deploy job
    participant Pages as GitHub Pages
    Dev->>GH: merge to main (or run the workflow)
    GH->>Build: start "Deploy site" (concurrency group pages)
    Build->>Build: install Hugo extended 0.171.1
    Build->>Build: hugo --gc --minify into public/
    Build->>GH: upload public/ as the Pages artifact
    GH->>Deploy: start after build
    Deploy->>Pages: deploy the artifact
    Pages-->>Dev: locusipse.com serves the new site
```

The workflow is [.github/workflows/deploy-pages.yml](../.github/workflows/deploy-pages.yml).
Its concurrency group `pages` does not cancel a running deploy. The Hugo
version is pinned there in `HUGO_VERSION`; the same version is named in
[README.md](../README.md#getting-started) and [AGENTS.md](../AGENTS.md).

`docs/` sits outside `content/`, so Hugo does not publish it.

## Toolchain

| Tool | Needed for |
|---|---|
| Hugo extended 0.171.1 | Building and serving the site |
| make | The tasks in the [Makefile](../Makefile) |
| python3 with Pillow and NumPy | `make art` only |

There is no theme, no npm and no other build step.
