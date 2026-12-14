import { delivery } from "./modes.js";
const recording = new WeakMap();

// Begin a fresh take of the selected step. The caller supplies increasing times.
export function beginTake(root) {
  const begin = recording.get(root);
  if (!begin) throw new Error("Missing figure controller");
  return begin();
}

export function playback(
  root,
  { buttons, delay, render, startPaused = false, onFrame },
) {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const play = root.querySelector(".play");
  const options = [...root.querySelectorAll(buttons)];
  const [previous, next] = root.querySelectorAll("figcaption button");
  const mode = delivery(globalThis.location?.search);
  const article = mode === "article";
  let paused = !article || reduce.matches || startPaused,
    index = 0,
    visible = false,
    elapsed = 0,
    last = null,
    frame = 0;
  function select(n) {
    index = (n + options.length) % options.length;
    elapsed = 0;
    options.forEach((b, i) => b.setAttribute("aria-pressed", i === index));
    render(index, paused);
    onFrame?.(0);
  }
  function tick(t) {
    if (last !== null) elapsed += Math.min(120, t - last);
    last = t;
    if (elapsed >= (typeof delay === "function" ? delay(index) : delay))
      select(index + 1);
    else onFrame?.(elapsed);
    frame = requestAnimationFrame(tick);
  }
  function update() {
    cancelAnimationFrame(frame);
    last = null;
    play.textContent = paused ? "▶ Play" : "Ⅱ Pause";
    if (visible && !paused && !document.hidden)
      frame = requestAnimationFrame(tick);
  }
  recording.set(root, () => {
    paused = true;
    update();
    render(index, false);
    return (time) => onFrame?.(time);
  });
  function manual(n) {
    paused = true;
    select(n);
    update();
  }
  options.forEach((b, i) => (b.onclick = () => manual(i)));
  if (!article) {
    if (mode === "film") root.inert = true;
    for (const control of [play, previous, next]) {
      control.disabled = true;
      control.style.visibility = "hidden";
    }
    select(0);
    return;
  }
  previous.onclick = () => manual(index - 1);
  next.onclick = () => manual(index + 1);
  play.onclick = () => {
    paused = !paused;
    update();
  };
  document.addEventListener("visibilitychange", update);
  reduce.addEventListener("change", () => {
    paused = true;
    update();
  });
  new IntersectionObserver(
    ([e]) => {
      visible = e.isIntersecting;
      update();
    },
    { threshold: 0.25 },
  ).observe(root);
  select(0);
  update();
}
