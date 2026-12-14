# Classical Editorial

Locus Ipse reads like an illustrated technical publication. A reader should
be able to explain what happened in a run, find the evidence and choose a
tool before watching a video. Use the [original brief](design-brief.md) for
the questions behind the design. The [early studies](compare.html) record
alternatives. Classical Editorial is the direction for new work.

## Page structure

- **Home.** Identify the publisher’s three areas of work. Present the measured
  interval in the text of the opening, where it remains legible on a phone. Follow it with a case study, tools grouped by
  task and the published technical notes.
- **Project.** Link the repository beside the introduction. Give each project a
  worked example before the general account. Use the margin only for a
  concrete qualification.
  For example, replay uses recorded results. Comparing fresh runs across
  models remains a goal.
- **Reading.** Give the article a quiet opening, a short description and
  a date. Keep the body to a single column, up to 700 pixels wide. Put
  section links in the desktop margin and fold them above the first
  paragraph on phones. Keep the drop cap clear of the second line.

Keep claims in the main text even when a figure or video illustrates them.
For Colours, the files establish the outputs. The history establishes
9.525 seconds of shared execution and the parent’s wait for all three
results. Label diagrams as schematic when the geometry is illustrative.
Use recorded values for axes. Link to the parallel branches at 1:03. The 0:42 chapter
introduces the live runs with a title card. Identify the earlier Explorer
interface beside the recording.

### Product roles and availability

Planar records work and handoffs. Centurion runs workflows and records
their results. Explorer helps investigate a run. Forma helps
authors write and review Markdown specifications and acceptance checks.
It leaves execution and tracking to other tools. Keep the option to bring
an existing specification. Verify public access to the Forma, Centurion
and Centurion Engine repositories before publishing links to them.

## Editorial voice

Follow the [writing guide](writing-guide.md) for all public prose.
Explain each project in a formal technical voice. Give examples and
qualifications the space they require. Adapt the composition to the
explanation. Credit narration in the article.

Leave the name and Latin phrases unexplained. Use the motto and the occasional visual joke sparingly. The 404
page can reward a careful look with a snail on a milestone. Its links
still need to make sense to anyone who misses the joke.

## Type and layout

Use the variables in [main.css](../assets/css/main.css). Baskerville leads
the display stack, Georgia carries prose and the system sans serif stack
handles controls and small labels. Check wraps with the fallback fonts.
Reserve monospace for filenames, code and literal outputs.

Use warm paper, near-black ink and oxblood for emphasis and links. In dark
mode keep the paper tone in the lettering and lighten the accent. Pair
colour with words or another visible cue. Give a headline one meaningful
italic phrase. Use double rules at the masthead and foot, fine lines
between entries and a centred ornament at chapter breaks. Keep the
margin for notes a reader can use. On narrow screens place each note
directly after its passage.

## Engravings and scale

Choose a subject that gives the page its own identity. Start with a
black-and-white engraving with fine crosshatching, readable silhouettes
and clear areas of light. Keep captions and product information in HTML.

- **Plate I, homepage.** The centurion is the principal figure.
  Keep the eclipse and the LEG LUNAE standard with him.
- **Plate II, Centurion.** The aqueduct dominates the valley. The small
  column follows the existing road at lower right, where the travellers
  and mule appeared. At phone size the arches should read first. Readers
  can discover the legion on a closer look. Keep the scale of the road
  and the original light in the sky.
- **Plate III, Planar.** Two surveyors mark a route across a valley. Keep
  their work legible at the edge of the image and the road in view.
- **Plate IV, Projects.** A forum under construction unites several trades.
  Keep the crane, workers and colonnade in the wide crop.
- **Plate V, Forma.** An architect and an assistant review the design for
  the forum. Show the plan and its scale model together so a reader can
  compare them, just as the page compares two versions of a check.
- **Plate VI, Writing.** The two scribes sit in a shaft of light. Leave
  the desks and the shelves visible at phone size.
- **Plate VII, About.** Rome fills the workshop view. A partly carved
  capital and the little figure at the left connect the city to its makers.
- **Publisher’s mark.** Use seal I, the corona between crossed laurel branches,
  beside the creed and in the footer. The slight rotation keeps the outer
  moon clear of the leaves. Keep the LI monogram in the masthead. At favicon size
  use study III, the corona. The rays recall the sky in Plate I. Keep the
  pale opening and outer moon aligned, with fewer rays at small sizes.
- **Article vignette.** The unframed ledger sits beside the title and
  shrinks above the text on phones. Let the surrounding paper show through.

The recurring Roman details are optional. When revising one detail, start
from the approved composition and limit the change to the relevant area.
Compare at actual page size before judging the full-resolution drawing.

## Keep a reversible record

Give each new plate a distinct filename stem. Preserve the previous ink
and paper masks, the source artwork and the previous preview. Keep large
source files and review archives outside the published site. Build new
pairs with `make art SRC=path/to/source.png NAME=unique-stem`. See the
[artwork pipeline](architecture.md#artwork) for the mask conventions.

For the homepage, set `plate` in [the landing page](../content/_index.md)
to `centurion-fine` for the lighter 1254-pixel redraw or `centurion` for the
original 880-pixel engraving. Compare the standard, the shield and the
distant ranks at the same display size in each theme. Preserve enough
source detail for twice the displayed width of the plate.

To revisit a Centurion project plate, change these three fields together in
[centurion.md](../content/projects/centurion.md). Leave `artAlt` alone.
It belongs to the homepage.

| plate | plateTitle | plateAlt |
|---|---|---|
| `aqueduct` | The aqueduct | Three tiers of stone arches span a valley above two travellers and a mule. |
| `legion` | The march | A centurion leads a legion beneath the aqueduct. An eclipse above the valley echoes the emblem on their standard. |
| `road` | The aqueduct | A Roman aqueduct spans a river valley. A distant column of soldiers follows the road at lower right. |

When a design choice changes, record its reason here. Put behaviour and
field changes in the [spec](spec.md) and implementation details in the
[architecture](architecture.md). Keep [AGENTS.md](../AGENTS.md) short
enough to direct the next contributor to those sources.

## Technical edition

The illustrated edition placed a measurement in a plate caption and
used the same four-step opening for each project. The technical edition
retains the engravings and separates each drawing from the evidence.
Centurion annotates a run, Forma compares revisions and Planar illustrates
the handoff of that change. Readers can examine all three accounts without
playing a recording. When the margin would make the diagram labels too
small, place the figure beneath the associated explanation.

## Review the page

1. Run `make build` and `make serve`. Compare the first screen and full page
   at 1440 and 390 pixels. Check for clipping at 320 pixels.
2. Check light and dark modes, keyboard focus, menu and contents navigation,
   readable contrast, reduced motion and the order of text without scripts.
3. Verify that the recording starts only on request, captions work, the
   timestamp opens the right passage and Escape closes the player.
4. Keep the previous version available during review. Change one major
   variable at a time so a reader can say what improved.
