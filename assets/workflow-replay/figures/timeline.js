export const lanes = ["order", "pause", "trace"];

export function timeline(run) {
  const first = lanes.map((key) => run.lanes[key].attempts[0]);
  const from = Math.max(...first.map((a) => a.start));
  const until = Math.min(...first.map((a) => a.end));
  const attempts = run.lanes.pause.attempts;
  const failed = run.status === "failed";
  const last = lanes.reduce((a, b) =>
    run.lanes[a].end > run.lanes[b].end ? a : b,
  );
  return [
    [
      "Fork",
      run.fork,
      "One parent, three child runs",
      "The parent requests three pairs of Switchyard checks with a concurrency limit of three.",
    ],
    [
      "Overlap",
      Math.floor((from + until) / 2),
      "Three checks in flight",
      `All three first attempts were outstanding together for ${until - from} ms, from ${from} to ${until} ms. The bars span scheduling to recorded result.`,
    ],
    [
      "Result",
      attempts[0].end,
      attempts.length === 1
        ? "The pause checks pass"
        : "The pause fixture is unavailable",
      attempts.length === 1
        ? "The command returns zero. The child can finish after one attempt."
        : "We deliberately return exit 75 before T3 and T4. The activity delivered a result, but the check did not pass.",
    ],
    [
      "Retry",
      attempts.at(-1).end,
      attempts.length === 1
        ? "No retry needed"
        : failed
          ? "The retry limit is reached"
          : "Only the pause check retries",
      attempts.length === 1
        ? "All three children use one command each. No second attempt is scheduled."
        : `The child schedules check-2 at ${attempts[1].start} ms. ${failed ? "Another exit 75 ends this child in failure." : "It returns zero. Order and Trace keep their original attempts."}`,
    ],
    [
      "Join",
      run.join,
      "Wait for the last child",
      `${last[0].toUpperCase() + last.slice(1)} settles last at ${run.lanes[last].end} ms. The parent collects ${failed ? "two successes and a failure" : "three successes"} at ${run.join} ms.`,
    ],
    [
      "Replay",
      run.end,
      failed
        ? "A failed run can replay consistently"
        : "Replay the recorded decisions",
      `The parent ${run.status} after ${run.end} ms. Centurion replay reports “${run.replay}” for the parent and all three children. No checks run again.`,
    ],
    [
      "Change",
      run.end,
      "Change one command key",
      `We changed the group key from “checks” to “other” in a copy of the parent. Replay against the same history reports “${run.changed}”.`,
    ],
  ];
}

export function phase(child, t) {
  if (t >= child.end)
    return child.status === "completed" ? "Complete" : "Failed";
  const current = child.attempts.findLast((a) => a.start <= t);
  if (!current) return "Pending";
  if (t < current.end)
    return current === child.attempts[0] ? "Checking" : "Retrying";
  if (current !== child.attempts.at(-1)) return "Retry due";
  return "Finishing";
}
