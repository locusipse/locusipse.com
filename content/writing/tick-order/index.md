---
title: "Does the player move?"
layout: tick-order
date: 2026-12-15
tags: [demo, machina]
description: "Right and Pause arrive in the same tick. We change one rule in Forma, implement it in C and use Planar and Centurion to follow the result through review."
---

The player stands on square two. Between two updates of the simulation,
the controller sends Right, then Pause. When the pause menu appears,
which square is under the player's feet?

Our first loop said three. It applied each command as it arrived. By
the time it reached Pause, the player had already moved. All six tests
passed.

## Try the other order

Suppose opening the menu should suppress movement for that whole tick.
The input log still reads `RP`. We can change what the simulation does
with that log and watch the two runs diverge.

The playground below the replay shows both trains after the first
tick. The red train has moved to three. The green train has stayed
on two. Press **Replay** to see whether either train moves on resume.

{{< tick-order >}}

Select **New run**, queue Pause and Right, then select **Run tick**.
Both trains stay on two. A test suite that only tried this order
would miss the difference. Rewind to zero and reverse the commands.
**Undo** restores the previous run.

## Steer the specification

In [Forma]({{< relref "/projects/forma" >}}), we described a feature
called dispatch. The first version of its KDL map said to apply commands
in capture order. We kept the identifier `order.1` and changed the rule.

```kdl
feature "dispatch" {
    in "simulation"
    intent "Reduce a batch of typed commands to a single snapshot."
    accept "Resolve controls before movement within each tick." id="order.1"
    accept "The last control wins. Discard movement while paused." id="order.2"
    accept "Replay reproduces every snapshot including empty ticks." id="replay.1"
}
```

The second rule settles a less obvious case. Try `P/RU`. The slash
separates ticks. We start the second tick paused. In capture order we
discard Right before Resume arrives. With controls first, Resume allows
Right to move the player to three. That consequence is worth reviewing
before adopting the policy.

## Choose the handoff

We supplied concrete cases and projected the same map twice. The shape
changes how the work is packaged. In Spec Kit, the dispatch unit gets
its own spec, plan and task list. Its scope limits the edit to
`src/simulation/`. Here is the generated case in `dispatch/spec.md`.

```markdown
- **order.1**, move then pause
  - given running at x=2 before tick one
  - when replay RP
  - then 1:2:P
```

OpenSpec groups the work into one change with a proposal, design, tasks
and requirements. In `initial/specs/dispatch/spec.md` the same case reads

```markdown
#### Scenario: move then pause

- **GIVEN** running at x=2 before tick one
- **WHEN** replay RP
- **THEN** 1:2:P
```

The three fields are tick, position and mode. The earlier expectation
was `1:3:P`. We authored both sets of expectations. Forma generated
the structure and placed the cases in it. Prose sections such as the
summary still need a writer.

## Keep commands separate from state

Each argument to our C17 program represents one fixed simulation tick.
The loop decodes its letters into a batch of commands. The batch holds
values that we can record and replay. A single function owns all updates
to the state.

```c
typedef enum { RIGHT, LEFT, PAUSE, RESUME } Command;
typedef struct { unsigned tick; int x; bool paused; } GameState;
```

The first implementation handled all four commands in one pass. The
revision splits that pass in two. We can leave the input array untouched.

```c
void step(GameState *state, const Command *batch, size_t count) {
    for (size_t i = 0; i < count; ++i) {
        if (batch[i] == PAUSE) state->paused = true;
        if (batch[i] == RESUME) state->paused = false;
    }
    for (size_t i = 0; i < count; ++i) {
        if (state->paused) continue;
        if (batch[i] == RIGHT && state->x < 4) ++state->x;
        if (batch[i] == LEFT && state->x > 0) --state->x;
    }
    ++state->tick;
}
```

Movement still has an order. Starting on two, `LLLR` hits the left
edge at zero. The third Left has no effect. Right takes us to one.
Adding up the four directions first and clamping the result would
leave us on zero.

## Review the whole trace

We claimed one [Planar]({{< relref "/projects/planar" >}}) item and
used [Centurion]({{< relref "/projects/centurion" >}}) to compile the
program and replay each of six logs twice from a fresh state. With the
new expectations and the old loop, two checks failed. One caught the
first move. The other followed its effect through four ticks.

| Input | Capture order | Controls first |
| --- | --- | --- |
| Right, Pause | 1:3:P | 1:2:P |
| Right | 2:3:P | 2:2:P |
| Resume | 3:3:G | 3:2:G |
| Empty | 4:3:G | 4:2:G |

The empty tick advances the clock. The move discarded on tick two
never comes back. All six checks passed after the change. The reviewer
linked the successful run to the item containing commit `296c76f`.

A local script performed both roles, applied the edit and supplied the
same cases to Forma and the test runner. The interactive experiment
uses a JavaScript model checked against the recorded C traces. The
exercise begins with input already assigned to ticks. A live game
would also need to decide which tick receives each device event.

*The narration uses a locally generated version of my voice.*
