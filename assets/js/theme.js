// Theme toggle. With no saved choice the page follows the system setting (see main.css).
(function () {
  var root = document.documentElement;
  var button = document.querySelector('[data-theme-toggle]');
  if (!button) return;
  var media = window.matchMedia('(prefers-color-scheme: light)');

  function current() {
    return root.dataset.theme || (media.matches ? 'light' : 'dark');
  }

  function render() {
    var next = current() === 'light' ? 'dark' : 'light';
    button.textContent = next.toUpperCase();
    button.setAttribute('aria-label', 'Switch to ' + next + ' theme');
  }

  button.addEventListener('click', function () {
    var next = current() === 'light' ? 'dark' : 'light';
    root.dataset.theme = next;
    try { localStorage.setItem('li-theme', next); } catch (e) {}
    render();
  });

  if (media.addEventListener) media.addEventListener('change', render);
  button.hidden = false;
  render();
})();
