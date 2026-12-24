/* Le Fil d'Ariane – mesure d'audience (Google Analytics 4), chargée seulement après accord du visiteur.
   Jamais envoyés : nom, téléphone, e-mail, message, radio, soins choisis, paramètres d'adresse. */
(function () {
  'use strict';
  var ID = 'G-LTWD1LR2HS', KEY = 'fa-mesure', MONTHS6 = 183 * 864e5;
  if (window.top !== window.self) return;
  var T = {
    fr: { t: 'Votre choix sur les cookies', p: 'Avec votre accord, nous utilisons Google Analytics pour savoir quelles pages sont utiles et améliorer le site. Vos coordonnées, votre radio et les soins choisis ne sont jamais transmis à Google Analytics. Si vous refusez, nous comptons seulement les visites, sans cookie et sans vous identifier. Vous pouvez changer d’avis à tout moment en bas de page.', y: 'Accepter', n: 'Refuser', m: 'Gérer les cookies' },
    en: { t: 'Your cookie choice', p: 'With your consent, we use Google Analytics to see which pages are useful and improve the site. Your contact details, X-ray and chosen treatments are never sent to Google Analytics. If you decline, we only count visits, without cookies and without identifying you. You can change your mind at any time at the bottom of the page.', y: 'Accept', n: 'Decline', m: 'Manage cookies' },
    de: { t: 'Ihre Cookie-Auswahl', p: 'Mit Ihrer Einwilligung nutzen wir Google Analytics, um zu sehen, welche Seiten hilfreich sind, und die Website zu verbessern. Ihre Kontaktdaten, Ihr Röntgenbild und die gewählten Behandlungen werden nie an Google Analytics übermittelt. Wenn Sie ablehnen, zählen wir nur die Besuche, ohne Cookies und ohne Sie zu identifizieren. Sie können Ihre Wahl jederzeit am Seitenende ändern.', y: 'Akzeptieren', n: 'Ablehnen', m: 'Cookies verwalten' },
    it: { t: 'La sua scelta sui cookie', p: 'Con il suo consenso usiamo Google Analytics per capire quali pagine sono utili e migliorare il sito. I suoi dati di contatto, la radiografia e le cure scelte non vengono mai trasmessi a Google Analytics. Se rifiuta, contiamo soltanto le visite, senza cookie e senza identificarla. Può cambiare idea in ogni momento in fondo alla pagina.', y: 'Accetta', n: 'Rifiuta', m: 'Gestisci i cookie' },
    nl: { t: 'Uw cookiekeuze', p: 'Met uw toestemming gebruiken we Google Analytics om te zien welke pagina’s nuttig zijn en de site te verbeteren. Uw contactgegevens, röntgenfoto en gekozen behandelingen worden nooit naar Google Analytics gestuurd. Als u weigert, tellen we alleen de bezoeken, zonder cookies en zonder u te identificeren. U kunt uw keuze altijd wijzigen onderaan de pagina.', y: 'Accepteren', n: 'Weigeren', m: 'Cookies beheren' }
  };
  var lang = (document.documentElement.lang || 'fr').slice(0, 2), L = T[lang] || T.fr, on = false, last = '';

  function read() { try { var v = JSON.parse(localStorage.getItem(KEY)); return v && Date.now() - v.d < MONTHS6 ? v.c : null; } catch (e) { return null; } }
  function write(c) { try { localStorage.setItem(KEY, JSON.stringify({ c: c, d: Date.now() })); } catch (e) {} }
  function gtag() { window.dataLayer.push(arguments); }
  /* adresse sans paramètres ; on garde seulement les utm_ des campagnes */
  function cleanUrl() {
    var q = new URLSearchParams(location.search), k = new URLSearchParams();
    q.forEach(function (v, n) { if (/^utm_(source|medium|campaign|content|term)$/.test(n)) k.set(n, v); });
    var s = k.toString(); return location.origin + location.pathname + (s ? '?' + s : '');
  }
  function section() { var h = location.hash.slice(1); return /^[a-z-]{2,30}$/.test(h) && document.getElementById(h) ? h : 'accueil'; }
  function view() {
    var s = section(), k = location.pathname + '#' + s; if (k === last) return; last = k;
    gtag('event', 'page_view', { page_location: cleanUrl(), page_title: document.title, section: s });
  }
  function ev(n, p) { if (on) gtag('event', n, Object.assign({ page_location: cleanUrl(), langue: lang }, p || {})); }

  function start() {
    window['ga-disable-' + ID] = false;
    if (on) return; on = true;
    window.dataLayer = window.dataLayer || [];
    gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
    gtag('js', new Date());
    gtag('config', ID, { send_page_view: false, page_location: cleanUrl(), allow_google_signals: false, allow_ad_personalization_signals: false, cookie_expires: 33696000, cookie_flags: 'SameSite=Lax;Secure' });
    var s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID; document.head.appendChild(s);
    view();
  }
  function stop() {
    window['ga-disable-' + ID] = true;
    var was = on; on = false; last = '';
    document.cookie.split(';').forEach(function (c) {
      var n = c.split('=')[0].trim(); if (!/^_ga/.test(n)) return;
      ['', ';domain=' + location.hostname, ';domain=.' + location.hostname].forEach(function (d) { document.cookie = n + '=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/' + d; });
    });
    if (was) location.reload();
  }

  function banner(focus) {
    if (document.getElementById('fa-ck')) return;
    var d = document.createElement('section'); d.id = 'fa-ck'; d.setAttribute('role', 'region'); d.setAttribute('aria-label', L.t);
    d.innerHTML = '<style>#fa-ck{position:fixed;left:18px;bottom:18px;z-index:70;width:min(440px,calc(100vw - 36px));box-sizing:border-box;background:var(--card,#fff);color:var(--ink,#0c2233);border:1px solid var(--line,#d6e1e8);border-radius:18px;padding:18px 20px;box-shadow:0 18px 50px rgba(11,61,92,.28);font:15px/1.5 Fil,system-ui,sans-serif}#fa-ck b{display:block;font-size:17px;margin:0 0 6px}#fa-ck p{margin:0 0 14px;font-size:14px;color:var(--soft,#4a5f70)}#fa-ck .r{display:grid;grid-template-columns:1fr 1fr;gap:10px}#fa-ck button{min-height:46px;border-radius:999px;border:2px solid #0b3d5c;background:#0b3d5c;color:#fff;font:800 15px Fil,system-ui,sans-serif;cursor:pointer}#fa-ck button:hover{background:#124f76}#fa-ck button:focus-visible{outline:3px solid #e9b44c;outline-offset:2px}@media(max-width:760px){#fa-ck{left:10px;right:10px;bottom:10px;width:auto;padding:16px}}</style><b></b><p></p><div class="r"><button type="button" data-c="n"></button><button type="button" data-c="y"></button></div>';
    d.querySelector('b').textContent = L.t; d.querySelector('p').textContent = L.p;
    d.querySelector('[data-c=n]').textContent = L.n; d.querySelector('[data-c=y]').textContent = L.y;
    d.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      write(b.dataset.c); d.remove(); b.dataset.c === 'y' ? start() : stop();
    });
    document.body.appendChild(d); if (focus) d.querySelector('button').focus();
  }

  /* lien permanent en bas de page */
  var f = document.querySelector('footer');
  if (f) {
    var w = document.createElement('div'), a = document.createElement('button');
    a.type = 'button'; a.id = 'fa-ck-open'; a.textContent = L.m;
    a.style.cssText = 'background:none;border:0;padding:6px 0;color:inherit;font:inherit;text-decoration:underline;cursor:pointer';
    a.addEventListener('click', function () { banner(true); });
    w.appendChild(a); (f.querySelector('.wrap') || f).appendChild(w);
  }

  /* actions utiles : seulement le type de contact */
  document.addEventListener('click', function (e) {
    var l = e.target.closest && e.target.closest('a[href]'); if (!l) return;
    var h = l.getAttribute('href') || '';
    if (/^https:\/\/wa\.me\//.test(h)) ev('contact_whatsapp', { numero: /wa\.me\/355/.test(h) ? 'albanais' : 'francais' });
    else if (/^tel:/.test(h)) ev('contact_telephone');
    else if (/^mailto:/.test(h)) ev('contact_email');
  }, true);
  document.addEventListener('fa:devis', function () { ev('generate_lead', { methode: 'formulaire' }); });
  addEventListener('hashchange', function () { if (on) view(); });

  var c = read(); if (c === 'y') start(); else if (c !== 'n') banner(false);
})();
