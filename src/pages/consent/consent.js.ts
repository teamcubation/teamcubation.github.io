// /consent/consent.js: el aviso de cookies completo en un solo archivo (CSS, CookieConsent v3,
// textos e inventario de los cuatro idiomas y src/consent/runtime.js). Lo cargan con `defer` el sitio
// (HeadComun.astro) y el blog (snippet de WPCode), así que su URL no cambia. Ver src/consent/config.ts.
import type { APIRoute } from "astro";
import libJs from "vanilla-cookieconsent/dist/cookieconsent.umd.js?raw";
import libCss from "vanilla-cookieconsent/dist/cookieconsent.css?raw";
import runtime from "../../consent/runtime.js?raw";
import estilos from "../../consent/estilos.css?raw";
import { runtimeConfig } from "../../consent/config";

const MARCADOR = "})(__TC_CONSENT_CONFIG__);";

export const GET: APIRoute = () => {
  if (!runtime.includes(MARCADOR)) throw new Error("consent.js: runtime.js no termina con el marcador de la configuración");
  const css = `${libCss}\n${estilos}`;
  const partes = [
    // El CSS entra con el script: no suma un pedido que bloquee el render.
    `(function(){var s=document.createElement("style");s.id="tc-consent-css";s.textContent=${JSON.stringify(css)};document.head.appendChild(s);})();`,
    // El UMD corre dentro de una función: sus variables no quedan globales y, aunque la página tenga
    // un cargador AMD o CommonJS, expone window.CookieConsent.
    `(function(define,exports,module){\n${libJs}\n}).call(window);`,
    runtime.replace(MARCADOR, () => `})(${JSON.stringify(runtimeConfig())});`),
  ];
  return new Response(partes.join("\n"), {
    headers: { "Content-Type": "application/javascript; charset=utf-8" },
  });
};
