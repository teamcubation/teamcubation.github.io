/* Aviso de cookies: arranca CookieConsent v3 con los textos del idioma de la página y conecta la
 * elección con Google Consent Mode, GTM y Clarity. Lo arma /consent/consent.js (ver
 * src/consent/config.ts), que reemplaza el marcador de la última línea por la configuración. JS plano: corre
 * tal cual en el sitio y en el blog. */
/* global CookieConsent */
(function (C) {
  // Idioma: el que indique el <script> (el blog lo pasa) o el del <html> de la página.
  var script = document.currentScript;
  var lang = script && script.getAttribute("data-lang");
  if (!C.idiomas[lang]) {
    var h = (document.documentElement.lang || "").toLowerCase();
    lang = h === "es-es" ? "es-es" : h.indexOf("en") === 0 ? "en" : h.indexOf("pt") === 0 ? "pt" : "es";
  }

  function gtag() {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(arguments);
  }

  // Clarity puede no estar cargado todavía: la cola de su snippet guarda la llamada.
  function clarity() {
    window.clarity = window.clarity || function () { (window.clarity.q = window.clarity.q || []).push(arguments); };
    window.clarity.apply(null, arguments);
  }

  function estado(cat) {
    return CookieConsent.acceptedCategory(cat) ? "granted" : "denied";
  }

  // Categorías ya concedidas en esta página (al cargar, las de la cookie: sus etiquetas salen con la
  // vista de página). Una categoría que se concede después dispara su evento una sola vez.
  var concedidas = {};

  // Avisa la elección actual: Consent Mode, Clarity y los eventos de GTM. En GTM cada etiqueta se
  // dispara con la vista de página o con el evento de su categoría (tc_consent_analytics,
  // tc_consent_marketing), que se empuja solo cuando esa categoría pasa a estar concedida: así cada
  // etiqueta sale una vez por página sin depender de "Once per page" (GTM no la vuelve a disparar si
  // la bloqueó el consentimiento en la vista de página). tc_consent avisa cualquier cambio.
  function avisar() {
    var a = estado("analytics");
    var m = estado("marketing");
    gtag("consent", "update", { analytics_storage: a, ad_storage: m, ad_user_data: m, ad_personalization: m });
    if (a === "granted" || window.clarity) clarity("consentv2", { ad_Storage: m, analytics_Storage: a });
    window.dataLayer.push({ event: "tc_consent", tc_analytics: a, tc_marketing: m });
    ["analytics", "marketing"].forEach(function (c) {
      if (estado(c) === "granted" && !concedidas[c]) {
        concedidas[c] = true;
        window.dataLayer.push({ event: "tc_consent_" + c });
      }
    });
  }

  // Borra lo propio de una categoría: cookies (en el host y en cada dominio padre, que es donde las
  // guardan GA y Meta) y claves de localStorage / sessionStorage.
  function borrar(cat) {
    var b = C.borrar[cat];
    if (!b) return;
    var res = function (lista) { return lista.map(function (s) { return new RegExp(s); }); };
    var coincide = function (lista, nombre) { return lista.some(function (re) { return re.test(nombre); }); };
    var cookies = res(b.cookies);
    var partes = location.hostname.split(".");
    var dominios = [""];
    for (var i = 0; i < partes.length - 1; i++) dominios.push("." + partes.slice(i).join("."));
    document.cookie.split(";").forEach(function (c) {
      var nombre = c.split("=")[0].trim();
      if (!coincide(cookies, nombre)) return;
      dominios.forEach(function (d) {
        document.cookie = nombre + "=; Max-Age=0; Path=/" + (d ? "; Domain=" + d : "");
      });
    });
    [[b.local, window.localStorage], [b.session, window.sessionStorage]].forEach(function (par) {
      var lista = res(par[0]);
      if (!lista.length) return;
      try {
        Object.keys(par[1]).forEach(function (k) { if (coincide(lista, k)) par[1].removeItem(k); });
      } catch (e) {}
    });
  }

  // Textos del idioma de la página.
  var t = C.idiomas[lang];

  CookieConsent.run({
    revision: C.revision,
    cookie: { name: C.cookie, expiresAfterDays: C.dias, sameSite: "Lax", path: "/" },
    guiOptions: {
      consentModal: { layout: "box wide", position: "bottom left", equalWeightButtons: true, flipButtons: false },
      preferencesModal: { layout: "box", equalWeightButtons: true, flipButtons: false },
    },
    categories: {
      necessary: { enabled: true, readOnly: true },
      analytics: {},
      marketing: {},
    },
    language: { default: lang, translations: (function () { var o = {}; o[lang] = t; return o; })() },
    onFirstConsent: avisar,
    onChange: function (p) {
      avisar();
      // Lo que se retiró se borra, y la página se recarga para que no quede ninguna etiqueta corriendo.
      var retiradas = p.changedCategories.filter(function (c) { return !CookieConsent.acceptedCategory(c); });
      if (retiradas.length) {
        retiradas.forEach(borrar);
        setTimeout(function () { location.reload(); }, 50);
      }
    },
  });

  // Sin consentimiento para una categoría no deben quedar sus cookies: las de antes del aviso, o
  // restos de una visita en la que se retiró. Las ya concedidas no vuelven a disparar su evento.
  ["analytics", "marketing"].forEach(function (c) {
    if (CookieConsent.acceptedCategory(c)) concedidas[c] = true;
    else borrar(c);
  });
})(__TC_CONSENT_CONFIG__);
