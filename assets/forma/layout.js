export function reserve(el, items) {
  let width = 0;
  new ResizeObserver(() => {
    if (width === el.clientWidth) return;
    width = el.clientWidth;
    const probe = el.cloneNode(true);
    probe.style.cssText =
      "position:absolute;visibility:hidden;pointer-events:none;width:" +
      width +
      "px";
    probe.style.minHeight = "";
    el.after(probe);
    const heights = items.map((fill) => {
      fill(probe);
      return probe.offsetHeight;
    });
    probe.remove();
    el.style.minHeight = Math.max(...heights) + "px";
  }).observe(el);
}
