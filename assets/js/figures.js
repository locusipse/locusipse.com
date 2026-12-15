// The figures share the site's origin and keep their own typography.
document.querySelectorAll('.forma-figure, .planar-figure, .colours-figure, .export-figure').forEach(function (frame) {
  function fit() {
    var body = frame.contentDocument.body;
    if (!frame.hidden || !body || !body.querySelector('figure')) return;
    frame.hidden = false;
    new ResizeObserver(function () {
      frame.height = Math.ceil(body.getBoundingClientRect().height);
    }).observe(body);
  }
  frame.addEventListener('load', fit, { once: true });
  if (frame.contentDocument.readyState === 'complete') {
    fit();
  }
});
