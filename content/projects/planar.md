---
title: "Planar"
weight: 2
number: II
task: Work tracking
description: "Planar maintains a ledger of work across development sessions. A task records its owner, the next action and the commits associated with it. A change may already have been committed while its review remains open."
summary: "Planar associates a task with its owner, related commits and next action. The ledger records what remains to be done when work passes from one session to another."
firstLink: Example handoff
github: "https://github.com/locusipse/planar"
plateNumber: III
plate: "surveyors"
plateTitle: "The surveyors"
plateAlt: "Two surveyors set a line above a Roman road crossing a valley."
chapter: "The work *ledger*"
steps:
  - number: I
    title: Ownership
    text: "An item identifies the work in progress and the person or agent responsible for it. A subsequent session can recover this context from the ledger."
  - number: II
    title: Commits
    text: "A Git hook captures commits. Claiming a commit against a work item associates the change in the repository with the task it addresses."
    note: "A single task can span several commits."
  - number: III
    title: Handoff
    text: "The outgoing session records the outstanding action. A reviewer can then inspect the relevant change and the decision that remains open, even when the conversation that led to the change is unavailable."
  - number: IV
    title: Access
    text: "The standalone and Python command-line programs use the same SQLite database. The Planar plugin provides skills for Claude Code and Codex that operate through the command line."
---

After installation, choose a private directory outside the tracked repository. From its parent directory, run the following command to inspect the state of the ledger without connecting to a remote service.

```sh
planar --directory ./work-ledger orient --offline
```

A new ledger may be empty. The handoff above illustrates a populated task and does not appear in a new ledger.
