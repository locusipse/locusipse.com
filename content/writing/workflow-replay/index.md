---
title: "One check failed. Why did the workflow succeed?"
layout: workflow-replay
date: 2026-12-15
draft: true
tags: [demo, machina]
description: "Two entries in Centurion Explorer say the same thing. Both activities completed. Only one command passed."
---

At 121 milliseconds, the command that was supposed to test the pause
button returned exit code 75. At 311 milliseconds, the parent workflow
finished successfully. What happened in the intervening 190 milliseconds?

## Give each child two tests

We took the six tests from [the Switchyard game loop]({{< relref "/writing/tick-order" >}})
and split them among three child workflows in
[Centurion]({{< relref "/projects/centurion" >}}).
Order checks which command goes first. Pause checks what happens to
movement while the player is paused. Trace follows the player across
several ticks.

The parent can start all three children together. Each child runs a
local command against the compiled C program. For this experiment we
made the test fixture unavailable on the first Pause attempt. Our
test harness returns 75 in that situation, before either test runs.

Choose **Retry succeeds** and advance to **Result**. The striped bar
marks the failed command. Drag the clock to follow the next attempt.

{{< workflow-replay >}}

The three initial checks were all outstanding from 18 to 121 milliseconds.
Each bar begins when Centurion schedules an activity and ends when it
records the result. Those 103 milliseconds tell us how long the intervals
overlapped. Measuring CPU use would require a different instrument.

## Read the result inside the event

At 0:43 in the film, open the Pause history in Explorer. Events 5 and 8
belong to the same Pause child. Each records an `activity.completed`
event because the activity returned a result. Here are the two fields
in that result that matter to the workflow.

| Event | Command | exit_status | passed |
| --- | --- | ---: | --- |
| 5 | check-1 | 75 | false |
| 8 | check-2 | 0 | true |

The child decides whether to try again. Its Lua loop permits two attempts.
This excerpt follows the call to `centurion.check@1`.

```lua
if result.passed then
  return workflow.complete(json.encode({attempts=attempt, evidence=result.stdout.text}))
end
if result.exit_status ~= 75 or attempt == 2 then
  return workflow.fail(json.encode({code="check_failed", retryable=false, attempts=attempt}))
end
```

A failed first command with exit 75 falls through to the next iteration.
The child scheduled `check-2` at 125 milliseconds. Order and Trace
continued with their original commands.

## Wait for the last child

Stop at **297 ms**. Two bars say Pass. The parent still reports zero
children settled. The Trace and Pause commands have returned, but their
child workflows still have to evaluate the results and finish.

Trace finished at 301 milliseconds, Pause at 302 and Order at 308.
The parent collected all three results at 309 milliseconds. Its own
completion followed two milliseconds later.

## What replay proves

Select **Retry fails**, then **Replay**. In this separate run, the
fixture stayed unavailable. The second exit 75 exhausted the two
attempts. The parent collected two successes and one failure and failed
the run.

Centurion still reported a consistent replay. It evaluated the saved
workflow source against the recorded history and reproduced the same
decisions, including the decision to fail. The test commands did not
run again.

For a final comparison we changed the group key from `checks` to
`other` in a copy of the parent source. Replay reported a divergence
on all three histories. Even though the test program was unchanged,
the new source asked for a different group.

The timeline uses three recorded local runs. Explorer displays a
read-only snapshot of the Pause child from the successful retry.
The simulation and test harness ran locally without model calls.

*The narration uses a locally generated version of my voice.*
