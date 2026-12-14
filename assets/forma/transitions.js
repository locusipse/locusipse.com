import { playback } from "./playback.js";
import { reserve } from "./layout.js";

// Pair snapshots in recording order before the reader can seek or wrap.
export function transitions(initial, steps) {
  if (!steps.length) throw new RangeError("A replay needs at least one step");
  return steps.map((step, index) => {
    if (step.after === undefined)
      throw new TypeError("Missing result at step " + (index + 1));
    return { ...step, before: index ? steps[index - 1].after : initial };
  });
}

export function replay(
  root,
  initial,
  steps,
  { renderState, delay = 3600, startPaused = false, onFrame },
) {
  const frames = transitions(initial, steps);
  root.classList.add("replay");
  const caption = root.querySelector("figcaption span");
  const bridge = root.querySelector(".bridge");
  const [before, after] = root.querySelectorAll(".state");
  root.querySelector(".timeline").replaceChildren(
    ...frames.map((step, i) => {
      const button = document.createElement("button");
      button.type = "button";
      const number = document.createElement("span");
      number.textContent = String(i + 1).padStart(2, "0");
      button.append(number, step.label ?? step.action);
      button.setAttribute("aria-label", "Step " + (i + 1) + " " + step.action);
      return button;
    }),
  );
  reserve(
    caption.parentElement,
    frames.map((step) => (probe) => {
      probe.querySelector("span").textContent = step.caption;
    }),
  );
  playback(root, {
    buttons: ".timeline button",
    delay,
    startPaused,
    onFrame,
    render(index) {
      const step = frames[index];
      caption.textContent = step.caption;
      bridge.classList.toggle("bad", Boolean(step.failed));
      bridge.querySelector("code").textContent = step.action;
      bridge.querySelector("small").textContent = step.outcome;
      renderState(before, step.before, "before", step);
      renderState(after, step.after, "after", step);
    },
  });
}
