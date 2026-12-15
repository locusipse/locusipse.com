// Browser model of the C loop for experimenting with short input logs.
export function replay(log, controlsFirst) {
  if (!/^[RLPU/]{0,32}$/.test(log))
    throw Error("Use R, L, P, U and / only. Limit the log to 32 characters.");
  let x = 2,
    paused = false;
  return log.split("/").map((batch, index) => {
    const commands = dispatchOrder(batch, controlsFirst);
    for (const c of commands) {
      if (c === "P") paused = true;
      if (c === "U") paused = false;
      if (!paused && c === "R") x = Math.min(4, x + 1);
      if (!paused && c === "L") x = Math.max(0, x - 1);
    }
    return [index + 1, x, paused ? "P" : "G"].join(":");
  });
}

export function dispatchOrder(batch, controlsFirst) {
  return controlsFirst
    ? batch.replace(/[RL]/g, "") + batch.replace(/[PU]/g, "")
    : batch;
}
