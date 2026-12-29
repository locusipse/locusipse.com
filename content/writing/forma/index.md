---
title: "Three specifications for one game in Forma"
layout: forma
date: 2026-12-13
tags: [demo, machina]
description: "What happens when O picks a square that X already holds? We followed one rule through three specification formats, a C implementation and the test that checks whose turn comes next."
---

X has taken the centre square. O chooses the same square. The game must
reject the move, explain why and let O try again. A test that inspects
only the board would miss a mistake here. The board could look exactly
right while the game handed the turn back to X.

We used this rule to examine what happens when a team changes the way
it writes specifications. A developer implementing one operation needs
to know which interfaces it may call. A reviewer considering the whole
game needs to see how the operations fit together. Both need to know
whose turn it is after that rejected move.

## One rule in three documents

Authors use the [Forma]({{< relref "/projects/forma" >}}) plugin in Claude Code and Codex to
write and review Markdown specifications. Its command-line program
can generate those documents from an *intent map*, a description of the
system’s behaviour and the boundaries between its parts. The map uses
KDL, a text format in which a named entry can contain other entries.
A separate target describes the implementation. We chose a terminal
game written in C.

In the Forma viewer, the graph shows how the interface depends on the
rules and the rules depend on the board. Switch to the features view
and select `place-mark`. The second rule, `place-mark.2`, says that a
player who picks an occupied square keeps the turn.

Forma calls the organisation of the documents a *shape*. We kept the
map, target and examples fixed and changed the shape. All three versions
kept the identifier `place-mark.2`.

**Spec Kit** gave each of six units its own specification, plan and task
list. The developer working on `place-mark` could read the rule alongside
the operations available to that unit. The plan explained why the game
must check the square before writing a mark or passing the turn.

**OpenSpec** put a proposal, design and task list together for the whole
change. The rule appeared in the requirements for `place-mark`. One
scenario began with X in square five and O to move. It specified both
the unchanged grid and O’s right to try again.

**Game Card** was a shape we made for this demonstration. We wanted
the developer to see the checks first. The card opened with a checklist
that distinguished three cases. A player might choose a square occupied
by their own mark, choose one occupied by the other player, or follow
a rejected move with a valid one. That last case tests whether the game
really does let the same player continue.

{{< forma-figure "shapes" "Compare the occupied-square rule in three specification shapes" "All three documents require the board to stay unchanged and O to keep the turn." >}}

## How to change the shape

*Note, 2026-12-29: this post describes Forma as it was on 2026-12-13. Forma has since removed the intent map, the `--shape` option, the `/forma:shape` skill and `forma trace`, so the commands described here no longer run in the current release.*

The command-line program includes Spec Kit and OpenSpec. The
`--shape` option also accepts a folder containing a custom shape.
These commands write to separate folders, so the three results can be
reviewed together.

```sh
forma project game --for terminal-c --shape spec-kit

forma project game --for terminal-c \
  --shape openspec --change first-game

forma project game --for terminal-c --shape ./game-card
```

An author can give the `/forma:shape` skill a sample document or
describe the format. For Game Card, the manifest named a single file
per unit. A Markdown template placed the checks above the implementation
note. A short writing guide asked the spec writer to identify the state
the unit uses and the interfaces it may call.

The program inserts the rule identifiers and cases from the structured
inputs. A writer supplies the prose. We found all 18 identifiers and
70 case names in each output. That comparison establishes what survived
the change of format. It leaves open which set of instructions a developer
would find easiest to implement.

## Steering the game loop

We then changed the design. In the first implementation, the keyboard
handler called the rules directly. We wanted a move and a restart to
follow the same path through the game loop. Each would be a command
applied to a single game state. The loop would receive the result and
a snapshot to display.

The `/forma:steer` skill helps the author decide where each part of a
request belongs. The map acquired a feature called `dispatch` and a
rule that a rejected command must preserve the game state. The C target
specified how to represent a command. The implementation plan explained
how to reuse the existing game state.

The viewer showed the effect before we regenerated the specifications.
Four units were still current. The new dispatcher needed a specification,
and two existing units, `play` and `keyboard-pick`, needed revisions.

We implemented the change in a copy of the C game using the revised
Spec Kit documents. The final board sequence in the film replays a
trace from that implementation. O tries square five, receives a
rejection and plays square one. Only then does the turn pass to X.

{{< forma-figure "trace" "Step through the commands and compare the board before and after each move" "X wins down the middle column. Restart clears the board and gives X the first turn." >}}

All 146 earlier tests and four new checks passed in that build. The
additional checks covered a single move, an unchanged state after
rejection, the reason for rejection and a restart after a win.

## How far the trace goes

The tests tell us how the game behaved. Can we also start with a rule
and find the test that checks it? We asked Forma to trace `place-mark.2`.
It found the rule in all three specifications. Its report listed no
matching tests.

{{< forma-figure "terminal" "Replay Forma validation and trace output" "Validation passed for all four files. The trace found the rule in Game Card, OpenSpec and Spec Kit." >}}

## From the specification to the C test

We picked up the trail by hand. Task four in the Spec Kit task list
asks the developer to check whether the square is occupied. In
`src/rules/place_mark.c`, line 54 returns `REASON_OCCUPIED` before
the game can write a mark or change the turn on line 67.

The test has a different name, `pm2_other_mark`. A comment above it
gives the rule identifier. The test puts X in square five, gives O the
turn and tries five again. The two checks on lines 121 and 122 explain
why we needed to look beyond the board. One compares the grids. The
other checks that the player to move is still O.

{{< forma-figure "code" "Follow place-mark.2 through the specification, plan, tasks, C source and test" "An early return rejects the occupied square before the turn changes. The test checks both the grid and the player to move." >}}

*Narration was generated locally using the author’s cloned voice.*
