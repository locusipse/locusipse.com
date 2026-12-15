import { delivery } from "../modes.js";
import { replay, dispatchOrder } from "./sim.js";
const root = document.querySelector("#lab");
root.hidden = delivery(location.search) !== "article";
const $ = (selector) => root.querySelector(selector);
const all = (selector) => [...root.querySelectorAll(selector)];
const names = { L: "Left", R: "Right", P: "Pause", U: "Resume" };
let batches = ["RP", "R", "U", ""],
  cursor = 1,
  queue = "",
  timer,
  policy = 1,
  shape = 0;
const undo = [],
  redo = [];
const lanes = ["Capture order", "Controls first"].map((title) => {
  const lane = document.createElement("div");
  lane.className = "lane";
  lane.innerHTML = `<div class="line"><b>${title}</b><span class="state"></span></div>
 <div class="order"></div><div class="rail" aria-hidden="true"><span>0</span><span>1</span><span>2</span><span>3</span><span>4</span>
 <svg viewBox="0 0 60 40" fill="currentColor">
 <rect x="9" y="13" width="42" height="14" rx="3"/>
 <rect x="13" y="2" width="22" height="17" rx="3"/>
 <rect x="17" y="6" width="14" height="9" rx="1" fill="var(--tile)"/>
 <rect x="40" y="5" width="6" height="10"/><rect x="38" y="3" width="10" height="4" rx="1"/>
 <rect class="lamp" x="45" y="16" width="5" height="5" rx="2"/>
 <circle cx="19" cy="27" r="8"/><circle cx="41" cy="27" r="8"/>
 <g fill="var(--tile)"><circle cx="19" cy="27" r="3"/><circle cx="41" cy="27" r="3"/></g>
 </svg></div>`;
  $("#lanes").append(lane);
  return lane;
});
function specs() {
  const r = window.tickOrder;
  const rule = policy ? r.rule : r.original;
  const expected = (policy ? r.after : r.baseline).checks[0].split(" ").at(-1);
  $("#rule").textContent = 'accept "' + rule + '" id="order.1"';
  $("#excerpt").textContent = shape
    ? `#### Scenario: move then pause

- **GIVEN** running at x=2 before tick one
- **WHEN** replay RP
- **THEN** ${expected}`
    : `- **order.1**, move then pause
  - given running at x=2 before tick one
  - when replay RP
  - then ${expected}`;
  for (const b of all("[data-policy]"))
    b.setAttribute("aria-pressed", Number(b.dataset.policy) === policy);
  for (const b of all("[data-shape]"))
    b.setAttribute("aria-pressed", Number(b.dataset.shape) === shape);
}
function paint() {
  const log = batches.join("/");
  lanes.forEach((lane, i) => {
    const [, x, mode] = (
      cursor ? replay(log, Boolean(i))[cursor - 1] : "0:2:G"
    ).split(":");
    const commands = dispatchOrder(batches[cursor - 1] ?? "", Boolean(i));
    lane.querySelector(".order").textContent =
      cursor === 0
        ? "Initial state"
        : commands
          ? [...commands].map((c) => names[c]).join(" → ")
          : "Empty tick";
    lane.style.setProperty("--x", x);
    lane.dataset.paused = mode === "P";
    lane.querySelector(".state").textContent =
      "x = " + x + " · " + (mode === "P" ? "Paused" : "Running");
  });
  $("#cursor").max = batches.length;
  $("#cursor").value = cursor;
  $("#tick").textContent = cursor + " / " + batches.length;
  $("#prev").disabled = cursor === 0;
  $("#next").disabled = cursor === batches.length;
  $("#repeat").disabled = !batches.length;
  $("#repeat").textContent = timer ? "■ Stop" : "▶ Replay";
  $("#undo").disabled = !undo.length;
  $("#redo").disabled = !redo.length;
  $("#pop").disabled = !queue;
  $("#queueTitle").textContent = "Queue · tick " + (cursor + 1);
  $("#queue").textContent = queue
    ? [...queue].map((c) => names[c]).join(" → ")
    : "Empty";
  $("#notice").textContent =
    cursor < batches.length
      ? "Running a tick replaces the remaining ticks. Undo restores them."
      : "";
  const history = $(".history");
  if (history.dataset.key !== JSON.stringify(batches)) {
    history.dataset.key = JSON.stringify(batches);
    history.replaceChildren(
      ...batches.map((batch, i) => {
        const b = document.createElement("button");
        b.textContent = i + 1 + " · " + (batch || "Wait");
        b.onclick = () => seek(i + 1);
        return b;
      }),
    );
    $("#log").value = log;
  }
  all(".history button").forEach((b, i) =>
    b.setAttribute("aria-pressed", i + 1 === cursor),
  );
}
function stop() {
  clearInterval(timer);
  timer = undefined;
}
function seek(n) {
  stop();
  cursor = n;
  paint();
}
function remember(stack) {
  stack.push({ batches, cursor, queue });
  if (stack.length > 64) stack.shift();
}
function edit(next, index) {
  stop();
  remember(undo);
  redo.length = 0;
  batches = next;
  cursor = index;
  queue = "";
  paint();
  $("#log").value = batches.join("/");
}
function restore(from, to) {
  if (!from.length) return;
  stop();
  remember(to);
  ({ batches, cursor, queue } = from.pop());
  paint();
}
function add(c) {
  stop();
  if (queue.length >= 32) {
    $("#notice").textContent = "The queue is full.";
    return;
  }
  queue += c;
  paint();
}
function run() {
  const next = [...batches.slice(0, cursor), queue];
  if (next.join("/").length > 32) {
    stop();
    paint();
    $("#notice").textContent =
      "Log full. Rewind, shorten the queue or start a new run.";
    return;
  }
  edit(next, next.length);
}
$("#repeat").onclick = () => {
  if (timer) {
    stop();
    paint();
    return;
  }
  cursor = 0;
  timer = setInterval(() => {
    cursor++;
    if (cursor === batches.length) stop();
    paint();
  }, 950);
  paint();
};
$("#cursor").oninput = (e) => seek(Number(e.target.value));
$("#prev").onclick = () => seek(cursor - 1);
$("#next").onclick = () => seek(cursor + 1);
$("#step").onclick = run;
$("#pop").onclick = () => {
  stop();
  queue = queue.slice(0, -1);
  paint();
};
$("#reset").onclick = () => edit(["RP", "R", "U", ""], 1);
$("#clear").onclick = () => {
  edit([], 0);
  root.focus({ preventScroll: true });
};
$("#undo").onclick = () => restore(undo, redo);
$("#redo").onclick = () => restore(redo, undo);
$("form").onsubmit = (e) => {
  e.preventDefault();
  stop();
  paint();
  const log = $("#log").value.toUpperCase();
  try {
    replay(log, false);
  } catch (error) {
    $("#notice").textContent = error.message;
    return;
  }
  const next = log.split("/");
  edit(next, next.length);
};
for (const b of all("[data-key]")) b.onclick = () => add(b.dataset.key);
for (const b of all("[data-policy]"))
  b.onclick = () => {
    policy = Number(b.dataset.policy);
    specs();
  };
for (const b of all("[data-shape]"))
  b.onclick = () => {
    shape = Number(b.dataset.shape);
    specs();
  };
root.addEventListener("keydown", (e) => {
  if (e.target.matches("input") || e.ctrlKey || e.altKey || e.metaKey) return;
  const key = { ArrowLeft: "L", ArrowRight: "R" }[e.key] || e.key.toUpperCase();
  if (Object.hasOwn(names, key)) {
    e.preventDefault();
    if (!e.repeat) {
      root.focus({ preventScroll: true });
      add(key);
    }
  } else if (e.key === "Enter" && e.target === root) {
    e.preventDefault();
    if (!e.repeat) run();
  }
});
paint();
specs();
