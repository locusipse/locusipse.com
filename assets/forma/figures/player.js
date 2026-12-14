import { walkthrough } from "../walkthrough.js";
import { terminal } from "../terminal.js";
import { replay } from "../transitions.js";
import { comparison } from "../comparison.js";
import { animate, pulse } from "../motion.js";

const {
  docs,
  steps,
  storyboard: { captions: notes, slides },
} = window.formaFigure;

const requested = new URLSearchParams(location.search).get("figure");
const embedded = slides.some(
  ({ figure }) => figure && (requested === figure || location.hash === "#" + figure),
);
if (embedded && requested) {
  document.getElementById(requested)?.classList.add("embedded");
}
const shapes = document.querySelector("#shapes");
comparison(shapes, docs, {
  startPaused: embedded,
  onSelect(index) {
    shapes
      .querySelectorAll("path")
      .forEach((path, i) => path.classList.toggle("on", i === index));
  },
  onFrame: pulse(shapes, "path.on"),
});

const trace = document.querySelector("#trace");
const initial = { grid: ".........", next: "X", result: "playing" };
const commands = steps.map(([cell, status, grid, next, result], i) => ({
  cell: Number(cell),
  label: cell === "0" ? "Reset" : "→ " + cell,
  action: cell === "0" ? "RESTART" : "PLACE " + cell,
  outcome: status,
  failed: status === "rejected",
  after: { grid, next, result },
  caption: notes[i],
}));

replay(trace, initial, commands, {
  startPaused: embedded,
  onFrame: pulse(trace, ".bridge .shaft"),
  renderState(el, { grid, next, result }, side, { cell, failed }) {
    const board = el.querySelector(".board");
    board.replaceChildren();
    [...grid].forEach((v, k) => {
      const square = document.createElement("span");
      square.textContent = v === "." ? "" : v;
      if (v === "X") square.classList.add("x");
      if (k + 1 === cell) {
        if (failed) square.classList.add("hit");
        else if (side === "after") square.classList.add("new");
      }
      board.append(square);
    });
    board.setAttribute("role", "img");
    board.setAttribute(
      "aria-label",
      "Board rows " + grid.match(/.../g).join(", ").replaceAll(".", " empty "),
    );
    el.lastElementChild.textContent =
      result === "win" ? "X wins" : next + " to move";
    if (side === "after") animate(board);
  },
});

terminal(document.querySelector("#terminal"), window.formaFigure.recordings, {
  startPaused: embedded,
});

walkthrough(
  document.querySelector("#code"),
  window.formaFigure.walkthrough,
  embedded,
);
