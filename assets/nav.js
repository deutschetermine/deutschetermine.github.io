(function () {
  var root = document.getElementById('dt-floating-dock-root');
  if (!root || root.dataset.dtNav) return;
  root.dataset.dtNav = '1';
  var bar = root.querySelector('.dt-dock-bar'), group = root.querySelector('.dt-dock-nav-group'),
      right = root.querySelector('.dt-dock-right-group'), more = root.querySelector('#dt-dock-more-popover'),
      login = root.querySelector('.dt-dock-login-btn');
  if (!bar || !group) return;

  var names = { '/': 'Beranda', '/fitur': 'Belajar', '/pricing': 'Kosakata' };
  group.querySelectorAll('[data-dock-route]').forEach(function (el) {
    var label = el.querySelector('span');
    if (label && names[el.dataset.dockRoute]) label.textContent = names[el.dataset.dockRoute];
  });
  if (login) login.querySelector('span').textContent = 'Masuk';

  var fab = document.createElement('a');
  fab.href = '/schreibstudio/';
  fab.className = 'dt-dock-item dt-fab';
  fab.innerHTML = '<i aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20l4.5-1L20 7.500a2.100 2.100 0 0 0-3-3L5.500 16 4 20z"/><path d="M14.500 7l3 3"/></svg></i><span>Menulis</span>';
  group.insertBefore(fab, group.lastElementChild);
  if (location.pathname.indexOf('/schreibstudio') === 0) fab.classList.add('is-active');

  var ind = document.createElement('b');
  ind.className = 'dt-ind';
  ind.setAttribute('aria-hidden', 'true');
  bar.appendChild(ind);
  function move(el) {
    if (!el || el === fab || !el.offsetWidth) { ind.style.opacity = 0; return; }
    ind.style.width = el.offsetWidth + 'px';
    ind.style.transform = 'translateX(' + (el.getBoundingClientRect().left - bar.getBoundingClientRect().left - bar.clientLeft) + 'px)';
    ind.style.opacity = 1;
  }
  function current() {
    return bar.querySelector('[aria-expanded="true"]') || bar.querySelector('.dt-dock-item.is-active');
  }
  function sync() { move(current()); }

  bar.addEventListener('click', function (e) {
    var el = e.target.closest('.dt-dock-item,.dt-dock-hamburger-btn');
    if (!el) return;
    el.classList.remove('dt-tap'); void el.offsetWidth; el.classList.add('dt-tap');
    if (el.tagName === 'A') move(el);
    if (navigator.vibrate) navigator.vibrate(8);
  });
  new MutationObserver(sync).observe(bar, { subtree: true, attributes: true, attributeFilter: ['aria-expanded'] });

  var small = matchMedia('(max-width:900px)');
  function place() {
    if (login && more && right) (small.matches ? more : right).appendChild(login);
    setTimeout(sync, 60);
  }
  small.addEventListener('change', place);
  addEventListener('resize', sync);
  place();
  setTimeout(sync, 600);
})();
