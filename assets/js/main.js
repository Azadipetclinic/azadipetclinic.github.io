/* کلینیک دامپزشکی آزادی — رفتارهای کوچک صفحه.
   سایت بدون این فایل هم کامل دیده می‌شود. */
(function () {
  'use strict';

  var doc = document.documentElement;
  var header = document.querySelector('.site-header');

  /* ۱) خط زیر هدر، وقتی صفحه پایین رفته */
  function onScroll() {
    if (header) header.classList.toggle('is-scrolled', window.pageYOffset > 8);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  if (!('IntersectionObserver' in window)) return;

  /* ۲) ظاهرشدن آرام بخش‌ها هنگام اسکرول.
        فقط چیزهایی پنهان می‌شوند که الان پایین‌تر از صفحهٔ دید هستند،
        تا هیچ محتوایی جلوی چشم کاربر چشمک نزند. */
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduced) {
    var revealer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        revealer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });

    var viewport = window.innerHeight || doc.clientHeight;
    [].forEach.call(document.querySelectorAll('.reveal'), function (el, i) {
      if (el.getBoundingClientRect().top < viewport) return;
      el.classList.add('is-waiting');
      revealer.observe(el);
    });
  }

  /* ۳) پررنگ‌شدن لینک بخشِ جاری در منوی بالا */
  var links = {};
  [].forEach.call(document.querySelectorAll('.site-nav a[href^="#"]'), function (a) {
    links[a.getAttribute('href').slice(1)] = a;
  });

  function setCurrent(id) {
    Object.keys(links).forEach(function (key) {
      if (key === id) links[key].setAttribute('aria-current', 'location');
      else links[key].removeAttribute('aria-current');
    });
  }

  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) setCurrent(entry.target.id);
    });
  }, { rootMargin: '-45% 0px -50% 0px' });

  var hero = document.getElementById('top');
  if (hero) spy.observe(hero);
  Object.keys(links).forEach(function (id) {
    var section = document.getElementById(id);
    if (section) spy.observe(section);
  });
})();
