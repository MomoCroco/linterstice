// Choix de la langue (FR / EN). Aucun cookie, aucun traceur : la préférence reste dans le navigateur du visiteur.
(function () {
  var html = document.documentElement;
  function lire() { try { return localStorage.getItem('langue'); } catch (e) { return null; } }
  function ecrire(v) { try { localStorage.setItem('langue', v); } catch (e) { /* stockage indisponible */ } }
  function appliquer(l) {
    html.setAttribute('data-lang', l);
    html.setAttribute('lang', l);
    var t = html.getAttribute('data-titre-' + l);
    if (t) document.title = t;
    var b = document.querySelectorAll('[data-choix-langue]');
    for (var i = 0; i < b.length; i++) b[i].setAttribute('aria-pressed', String(b[i].getAttribute('data-choix-langue') === l));
  }
  var p = new URLSearchParams(location.search).get('lang');
  var nav = (navigator.language || 'fr').slice(0, 2).toLowerCase();
  var l = p === 'fr' || p === 'en' ? p : lire() || (nav === 'fr' ? 'fr' : 'en');
  appliquer(l);
  document.addEventListener('click', function (e) {
    var c = e.target.closest && e.target.closest('[data-choix-langue]');
    if (!c) return;
    var v = c.getAttribute('data-choix-langue');
    ecrire(v); appliquer(v);
    var u = new URL(location.href); u.searchParams.set('lang', v); history.replaceState(null, '', u);
  });
})();
