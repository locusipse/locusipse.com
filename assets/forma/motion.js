export function animate(el) {
  el.classList.remove("fade");
  void el.offsetWidth;
  el.classList.add("fade");
}

// The playback clock supplies step-relative time, including zero on selection.
export function pulse(root, selector) {
  const dot = root.querySelector(".pulse");
  return (elapsed) => {
    if (elapsed <= 0 || elapsed > 1350) {
      if (dot.style.opacity !== "0") dot.style.opacity = "0";
      return;
    }
    const path = root.querySelector(selector);
    if (!path) {
      dot.style.opacity = "0";
      return;
    }
    const distance = path.getTotalLength() * Math.min(elapsed / 1200, 1);
    const point = path.getPointAtLength(distance);
    dot.setAttribute("cx", point.x);
    dot.setAttribute("cy", point.y);
    dot.style.opacity = "1";
  };
}
