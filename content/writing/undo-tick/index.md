---
title: "What should Undo restore?"
layout: undo-tick
draft: true
date: 2026-12-15
tags: [demo, machina]
description: "A train returns to the right square, running as expected. Five tests still fail. Follow one Undo command from a Forma rule to the C loop you can play here."
---

“Can we add an Undo button?”

My first instinct was to save a copy of the game state before each
update. When the player presses Undo, put that copy back. In a game
as small as Switchyard, the whole thing fits in a handful of integers.

Then I looked at the clock.

## Try it on the track

Press **Right**, **Pause**, then **Undo**. Each press takes one tick.
The train should still be on square three because the last thing you
did was pause. Look at the tick number. Now press **Undo** again.

{{< undo-tick >}}

On the fourth tick the train stays put. Undo used the only checkpoint.
For a more surprising case, reset and try **Right**, **Wait**, **Undo**.
Waiting took a tick too. The saved square is three, even though the last
time the train moved it came from square two.

## Decide what time means

In [the previous loop]({{< relref "/writing/tick-order" >}}) we had to
decide which commands won when two arrived together. This time I gave
Undo a tick of its own. A batch containing both Right and Undo is invalid.

The tick number tells us where we are in the input log. Reversing a move
is another entry in that log. I put two acceptance rules in Forma's KDL
intent map.

```kdl
    accept "Undo restores position and pause state while the tick advances once." id="undo.1"
    accept "Keep only the last ordinary tick, including a wait. Undo consumes it. Without a checkpoint only time advances." id="undo.2"
```

## Read the generated test

I supplied twelve examples, six from the earlier loop and six for Undo.
Forma projected the same cases into two Markdown formats. Here is the
pause example in the Spec Kit output.

```markdown
- **undo.1**, undo a pause
  - given running at x=2 before tick one
  - when replay R / P / Z
  - then 1:3:G 2:3:P 3:3:G
```

Switch the output shape to OpenSpec with
`forma project --shape openspec` and the example gets its own scenario.

*Note, 2026-12-29: Forma has since removed the `--shape` option, so this command no longer runs in the current release.*

```markdown
#### Scenario: undo a pause

- **GIVEN** running at x=2 before tick one
- **WHEN** replay R / P / Z
- **THEN** 1:3:G 2:3:P 3:3:G
```

Each snapshot gives the tick, square and mode. **G** means running and
**P** means paused. The final **Z** is Undo. The first digit of the last
snapshot is the one I missed.

## Find the repeated tick

The author claimed one Planar item. Centurion ran the C verifier against
the first implementation. Seven cases passed. Here is test eight.

```text
           Right   Pause   Undo
Observed   1:3:G   2:3:P   2:3:G
Expected   1:3:G   2:3:P   3:3:G
```

Pause saved the state at the end of tick one. Undo restored that clock
and added one. We now had two different states labelled tick two.

The fix was to leave time out of the checkpoint. Here is the Undo branch
of the simulation.

```c
    if (count == 1 && batch[0] == UNDO) {
        if (state->saved) {
            state->x = state->previous_x;
            state->paused = state->previous_paused;
            state->saved = false;
        }
        ++state->tick;
        return;
    }
```

The increment sits outside the inner condition. That single detail
explains what happened on your second Undo.

## Hand the case to review

The author linked the correction to the Planar item and released it
with a short note.

> Replay R / P / Z. Confirm tick 3, square 3, running.

The reviewer claimed the same item, ran the twelve checks again in
Centurion and recorded the successful run in Planar. All twelve passed.
The game above runs the corrected C simulation compiled to WebAssembly.
It uses a browser input adapter and agrees with the native loop on every
recorded trace.

I scripted the edit and both roles for this exercise. The two spec
excerpts come from the generated files. The examples and expected results
were supplied up front, and the verifier reads those same examples.
The walkthrough summarizes the recorded runs. You can change the inputs
on the track without starting a new workflow.

*The narration uses a locally generated version of my voice.*
