// Mobile menu
(function () {
  var btn = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (!btn || !nav) return;
  btn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { nav.classList.remove('open'); btn.setAttribute('aria-expanded', false); }
  });
})();

// Gallery carousel: works with however many <figure class="slide"> are in the page
(function () {
  var slides = document.querySelectorAll('.slide');
  var counter = document.querySelector('.counter');
  if (!slides.length) return;
  var i = 0;
  function show(n) {
    slides[i].classList.remove('active');
    i = (n + slides.length) % slides.length;
    slides[i].classList.add('active');
    if (counter) counter.textContent = (i + 1) + ' / ' + slides.length;
  }
  document.querySelector('.carousel-btn.prev').addEventListener('click', function () { show(i - 1); });
  document.querySelector('.carousel-btn.next').addEventListener('click', function () { show(i + 1); });
  document.addEventListener('keydown', function (e) {
    var g = document.getElementById('gallery').getBoundingClientRect();
    if (g.top > window.innerHeight || g.bottom < 0) return;
    if (e.key === 'ArrowLeft') show(i - 1);
    if (e.key === 'ArrowRight') show(i + 1);
  });
  show(0);
})();

// Keep the copyright year current
(function () {
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
