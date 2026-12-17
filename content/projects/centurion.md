---
title: "Centurion"
number: I
task: Workflow execution
plateNumber: II
chapter: "Execution and *replay*"
plate: "road"
plateTitle: "The aqueduct"
plateAlt: "A Roman aqueduct spans a river valley. A distant column of soldiers follows the road at lower right."
weight: 1
demo: colours
caseStudy: "/writing/colours/"
caseLabel: "Watch the Colours experiment"
firstLink: Execution history
github: "https://github.com/locusipse/centurion"
description: "Centurion runs agent workflows written in Lua. Each call to a model or tool produces a record of the operation and its outcome. The engine can use those outcomes to replay the decisions made during the run."
summary: "Centurion runs agent workflows and records the results of model and tool calls. During replay the engine supplies the recorded results to the workflow."
steps:
  - number: I
    title: Definition
    text: "A specification describes the intended result. The workflow expresses the dependencies between operations in Lua. For example, two reviewers can examine the same revision independently once its author has finished."
  - number: II
    title: Execution
    text: "Centurion Engine schedules the operations and stores their history in SQLite. A call to a model or tool is an *activity*. A single activity may require several attempts."
    note: "The history distinguishes a failed attempt from the subsequent attempt that supplied the result."
  - number: III
    title: Inspection
    text: "Centurion Explorer associates a step with its attempts, outputs and available recordings. Product Workbench evaluates the run against a set of checks, some of which concern the files and others the history of their production."
  - number: IV
    title: Replay
    text: "During replay, the engine returns recorded activity results to the workflow. The engine checks whether the workflow makes the same decisions when presented with those results. The model receives no further request."
    note: "Measuring variation between model responses requires fresh executions."
artAlt: "Engraving of a Roman centurion striding forward with spear and shield under an eclipsed sun, legionaries and a standard reading LEG LUNAE behind him."
---

In the parallel workflow in [Colours]({{< relref "/writing/colours" >}}), three Codex sessions wrote to separate directories. The history establishes two independent facts about the run. The sessions overlapped, and the parent waited for the last result.
