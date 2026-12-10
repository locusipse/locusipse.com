---
title: "Ordered and parallel execution in Colours"
date: 2026-12-08
tags: [demo, machina]
description: "The Colours scenario tests execution order and concurrency. All ten checks passed across two workflows."
---

For an introduction to the components used in this demonstration, read [What is Centurion?]({{< relref "/writing/centurion-overview" >}}).

{{< demo-video "Colours workflow demonstration" >}}

[Open the recording · 1 min 27 sec](colours.mp4)

The ordered workflow used two Codex sessions to update a single file. The first session wrote `red` to `notes.txt`. After it finished, the second appended `blue`. Workbench checked both the final file contents and the execution order recorded for the two sessions.

The parallel workflow used three sessions in separate directories. Two wrote colour names, `red` and `green`, and the third wrote the number `2`. Forma provided the specification, Centurion executed the reviewed Lua workflow, and Impulsor ran the terminal sessions. The recording opens with the replay checks. Footage of the live runs in Explorer begins at **0:42**.

The execution records show that all three parallel turns overlapped for **9.525 seconds**. The parent workflow collected one result from each branch after all three completed. Product Workbench verified the output files, the recorded attempts, and the timing of the join.

## Release notes

- **Centurion** runs a reviewed Colours submission within its approved budget.
- **Workbench** checks the output files and execution evidence together.
- **Explorer** lets you trace a retained document back to the stage that produced it.

*Narration was generated locally using the author’s cloned voice.*
