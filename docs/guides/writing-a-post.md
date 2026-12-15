# Writing a post

How to add a post to `content/writing/`. What the site does with posts
(numbering, lists, drafts) is in [the spec](../spec.md#writing).

Follow the [writing guide](../writing-guide.md) when drafting the title, description and body.

## A plain post

Add a Markdown file to `content/writing/`:

```md
---
title: "Post title"
date: 2026-12-05
description: "An account of the subject shown under the title and in the post list."
---

Post body.
```

`make post SLUG=my-post` creates that file for you as a draft; remove
`draft: true` to publish it.

Posts are numbered automatically by date (NOTE 01 is the oldest). An RSS
feed is generated at `/index.xml`.

## A filmed demonstration

For a filmed demonstration, use a Hugo page bundle at
`content/writing/<slug>/index.md`. The existing `demo-video` shortcode takes
an accessible title and reads the bundle’s single MP4, `poster.jpg` and
`captions.vtt` beside the article. The
[Colours post](../../content/writing/colours/index.md) uses a dedicated
[case study template](../../layouts/writing/colours.html) to place the
player beside its chapter links. Keep the narration credit in the post.
Use the shortcode only when the template does not already embed a player.
The [Forma post](../../content/writing/forma/index.md) uses its own
[template](../../layouts/writing/forma.html) with chapter links and a table
of contents. Preview with `make drafts` before publishing.

## Tags

Add `tags: [demo, machina]` to an AI-generated demonstration, or
`tags: [overview, machina]` to an AI-generated overview. Tag descriptions
live under `content/tags/`.

## Film metadata

The Forma, Planar and Colours articles keep the running time and chapter links
in `recording.json` beside the film. Replace the metadata with each new cut.
Use the [Planar recording](../../content/writing/planar/recording.json) as
an example. Preserve fractional seconds in `start` and round only the visible
`label`. Keep one chapter named `Parallel branches` in Colours so the homepage
and Centurion page can seek to the recorded sessions.
