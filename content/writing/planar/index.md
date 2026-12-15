---
title: "Reviewing a one-letter change in Planar"
layout: planar
date: 2026-12-14
tags: [demo, machina]
description: "An author changed one letter in a test and handed the work to a reviewer. We followed the commit through Planar to see what the next session could recover."
duration: "1 min 43 sec"
chapters:
  - [0, "0:00", "Is the work done?"]
  - [8.2, "0:08", "Two passing results"]
  - [28.6, "0:29", "A commit in Planar"]
  - [55.8, "0:56", "The handoff"]
  - [76.2, "1:16", "Review and completion"]
---

The most useful result of this review was a failing test. We had two
ways to export a shopping list. One preserved the order in which we
entered the groceries. The other sorted them. Our first check accepted
both.

The [Forma example]({{< relref "/projects/forma" >}}#example) explains
the mistake in the specification. Here we followed the correction
through [Planar]({{< relref "/projects/planar" >}}), a work ledger that
keeps a record of commits, claims and outstanding actions across
sessions. What would a reviewer find after the author stopped work?

## A change of case

We used a small Python program to compare two byte sequences. Each
entry ends with a line feed. For the input `Tea`, then `apples`, we
expected `Tea\napples\n`. Capital T precedes lowercase a in UTF-8
byte order. Sorting left the list untouched.

The author claimed item 1 and changed `Tea` to `tea` in the input
and the expected output of TEST-2. The requirement stayed the same.
The Git commit was `dc10816`.

## How the commit reached the reviewer

We installed Planar’s Git hook in a fresh repository. After the commit,
`planar orient --offline` listed it under *Unclaimed commits of the
last day*. The author already held a claim on item 1. Planar still
needed a link between that item and this particular revision.

The author supplied the link and released the claim. These commands
use the generation number returned by the first claim.

```sh
planar attribute 1 HEAD --repo . --actor author \
  --holder author --generation 1
planar release 1 --holder author --generation 1 \
  --note 'Run TEST-2 against both exporters. Only insertion order should pass.'
```

The release note became the next action. The item was still active,
with no current holder. A new session could read the instruction
and find the commit without seeing the author’s conversation.

## Replay the handoff

Select **Link**, then **Release**. Watch the holder change while the
commit stays put. Select **Review** to see the second claim, or
**Result** to compare the two outputs.

{{< planar-ledger >}}

The reviewer ran `planar claim 1 --holder reviewer` and received
generation 2. Here is the comparison from the revised commit. We
modelled the sorting error by passing the same export function a
sorted copy of the entries.

```python
def export(items):
    return b"".join(item + b"\n" for item in items)

items = [b"tea", b"apples"]
expected = b"tea\napples\n"
for name, rows in [("insertion", items), ("sorted", sorted(items))]:
    result = export(rows)
    print(name, repr(result), "PASS" if result == expected else "FAIL")
```

Running the comparison produced two different byte sequences.

```text
insertion b'tea\napples\n' PASS
sorted b'apples\ntea\n' FAIL
```

Lowercase t follows a. The sorting version now put apples first,
exactly the mistake the check was supposed to catch.

## What the history proves

The reviewer recorded the result against the second claim.

```sh
planar complete 1 --holder reviewer --generation 2 \
  --note 'TEST-2 accepted insertion order and rejected sorting.'
```

The item disappeared from the open list.
`planar history --item 1` still showed both claims, the commit,
the release and the completion note.

We ran both roles in a local exercise with Planar 0.1.0-native.8.
The film and figure replay the recorded events. We shortened the
commit identifier and omitted local paths and timestamps. The
comparison program produced the pass and fail results. The reviewer
entered the conclusion into Planar. The history alone cannot tell us
whether someone actually ran the check.

*Narration was generated locally using the author’s cloned voice.*
