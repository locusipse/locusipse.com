---
title: "Ordered and parallel execution in Colours"
layout: colours
date: 2026-12-08
tags: [demo, machina]
description: "Two workflows examined the order in which Codex sessions ran. One required successive edits to a single file. The other required three sessions to overlap and the parent to wait for all three."
---

## One file, two edits

Two Codex sessions updated `notes.txt`. The first wrote `red`. The second appended `blue`. A file containing the two entries in that order establishes the order of the writes. It leaves open the possibility that both sessions were running when the first write occurred.

Product Workbench evaluated the file and the execution history separately. The first session’s recorded end preceded the second session’s start. The workflow therefore satisfied the stronger condition that the sessions themselves ran in sequence.

## Three branches, one join

In the second workflow, three sessions wrote `red`, `green` and `2` in separate directories. Each could complete its assignment independently. Running the sessions in sequence would have produced the same files.

The common interval begins at the latest of the three start times and ends at the earliest finish. In this run the difference was **9.525 seconds**. The interval measures the time during which all three sessions were running. It does not measure the duration of the entire workflow or the time saved by parallel execution.

The parent workflow had a separate obligation. It could collect the results only after every branch had finished. Workbench compared the join with the completion of the last branch and confirmed that the parent collected one result from each.

The join resolved **1.852 seconds** after the last turn finished. This
second interval starts after the common interval has already ended.
It includes everything between that last finish and the join. We
cannot tell from the two timestamps how much of it the parent spent
collecting results.

## Read the timeline

Select **Overlap** to see the interval when all three sessions were
running. Then select **Join** to see what the parent had to wait for.
The two durations come from the recorded run. The positions and lengths
of the individual bars are illustrative.

{{< colours-history >}}

## Results of the ten checks

All ten checks passed across the two workflows. They covered file contents, the order of the edits, the common interval and the parent’s collection of results. These observations concern the two recorded executions. They do not establish how frequently a subsequent run would produce the same outcome.

## Release notes

The specification was prepared with [Forma]({{< relref "/projects/forma" >}}). [Centurion]({{< relref "/projects/centurion" >}}) ran the reviewed Lua workflows within the approved budget. Impulsor ran the terminal sessions. The accompanying note [Execution and replay in Centurion]({{< relref "/writing/centurion-overview" >}}) describes the relationship between recorded activities and replay.

The recording shows the version of Explorer used for this experiment. At 0:42 a title card introduces the live executions. The parallel branches appear at 1:03, followed by the account of the shared interval and the join.

*Narration was generated locally using the author’s cloned voice.*
