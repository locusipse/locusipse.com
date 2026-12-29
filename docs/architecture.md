# How the site is built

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
| Project pages | `layouts/projects/single.html` |
| `/writing/` | `layouts/writing/list.html` |
| Forma case study | `layouts/writing/forma.html` |
| Colours | `layouts/writing/colours.html` |
| Planar case study | `layouts/writing/planar.html` |
| Shopping-list export | `layouts/writing/export-proof.html` |
| Game loop | `layouts/writing/tick-order.html` |
| Undo | `layouts/writing/undo-tick.html` |
| Workflow replay | `layouts/writing/workflow-replay.html` |
| A standard post | `layouts/writing/single.html` |
| About (`layout: about`) | `layouts/about.html` |
| Any other list or single page | `layouts/list.html`, `layouts/single.html` |
| Not found | `layouts/404.html` |

The projects index uses `project-card.html` for published project entries.
Forma, Planar and Centurion are regular pages under `content/projects/`.
The shared project template places a worked example after the opening.
The `history` partial annotates the common interval and join. The `handoff`
partial illustrates a Planar task and the `revision` partial compares
Forma checks. The `forma` partial renders the six shapes and sample brief.
The homepage and writing list
share `post-row.html` and number the posts by date. The article template uses
Hugo’s table of contents. A native disclosure starts open and collapses on
small screens when scripting is available.

The homepage and Centurion page share the `join`, `recording-link` and `player`
partials. `assets/js/player.js` opens a native dialog and seeks to the
requested time. Without JavaScript the links open the article or recording.
Each filmed case study keeps one MP4, a poster and English captions in
its page bundle. The filmed articles use `video.html` to
select the bundle’s MP4. Their chapter links seek within the inline player.
The `demo-video` shortcode uses the same partial.
The header has a skip link and a compact disclosure on phones. The theme
script also handles Escape and focus leaving the menu.

The writing templates share `post-byline.html`, which links each
tag to its Hugo term page. The Forma article uses the `forma-figure`
shortcode to show a specification comparison, a game replay, a terminal
recording and a walkthrough of the specification, plan, tasks, C source
and test. The [recording partial](../layouts/_partials/recording.html)
reads the film duration and chapters from the bundle’s `recording.json`.
The chapter links use fractional seconds for seeking and rounded labels
for display. The homepage and Centurion page use the same metadata for
the Colours running time and Parallel branches link.
Each frame selects one figure with the `figure` query parameter so the
browser does not scroll the article to an embedded fragment. The parent page uses
`assets/js/figures.js` to fit the frame to its contents. Readers without
JavaScript get a short text account.

To refresh the figures, replace `assets/forma/` with the exported
`figures/` directory and its adjacent JavaScript and CSS files. Keep the
query parameter handling in `figures/player.js` and the matching
`.embedded` selectors in `figures/index.html`. Keep the slide deck separate. Hugo publishes these resources only when it renders
the shortcode. The site build needs no additional tools.

The [Planar article](../content/writing/planar/index.md) uses
[its own template](../layouts/writing/planar.html).
The `planar-ledger` shortcode publishes the replay under `assets/planar/`
when the article renders. It starts paused. Readers without JavaScript
can follow the commands and results in the article.

The Colours article embeds the `colours-history` figure. Its shortcode
copies the same playback modules and theme used by the Planar replay.
The figure labels the timeline as a schematic. The film keeps the
original audio, captions and Explorer clip at 1:03 so existing chapter
links still reach the recorded branches.

## Styling and theme

`assets/css/main.css` holds both themes as CSS variables. Dark is the
default; a `prefers-color-scheme: light` rule switches to light unless the
`<html>` element carries `data-theme`. An inline script in
`_partials/head.html` sets `data-theme` from `localStorage` before the first
paint, and `assets/js/theme.js` runs the toggle. Hugo minifies and
fingerprints the stylesheet and the script.

The site uses local font stacks led by Baskerville for headings and Georgia
for prose. There are no remote font requests.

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
set these. The `plate.html` partial supplies fingerprinted mask URLs to CSS.
The framed centurion and aqueduct plates switch masks with the theme.
The homepage uses `centurion-fine`, a 1254 × 1254 AI-assisted redraw of
the original 880 × 880 plate. Both mask pairs remain available. The
redraw retains its native resolution so the fine strokes remain distinct
on high-density screens.
The ledger and milestone use the ink silhouette in both themes to keep the page around
the drawing clear. The `road` variant combines the original aqueduct with
a small AI-generated detail on its lower right road. The
[style guide](style-guide.md) records the plate choices. The aqueduct,
legion and ledger are original AI-generated
illustrations encoded as 1200 × 800 masks. The architect, surveyors and forum
are AI-generated 1536 × 1024 plates. The forum uses a wider crop on desktop
and shows more of the illustration on phones. Pillow and NumPy are needed
only for `make art`. The built assets live under `assets/images/`.

The AI-generated workshop, scriptorium and milestone are 1200-pixel
illustrations. `_partials/seal.html` draws the publisher’s mark as an
inline SVG in the current accent colour. The seal places the 21 rays of
the full corona between two mirrored laurel branches. The smaller `static/favicon.svg`
and `static/workshop.jpg` are served directly. The favicon uses the browser’s
colour preference and switches to ten broader rays at 24 pixels and below.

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

### Shopping-list replay

The export-proof article uses the shared recording and chapter partials.
Its shortcode publishes a self-contained figure under assets/export-proof.
The figure reads a recorded extract and makes no calls to product services.
The home page links to the published case study from its opening section.
The link shows the duration from the same recording metadata as the article.

### Game-loop replay

The tick-order case study pairs the recorded C traces with a browser model.
The article iframe and standalone playground share the same command model.
Both policies start on square two. The timeline stores one batch per tick
and reconstructs both states from the selected prefix. Running a new tick
after rewinding replaces the suffix. Undo and redo keep up to 64 edits in
memory. The KDL and spec views show recorded cases from the two policies.
Presentation and recording modes hide the playground and retain the twelve
recorded steps.

The Undo case study embeds the figure from `assets/undo-tick/`.
Its game loads the adjacent `undo.wasm` on the same origin. Copy the figure,
receipt script, module and shared styles and playback scripts together after
the figure source's `make undo-web` compares the twelve native and browser traces.

### Workflow replay

The workflow-replay case study combines the recorded timeline with a
read-only capture of Centurion Explorer in the film. The figure reads
three local extracts. It shows command intervals and child completion
times separately. Selecting a run or scrubbing its history never submits
a workflow. The public page needs no Explorer service.
