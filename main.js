(function () {
  var d = document.documentElement;
  var set = function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} };
  var titles = {
    fr: 'Abdoul Nasser Hamma Tinni — Cloud & DevSecOps',
    en: 'Abdoul Nasser Hamma Tinni — Cloud & DevSecOps Engineer'
  };

  /* Language */
  var langBtn = document.getElementById('lang-btn');
  function applyLang(l) {
    d.setAttribute('data-lang', l); d.setAttribute('lang', l);
    document.title = titles[l];
    langBtn.setAttribute('aria-label', l === 'fr' ? 'EN — Switch to English' : 'FR — Passer en français');
  }
  applyLang(d.getAttribute('data-lang') || 'fr');
  langBtn.addEventListener('click', function () {
    var l = d.getAttribute('data-lang') === 'fr' ? 'en' : 'fr'; applyLang(l); set('lang', l);
  });

  /* Theme */
  document.getElementById('theme-btn').addEventListener('click', function () {
    var cur = d.getAttribute('data-theme') ||
      (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    var next = cur === 'dark' ? 'light' : 'dark';
    d.setAttribute('data-theme', next); set('theme', next);
  });

  /* Nav border + active section */
  var nav = document.querySelector('.nav');
  var onScroll = function () { nav.classList.toggle('scrolled', window.scrollY > 8); };
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  var links = Array.prototype.slice.call(document.querySelectorAll('.links a'));
  if ('IntersectionObserver' in window) {
    var secObs = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['projets', 'parcours', 'competences', 'notes', 'contact'].forEach(function (id) {
      var el = document.getElementById(id); if (el) secObs.observe(el);
    });

    /* Reveal on scroll */
    var rev = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); rev.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.reveal').forEach(function (el) { rev.observe(el); });

    /* Count-up */
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var cnt = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return; cnt.unobserve(e.target);
        if (reduce) return;
        var el = e.target, end = +el.getAttribute('data-count'), t0 = null;
        function step(ts) {
          if (!t0) t0 = ts; var p = Math.min((ts - t0) / 900, 1);
          el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
          if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      });
    }, { threshold: .6 });
    document.querySelectorAll('[data-count]').forEach(function (el) { cnt.observe(el); });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
  }

  /* Lightbox for screenshots */
  var lb = document.createElement('div'); lb.className = 'lb'; lb.setAttribute('role', 'dialog');
  lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'Capture');
  var lbImg = document.createElement('img'); lb.appendChild(lbImg); document.body.appendChild(lb);
  var close = function () { lb.classList.remove('open'); };
  lb.addEventListener('click', close);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  document.querySelectorAll('.shots img').forEach(function (img) {
    img.tabIndex = 0;
    var open = function () { lbImg.src = img.src; lbImg.alt = img.alt; lb.classList.add('open'); };
    img.addEventListener('click', open);
    img.addEventListener('keydown', function (e) { if (e.key === 'Enter') open(); });
  });

  /* Copy email */
  var copyBtn = document.querySelector('[data-copy]'), out = document.querySelector('.copied');
  if (copyBtn) copyBtn.addEventListener('click', function () {
    var v = copyBtn.getAttribute('data-copy');
    var done = function () { out.textContent = d.getAttribute('data-lang') === 'fr' ? 'copié ✓' : 'copied ✓'; setTimeout(function () { out.textContent = ''; }, 2200); };
    if (navigator.clipboard) navigator.clipboard.writeText(v).then(done, function () { location.href = 'mailto:' + v; });
    else location.href = 'mailto:' + v;
  });
})();
