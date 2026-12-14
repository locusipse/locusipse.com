import { playback } from "./playback.js";
import { reserve } from "./layout.js";
import { animate } from "./motion.js";

function screen(panel, entry) {
  panel.querySelector("code").textContent = entry.command;
  const output = panel.querySelector("ol");
  output.replaceChildren(
    ...entry.lines.map((line) => {
      const row = document.createElement("li");
      row.value = line.number;
      row.textContent = line.text;
      return row;
    }),
  );
  const count = entry.lines.length;
  const summary =
    count === entry.totalLines
      ? "Full output"
      : "Excerpt · " + count + " of " + entry.totalLines + " lines";
  panel.querySelector("footer").textContent =
    summary + " · " + entry.durationMs + " ms · Exit " + entry.exit;
}

export function terminal(
  root,
  entries,
  { startPaused = false, delay = 8000 } = {},
) {
  if (!entries.length)
    throw new RangeError("A terminal replay needs a command");
  root.classList.add("terminal");
  const panel = root.querySelector(".transcript");
  const caption = root.querySelector("figcaption span");
  root.querySelector(".commands").replaceChildren(
    ...entries.map((entry) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = entry.label;
      return button;
    }),
  );
  reserve(
    panel,
    entries.map((entry) => (probe) => screen(probe, entry)),
  );
  reserve(
    caption.parentElement,
    entries.map((entry) => (probe) => {
      probe.querySelector("span").textContent = entry.caption;
    }),
  );
  let running;
  playback(root, {
    buttons: ".commands button",
    delay: (index) => delay + entries[index].durationMs,
    startPaused,
    render(index, paused) {
      const entry = entries[index];
      screen(panel, entry);
      caption.textContent = entry.caption;
      animate(panel.querySelector("ol"));
      // A manual selection or paused embed must be readable without pressing Play.
      running = null;
      if (!paused) {
        const rows = panel.querySelectorAll("li");
        for (const row of rows) row.style.visibility = "hidden";
        running = { entry, rows, next: 0 };
      }
    },
    onFrame(elapsed) {
      if (!running) return;
      const { entry, rows } = running;
      while (
        running.next < rows.length &&
        entry.lines[running.next].ms <= elapsed
      )
        rows[running.next++].style.visibility = "visible";
      if (running.next === rows.length) running = null;
    },
  });
}
