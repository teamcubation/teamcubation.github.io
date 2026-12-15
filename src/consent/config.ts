// Consentimiento de cookies (RGPD + LSSI art. 22.2, guía de cookies de la AEPD).
//
// Cómo funciona:
// - Antes de Google Tag Manager, cada página corre `defaultsScript()` (en línea en HeadComun.astro;
//   el blog lo carga de /consent/defaults.js): fija Google Consent Mode en "denied" y, si la persona ya
//   eligió (cookie tc_consent de esta revisión), aplica su elección enseguida.
// - /consent/consent.js (CookieConsent v3 + textos + src/consent/runtime.js) muestra el aviso y el
//   panel. Al elegir, actualiza Consent Mode y empuja al dataLayer `tc_consent` y, la primera vez que
//   se concede cada categoría en la página, `tc_consent_analytics` / `tc_consent_marketing`. En GTM,
//   cada etiqueta exige su consentimiento (GA4 y Clarity: analytics_storage; píxel de Meta y
//   Leadfeeder: ad_storage) y se dispara con la vista de página o con el evento de su categoría
//   ("Once per event": con "Once per page" GTM no la dispara si la bloqueó el consentimiento al cargar).
//   Consent Mode básico: sin consentimiento las etiquetas no se cargan (ni pings sin cookies).
// - Retirar una categoría borra sus cookies propias y recarga la página.
//
// El sitio y el blog están en el mismo dominio y comparten la cookie. Subir CONSENT_REVISION vuelve a
// preguntar a todos: hacerlo cuando cambia el inventario de src/content/cookies.ts.

import { borrarAlRetirar, cookies, textosAviso, CATEGORIAS } from "../content/cookies";
import { locales, type Locale } from "../i18n/config";
import { ruta } from "../i18n/routes";

export const CONSENT_COOKIE = "tc_consent";
export const CONSENT_REVISION = 1;
/** La AEPD admite hasta 24 meses; pasado un año se vuelve a preguntar. */
export const CONSENT_DAYS = 365;

/** Script que va antes de GTM, sin dependencias. Lee la cookie de CookieConsent (JSON con
 *  `categories` y `revision`, codificado con encodeURIComponent). */
export function defaultsScript(): string {
  return `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
(function(){var c=[];try{var m=document.cookie.match(/(?:^|;\\s*)${CONSENT_COOKIE}=([^;]*)/);if(m){var v=JSON.parse(decodeURIComponent(m[1]));if(v&&v.revision===${CONSENT_REVISION}&&v.categories&&v.categories.indexOf)c=v.categories;}}catch(e){}
var a=c.indexOf("analytics")>-1?"granted":"denied",k=c.indexOf("marketing")>-1?"granted":"denied";
gtag("consent","default",{analytics_storage:a,ad_storage:k,ad_user_data:k,ad_personalization:k,functionality_storage:"denied",personalization_storage:"denied",security_storage:"granted"});
if(a==="granted"){window.clarity=window.clarity||function(){(window.clarity.q=window.clarity.q||[]).push(arguments)};window.clarity("consentv2",{ad_Storage:k,analytics_Storage:"granted"});}})();`;
}

/** Configuración que /consent/consent.js le pasa a runtime.js: todo lo que depende del idioma ya
 *  resuelto, para que el script del navegador solo tenga que elegir el idioma de la página. */
export function runtimeConfig() {
  const idiomas = Object.fromEntries(
    locales.map((l: Locale) => {
      const tx = textosAviso[l];
      const politicaHref = ruta("cookies", l);
      const enlace = `<a href="${politicaHref}">${tx.politica}</a>`;
      const filas = (cat: (typeof CATEGORIAS)[number]) =>
        cookies[cat].map((c) => ({
          nombre: c.nombre,
          proveedor: c.proveedor,
          finalidad: c.finalidad[l],
          duracion: c.duracion[l],
        }));
      return [
        l,
        {
          consentModal: {
            title: tx.aviso.titulo,
            description: tx.aviso.texto.replace("{politica}", enlace),
            acceptAllBtn: tx.aviso.aceptar,
            acceptNecessaryBtn: tx.aviso.rechazar,
            showPreferencesBtn: tx.aviso.configurar,
          },
          preferencesModal: {
            title: tx.panel.titulo,
            acceptAllBtn: tx.panel.aceptar,
            acceptNecessaryBtn: tx.panel.rechazar,
            savePreferencesBtn: tx.panel.guardar,
            closeIconLabel: tx.panel.cerrar,
            sections: [
              { description: tx.panel.intro },
              ...CATEGORIAS.map((cat) => ({
                title: tx.panel.categorias[cat].titulo,
                description: tx.panel.categorias[cat].texto,
                linkedCategory: cat,
                cookieTable: {
                  headers: {
                    nombre: tx.panel.columnas.nombre,
                    proveedor: tx.panel.columnas.proveedor,
                    finalidad: tx.panel.columnas.finalidad,
                    duracion: tx.panel.columnas.duracion,
                  },
                  body: filas(cat),
                },
              })),
              { title: tx.panel.masInfo.titulo, description: tx.panel.masInfo.texto.replace("{politica}", enlace) },
            ],
          },
        },
      ];
    })
  );
  return {
    cookie: CONSENT_COOKIE,
    revision: CONSENT_REVISION,
    dias: CONSENT_DAYS,
    borrar: borrarAlRetirar,
    idiomas,
  };
}
