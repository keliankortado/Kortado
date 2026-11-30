/* Kortado : Google Analytics 4 + bandeau de consentement (Consent Mode v2).
   Rien n'est mesuré avec cookies avant le clic sur « Accepter ».
   Le choix est gardé 13 mois ; le lien « Gérer mes cookies » rouvre le bandeau. */
(function () {
  var GA_ID = 'G-P3TYJL2T34';
  var KEY = 'kortado-consent';
  var MAX_AGE = 1000 * 60 * 60 * 24 * 395; // ~13 mois

  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  window.gtag = gtag;

  gtag('consent', 'default', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    wait_for_update: 500
  });

  function lire() {
    try {
      var v = JSON.parse(localStorage.getItem(KEY));
      if (v && Date.now() - v.t < MAX_AGE) return v.choix;
    } catch (e) {}
    return null;
  }
  function enregistrer(choix) {
    try { localStorage.setItem(KEY, JSON.stringify({ choix: choix, t: Date.now() })); } catch (e) {}
  }
  function appliquer(choix) {
    var ok = choix === 'accepte' ? 'granted' : 'denied';
    gtag('consent', 'update', { analytics_storage: ok });
  }

  var choix = lire();
  if (choix) appliquer(choix);

  gtag('js', new Date());
  gtag('config', GA_ID);
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
  document.head.appendChild(s);

  function bandeau() {
    if (document.getElementById('kt-cookies')) return;
    var b = document.createElement('div');
    b.id = 'kt-cookies';
    b.setAttribute('role', 'dialog');
    b.setAttribute('aria-label', 'Gestion des cookies');
    b.style.cssText = 'position:fixed;left:16px;right:16px;bottom:16px;max-width:560px;margin:0 auto;z-index:9999;' +
      'background:#FCFBF8;color:#1E2A44;border:2px solid #1E2A44;border-radius:14px;box-shadow:4px 4px 0 #1E2A44;' +
      'padding:18px 20px;font-family:\'Plus Jakarta Sans\',system-ui,sans-serif;font-size:15px;font-weight:600;line-height:1.45';
    b.innerHTML =
      '<p style="margin:0 0 14px">On utilise Google Analytics pour savoir combien de personnes visitent le site et quelles pages les intéressent. ' +
      'Rien n’est mesuré sans votre accord. <a href="/confidentialite#cookies" style="color:inherit;text-decoration:underline">En savoir plus</a></p>' +
      '<div style="display:flex;gap:10px;flex-wrap:wrap">' +
      '<button type="button" data-c="refuse" style="flex:1;min-width:130px;padding:10px 14px;border:2px solid #1E2A44;border-radius:10px;background:#FFFFFF;color:#1E2A44;font:inherit;font-weight:700;cursor:pointer">Refuser</button>' +
      '<button type="button" data-c="accepte" style="flex:1;min-width:130px;padding:10px 14px;border:2px solid #1E2A44;border-radius:10px;background:#1E2A44;color:#FFFFFF;font:inherit;font-weight:700;cursor:pointer">Accepter</button>' +
      '</div>';
    b.addEventListener('click', function (e) {
      var c = e.target.getAttribute && e.target.getAttribute('data-c');
      if (!c) return;
      enregistrer(c); appliquer(c); b.remove();
    });
    document.body.appendChild(b);
  }
  window.kortadoCookies = bandeau;

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a');
    if (a && /g[ée]rer mes cookies/i.test(a.textContent)) { e.preventDefault(); bandeau(); }
  });

  if (!choix) {
    if (document.body) bandeau();
    else document.addEventListener('DOMContentLoaded', bandeau);
  }
})();
