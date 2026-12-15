---
title: "Why did apples come first?"
layout: export-proof
date: 2026-12-15
draft: true
tags: [demo, machina]
description: "We added tea first. The exported list put apples first. Follow a one-line fix through Forma, Planar and Centurion."
---

A shopping list with one entry will pass an ordering test no matter
how you sort it. Two entries can fool you too. Try adding apples and
then tea. The original order and alphabetical order agree.

## Start with tea

The shopping-list example in [Forma]({{< relref "/projects/forma" >}})
asks the exporter to keep entries in the order we added them. Its
second acceptance check, TEST-2, gives us a way to tell the two
orders apart. Add tea, then apples.

Here is the row from the testing specification. Each `0a` ends a line.
The last one matters too.

```text
| TEST-2 | PRD-R2 | tea, apples | 74 65 61 0a 61 70 70 6c 65 73 0a |
```

We built a small command that reads a fresh list from standard input
and deliberately sorts it on export. Step through the recorded results
below. Choose **Failure** to compare the two lists.

{{< export-proof >}}

## Five checks passed

We opened item 1 in [Planar]({{< relref "/projects/planar" >}}) and
claimed it as the author. A [Centurion]({{< relref "/projects/centurion" >}})
workflow ran a Python check that read all six examples from the
specification and compared the command's output byte for byte.

Only TEST-2 failed. The exporter had kept both names and both line
feeds. The first byte gave it away. We expected `74` for the letter
**t** and got `61` for **a**.

```diff
-for entry in sorted(sys.stdin.buffer):
+for entry in sys.stdin.buffer:
```

## What the reviewer found

We linked commit `c72aa80` to the item and released the claim with a
note asking the reviewer to run all six checks again and confirm that
tea came first. The item stayed open.

The reviewer claimed the item and ran the same workflow. This time
the command printed tea, then apples. All six checks passed. The
reviewer closed the item with the Centurion run identifier
`01a2794e-2855-7ae7-a9de-a1cca3a0a597`.

We scripted both roles in one local exercise. The script applied the
edit. Centurion ran the checks before and after it. The film and
interactive figure replay those records.

*The narration uses a locally generated version of my voice.*
