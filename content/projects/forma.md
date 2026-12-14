---
title: "Forma"
number: III
weight: 3
task: Specification
description: "Forma is a plugin for Claude Code and Codex. Authors use it to write specifications in Markdown, review the acceptance checks associated with each requirement and retain successive versions in the project."
summary: "Forma preserves successive versions of a Markdown specification. A reviewer can trace a requirement and its acceptance checks through the revisions."
firstLink: Example of a revision
caseStudy: "/writing/forma/"
caseLabel: "Watch the Forma example"
plateNumber: V
plate: architect
plateTitle: "The architect"
plateAlt: "An architect and an assistant study a plan at a drafting table overlooking a Roman town."
chapter: "The structure of a *specification*"
steps:
  - number: I
    title: Format
    text: "Forma calls the organisation of a specification its *shape*. The shape determines which documents the author produces and how they express the acceptance checks."
    note: "A single specification can be represented in more than one shape."
  - number: II
    title: Requirements
    text: "A requirement states an observable property of the result. The shopping-list exporter must preserve duplicates, terminate each entry with a line feed and produce zero bytes for an empty list."
    note: "With LF line endings, one blank line occupies a byte. An empty file occupies none."
  - number: III
    title: Review
    text: "The reviewer considers an implementation that violates the requirement and examines whether the check would reject it. A check may accept the intended output and still admit the error under consideration."
  - number: IV
    title: Revision
    text: "Each revision retains the earlier files. Requirement identifiers connect a check to the same requirement as its inputs change or the author reorganises the specification."
shapes:
  - [Lightweight, "A single document contains the change and its checks."]
  - [Baseline, "Separate documents describe requirements, design, affected files, tests and task order."]
  - [Checks-first, "Executable examples precede the written specification."]
  - [Interview, "The engineer resolves open decisions in a sequence of questions."]
  - [Spec Kit, "The project’s stated principles inform the plan and its tasks."]
  - [Regenerative, "The specification describes a unit of implementation in sufficient detail for reconstruction."]
---

The command `groceries export` must write a shopping list in insertion order. An alternative implementation sorts the entries by their UTF-8 bytes. The first version of the acceptance check `TEST-2` admits both implementations.
