/* Kortado : bandeau cookies CookieYes + Google Analytics 4 (Consent Mode v2).
   1. Refus par défaut : aucun cookie de mesure avant l'accord du visiteur.
   2. CookieYes affiche le bandeau et transmet le choix à Google (option « Support GCM » activée dans CookieYes).
   3. GA4 se charge ensuite et respecte ce choix.
   Le lien « Gérer mes cookies » du pied de page rouvre les préférences CookieYes. */
(function () {
  var GA_ID = 'G-P3TYJL2T34';
  var COOKIEYES = 'https://cdn-cookieyes.com/client_data/4ec52e038d0833091f5e7434e45b2b61/script.js';

  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  window.gtag = gtag;

  gtag('consent', 'default', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    functionality_storage: 'denied',
    personalization_storage: 'denied',
    security_storage: 'granted',
    wait_for_update: 2000
  });

  function charger(src, id) {
    var s = document.createElement('script');
    s.src = src;
    if (id) s.id = id;
    s.async = true;
    document.head.appendChild(s);
  }

  charger(COOKIEYES, 'cookieyes');

  // Le site ne définit pas de police globale : on donne au bandeau CookieYes la police du site.
  var css = document.createElement('style');
  css.textContent = '[class*="cky-"],[class*="cky-"] *{font-family:"Plus Jakarta Sans",system-ui,-apple-system,"Segoe UI",sans-serif!important}';
  document.head.appendChild(css);

  gtag('js', new Date());
  gtag('config', GA_ID);
  charger('https://www.googletagmanager.com/gtag/js?id=' + GA_ID);

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a');
    if (a && /g[ée]rer mes cookies/i.test(a.textContent) && typeof window.revisitCkyConsent === 'function') {
      e.preventDefault();
      window.revisitCkyConsent();
    }
  });
})();
