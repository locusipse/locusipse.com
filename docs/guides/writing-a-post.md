# Writing a post

How to add a post to `content/writing/`. What the site does with posts
(numbering, lists, drafts) is in [the spec](../spec.md#writing).

## A plain post

Add a Markdown file to `content/writing/`:

```md
---
title: "Post title"
date: 2026-12-05
description: "One line shown under the title and in the post list."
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
an accessible title and reads `colours.mp4`, `poster.jpg` and
`captions.vtt` beside the article. See the
[Colours post](../../content/writing/colours/index.md) for the embed, direct
video link and narration credit. The current shortcode fixes the MP4
filename to `colours.mp4`. Preview with `make drafts` before publishing.

## Tags

Add `tags: [demo, machina]` to an AI-generated demonstration, or
`tags: [overview, machina]` to an AI-generated overview. Tag descriptions
live under `content/tags/`.
