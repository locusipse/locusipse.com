// Theme toggle. With no saved choice the page follows the system setting (see main.css).
(function () {
  var menu = document.querySelector('header details');
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && menu.open) {
      menu.open = false;
      menu.querySelector('summary').focus();
    }
  });
  function closeOutside(event) {
    if (!menu.contains(event.target)) menu.open = false;
  }
  document.addEventListener('click', closeOutside);
  document.addEventListener('focusin', closeOutside);

  var root = document.documentElement;
  var button = document.querySelector('[data-theme-toggle]');
  if (!button) return;
  var media = window.matchMedia('(prefers-color-scheme: light)');

  function current() {
    return root.dataset.theme || (media.matches ? 'light' : 'dark');
  }

  function render() {
    var next = current() === 'light' ? 'dark' : 'light';
    button.textContent = '◐';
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
