/* Runs before first paint: theme, language, JS flag. */
(function () {
  var d = document.documentElement, get = function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } };
  d.classList.add('js');
  var t = get('theme'); if (t === 'light' || t === 'dark') d.setAttribute('data-theme', t);
  var q = (location.search.match(/[?&]lang=(fr|en)/) || [])[1];
  var l = q || get('lang') || ((navigator.language || 'fr').slice(0, 2) === 'en' ? 'en' : 'fr');
  d.setAttribute('data-lang', l); d.setAttribute('lang', l);
})();
