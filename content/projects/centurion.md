---
title: "Centurion"
weight: 1
kicker: "01 · Harness"
description: "A harness for building, running and measuring agent loops, on top of a durable workflow engine."
summary: "A harness for agents, built on an embedded workflow engine. Workflows are written in Lua, every step lands in an event history, and a model call can be replayed like any other step."
chips: ["durable workflows", "Lua", "replay"]
github: "https://github.com/locusipse/centurion"
license: "MIT"
builtWith: "C++, Lua, SQLite"
flowStep: 3
art: "centurion"
artAlt: "Engraving of a Roman centurion striding forward with spear and shield under an eclipsed sun, legionaries and a standard reading LEG LUNAE behind him."
features:
  - title: "Loops as workflows"
    text: "An agent loop is a workflow written in Lua. Each model call and tool call is a step the engine schedules and records."
  - title: "Everything in the history"
    text: "Every step lands in an event history, so a run can be inspected afterwards and replayed, model calls included."
  - title: "Evals that outlive models"
    text: "Modular evals rerun unchanged when the model changes, so you can measure what a new model or a new loop design did."
  - title: "Swappable model backends"
    text: "One thin message format with an adapter per provider, so the model behind a loop can change without the loop changing."
footnote: "Underneath sits [centurion-engine](https://github.com/locusipse/centurion-engine), the workflow engine on its own: small enough to embed in other applications."
try: "[INSTALL AND FIRST-RUN COMMANDS]"
---

Most agent loops are prompts and glue code that nobody can run the same way twice. Centurion treats a loop as a workflow: explicit steps, a recorded history, and results you can measure.

When the model changes, or you want to try a different loop design, you run it again and compare the two. The building blocks are there for a person or an agent to assemble.
