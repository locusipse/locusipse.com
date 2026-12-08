---
title: "What is Centurion?"
date: 2026-12-08T12:00:00Z
tags: [overview, machina]
description: "Centurion runs agent work as a sequence of recorded steps. A developer can specify how those steps depend on one another, inspect an execution, and check its result."
---

Consider a workflow that asks one agent to draft a change and a second to review it. A developer needs to specify which version the reviewer receives, what happens if the first session stops, and what evidence counts as a successful review. The final answer in a chat captures little of that information.

Centurion gives the developer a way to express those decisions in Lua. A workflow defines the order of operations, the work that can proceed in parallel, and the conditions for continuing. A step that interacts with the outside world is an *activity*. The run history records the activity and its outcome. That distinction matters during replay: the engine can use an earlier result to check the workflow’s decisions without launching the agent session again.

## From specification to execution

Work can begin with **Forma**, which helps an author turn an intent into a specification and acceptance checks. **Planar** keeps track of the work across sessions, including ownership, next steps, and links to commits. A developer can also bring an existing specification to Centurion. Its authoring tools use the approved specification, checks, and available activities to produce a Lua workflow bundle for review.

At execution time, **Centurion Engine** schedules the steps and stores their history in SQLite. It handles dependencies, child runs, and recovery after an interruption. The engine is a general-purpose component that other applications can embed. **Centurion** supplies the agent-specific operations. For terminal sessions it uses **Impulsor**, which runs a program in a virtual terminal and can capture the session under the run’s recording policy.

## Inspecting a result

A developer can watch a local run from the command line or open **Centurion Explorer** to inspect it in a browser. Explorer connects a workflow step to its attempts, outputs, and available recordings. **Product Workbench** supplies end-to-end scenarios and grades the evidence they produce.

The Colours demonstration shows why those are distinct jobs. Three correct files establish that three tasks produced the expected text. They tell us little about whether the tasks ran concurrently. Explorer exposes the execution history. Workbench checks it against the files to establish that the tasks overlapped and that their parent waited for all three. [Watch the Colours demonstration]({{< relref "/writing/colours" >}}).

## Where Centurion is headed

The broader aim is continuous integration for agent workflows. A team should be able to change a model or revise one step, run the same evaluation, and see how the change affected the result. Replaying an existing run checks whether the workflow made the same decisions from the recorded inputs. Running it again with a different model measures how that model performs on the task.

Today the Colours scenario provides a concrete example of recorded execution and evaluation. General support for comparing models across workflows is a development goal. The intended outcome is a reviewable record of what changed, which checks passed, and what the new run cost.
