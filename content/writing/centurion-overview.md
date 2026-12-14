---
title: "Execution and replay in Centurion"
date: 2026-12-08T12:00:00Z
tags: [overview, machina]
description: "A Centurion workflow specifies the order of operations. Its execution history records the results on which subsequent decisions depended."
---

Consider a workflow in which one agent prepares a change and a second reviews it. The reviewer must receive the revision that the first agent finished. If both sessions begin together, the reviewer may read an earlier version of the file. A favourable review would then concern a different change from the one submitted.

A dependency in the workflow expresses this constraint. The review can begin once the drafting step has supplied its result. Two reviews of that same revision may proceed concurrently if neither depends on the other.

## From specification to execution

The specification describes the intended result and the conditions under which it is acceptable. An author may supply an existing specification or prepare one in [Forma]({{< relref "/projects/forma" >}}). The workflow author expresses the dependencies between operations in Lua. A reviewer can then compare the order permitted by the workflow with the order required by the specification.

[Centurion]({{< relref "/projects/centurion" >}}) supplies the operations specific to agent sessions. Centurion Engine schedules the steps and stores the history in SQLite. The engine also handles child workflows and recovery after an interruption. Other applications can embed the engine independently of Centurion.

A call to a model or an external tool is an *activity*. The history records the call and its outcome. For terminal sessions, Centurion uses Impulsor, a program that runs a process in a virtual terminal. The recording policy determines whether a recording of the session is available in addition to the activity record.

## Inspecting a result

Centurion Explorer presents the history of a run. An individual step may have several attempts. The distinction matters when an initial attempt fails and a subsequent attempt supplies the result used by the workflow.

Product Workbench evaluates a run against a set of checks. In [Colours]({{< relref "/writing/colours" >}}), the files established that three sessions had produced the expected text. The timing records established that the sessions had overlapped. A further check established that the parent had waited for the last branch to finish before collecting the results.

## Replay

During replay, the engine supplies the recorded results of activities as the workflow reaches them. The workflow can therefore repeat its decisions without invoking the model again.

In the review example, the recorded response might request a revision. Replay can establish whether the workflow, given that response, again sends the change back to its author. It cannot establish whether a second reviewer would request the same revision or whether the criticism was sound.

## Comparison of independent runs

One aim of the project is to support continuous integration for agent workflows. Comparing the effects of a change in model or workflow requires fresh executions evaluated against the same criteria. Replaying a single history leaves the original model responses fixed, so it cannot supply that comparison.
