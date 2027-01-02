// Header spacing and the mobile menu. Nothing else on the site needs JavaScript.
(function () {
  var header = document.getElementById('header');
  var menu = document.querySelector('.header-menu');
  var first = document.querySelector('#sections > .page-section');
  var buttons = document.querySelectorAll('.header-burger-btn');
  if (!header || !menu) return;

  // The header is fixed, so the first section starts below it.
  function space() {
    var h = header.offsetHeight + 'px';
    menu.style.paddingTop = h;
    if (first) first.style.paddingTop = h;
  }
  space();
  addEventListener('resize', space);
  if (document.fonts) document.fonts.ready.then(space);

  function toggle(open) {
    document.body.classList.toggle('header--menu-open', open);
    header.classList.toggle('white-bold', !open);
    buttons.forEach(function (b) {
      b.classList.toggle('burger--active', open);
      b.setAttribute('aria-expanded', open);
      b.querySelector('.js-header-burger-open-title').hidden = open;
      b.querySelector('.js-header-burger-close-title').hidden = !open;
    });
  }
  toggle(false);
  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      toggle(!document.body.classList.contains('header--menu-open'));
    });
  });
  addEventListener('keydown', function (e) {
    if (e.key === 'Escape') toggle(false);
  });
  matchMedia('(min-width: 800px)').addEventListener('change', function () { toggle(false); });
})();
