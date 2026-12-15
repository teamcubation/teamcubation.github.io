// Revisa el consentimiento de cookies en el sitio publicado y en el blog, con Chrome sin perfil:
// - Europa (forzada con ?tc_region=eu): antes de elegir y después de rechazar, ninguna herramienta de
//   analítica o marketing se carga y no queda ninguna cookie fuera de las necesarias;
// - en las dos regiones, al aceptar (en Europa) o al entrar (fuera de Europa), GTM carga GA4, Clarity, el
//   píxel de Meta y Leadfeeder en el sitio, y solo GA4 en el blog (decisiones de 2026-12-15); fuera de
//   Europa, después de rechazar no se carga nada. El resto del mundo se revisa solo si quien corre la
//   revisión no está en Europa (los runners de GitHub Actions están en EE. UU.).
// Así se detecta, por ejemplo, una etiqueta nueva en GTM sin requisito de consentimiento. Los pedidos
// a esas herramientas se interceptan y se cortan: la revisión no suma visitas ni eventos.
// Corre en GitHub Actions después de cada deploy de producción, y a mano:
//
//   node scripts/check-consent.mjs                                  # https://teamcubation.com
//   node scripts/check-consent.mjs https://teamcubation.com
//   CHROME=/ruta/a/chrome node scripts/check-consent.mjs
import { spawn } from "node:child_process";
import { mkdtempSync, readFileSync, existsSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const base = new URL(process.argv[2] ?? "https://teamcubation.com");
const CHROME =
  process.env.CHROME ||
  (process.platform === "darwin" ? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" : "google-chrome");

const PAGINAS = [
  ["/", "sitio"],
  ["/es-es/contacto/", "sitio"],
  ["/en/", "sitio"],
  ["/pt/cookies/", "sitio"],
  ["/blog/", "blog"],
  ["/blog/en/", "blog"],
];
const HERRAMIENTAS = {
  "Google Analytics": /googletagmanager\.com\/gtag\/|google-analytics\.com|analytics\.google\.com/,
  "Microsoft Clarity": /clarity\.ms/,
  "píxel de Meta": /connect\.facebook\.net|facebook\.com\/tr/,
  Leadfeeder: /lfeeder\.com/,
};
const EN_EL_BLOG = new Set(["Google Analytics"]);
// Necesarias: la elección de cookies (y el idioma de Polylang en el blog, mientras exista).
const COOKIES_NECESARIAS = new Set(["tc_consent", "pll_language"]);
const ESPERA = 7000;

const esperar = (ms) => new Promise((r) => setTimeout(r, ms));
const problemas = [];

// ---- Chrome por CDP (sesiones planas sobre la conexión del navegador) ----
const perfil = mkdtempSync(join(tmpdir(), "check-consent-"));
// En GitHub Actions (Ubuntu) el sandbox de Chrome no arranca sin user namespaces: ahí va sin sandbox.
const banderas = ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${perfil}`, "--no-first-run", "--no-default-browser-check"];
if (process.env.CI) banderas.push("--no-sandbox");
const chrome = spawn(CHROME, [...banderas, "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
let salidaChrome = "";
chrome.stderr.on("data", (d) => (salidaChrome += d));
// En un runner recién creado, Chrome puede tardar varios segundos en arrancar.
let puerto;
for (let i = 0; i < 300 && !puerto; i++) {
  await esperar(100);
  const f = join(perfil, "DevToolsActivePort");
  if (existsSync(f)) puerto = readFileSync(f, "utf8").split("\n")[0];
}
if (!puerto) throw new Error(`No arrancó Chrome (${CHROME}) en 30 s:\n${salidaChrome.slice(-2000)}`);
const { webSocketDebuggerUrl } = await (await fetch(`http://127.0.0.1:${puerto}/json/version`)).json();
const ws = new WebSocket(webSocketDebuggerUrl);
await new Promise((ok, mal) => { ws.onopen = ok; ws.onerror = mal; });
let ultimoId = 0;
const pendientes = new Map();
const oyentes = new Set();
ws.onmessage = (m) => {
  const d = JSON.parse(m.data);
  if (d.id && pendientes.has(d.id)) {
    const { ok, mal } = pendientes.get(d.id);
    pendientes.delete(d.id);
    d.error ? mal(new Error(`${d.error.message}`)) : ok(d.result);
  } else if (d.method) for (const f of oyentes) f(d.method, d.params, d.sessionId);
};
const cdp = (method, params = {}, sessionId) =>
  new Promise((ok, mal) => {
    const id = ++ultimoId;
    pendientes.set(id, { ok, mal });
    ws.send(JSON.stringify({ id, method, params, ...(sessionId && { sessionId }) }));
  });

/** Pestaña nueva en un contexto propio (sin cookies de las anteriores). */
async function pestania() {
  const { browserContextId } = await cdp("Target.createBrowserContext");
  const { targetId } = await cdp("Target.createTarget", { url: "about:blank", browserContextId });
  const { sessionId: s } = await cdp("Target.attachToTarget", { targetId, flatten: true });
  const pedidos = [];
  let cargo = () => {};
  const oyente = (metodo, p, sid) => {
    if (sid !== s) return;
    if (metodo === "Fetch.requestPaused") {
      pedidos.push(p.request.url);
      cdp("Fetch.failRequest", { requestId: p.requestId, errorReason: "BlockedByClient" }, s).catch(() => {});
    }
    if (metodo === "Page.loadEventFired") cargo();
  };
  oyentes.add(oyente);
  await cdp("Page.enable", {}, s);
  await cdp("Network.enable", {}, s);
  // Como un navegador común: sin "HeadlessChrome" ni navigator.webdriver, el aviso se muestra.
  const { userAgent } = await cdp("Browser.getVersion");
  await cdp("Network.setUserAgentOverride", { userAgent: userAgent.replace("HeadlessChrome", "Chrome"), acceptLanguage: "es-AR,es;q=0.9" }, s);
  await cdp("Page.addScriptToEvaluateOnNewDocument", { source: "Object.defineProperty(navigator,'webdriver',{get:()=>false})" }, s);
  // Los pedidos a las herramientas se registran y se cortan (el contenedor de GTM sí se carga).
  const patrones = ["googletagmanager.com/gtag/", "google-analytics.com", "analytics.google.com", "clarity.ms", "facebook.net", "facebook.com", "lfeeder.com"];
  await cdp("Fetch.enable", { patterns: patrones.map((p) => ({ urlPattern: `*${p}*` })) }, s);
  const evaluar = async (expr) => {
    const r = await cdp("Runtime.evaluate", { expression: expr, returnByValue: true, awaitPromise: true }, s);
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text);
    return r.result.value;
  };
  return {
    pedidos,
    evaluar,
    async ir(url) {
      const listo = new Promise((r) => (cargo = r));
      await cdp("Page.navigate", { url }, s);
      await Promise.race([listo, esperar(30000)]);
      await esperar(ESPERA);
    },
    async cookies() {
      const { cookies } = await cdp("Storage.getCookies", { browserContextId });
      return cookies;
    },
    async cerrar() {
      oyentes.delete(oyente);
      await cdp("Target.closeTarget", { targetId });
      await cdp("Target.disposeBrowserContext", { browserContextId });
    },
  };
}

const cargadas = (pedidos) => Object.keys(HERRAMIENTAS).filter((h) => pedidos.some((u) => HERRAMIENTAS[h].test(u)));
const sobrantes = (cookies) => cookies.map((c) => `${c.name} (${c.domain})`).filter((c) => !COOKIES_NECESARIAS.has(c.split(" ")[0]));
const avisoVisible = `(() => { const e = document.querySelector("#cc-main .cm"); if (!e) return false; const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== "hidden"; })()`;

const conParametro = (url, p) => url + (url.includes("?") ? "&" : "?") + p;
const clic = (tab, rol) => tab.evaluar(`(() => { const b = document.querySelector('#cc-main .cm [data-role="${rol}"]'); if (b) b.click(); return !!b; })()`);

// ¿Quien corre la revisión está fuera de Europa? Entonces también se revisa el resto del mundo.
let fueraDeEuropa = false;
{
  const r = await pestania();
  try {
    await r.ir(new URL("/consent/region", base).href);
    fueraDeEuropa = JSON.parse(await r.evaluar("document.body.innerText")).europa === false;
  } catch (e) {
    problemas.push(`/consent/region no responde JSON: ${e.message}`);
  } finally {
    await r.cerrar();
  }
}
console.log(fueraDeEuropa ? "Se revisa Europa (?tc_region=eu) y el resto del mundo." : "Quien revisa está en Europa (o no se sabe): se revisa solo Europa.");

for (const [ruta, tipo] of PAGINAS) {
  const url = new URL(ruta, base).href;
  const urlEuropa = conParametro(url, "tc_region=eu");
  const esperadas = Object.keys(HERRAMIENTAS).filter((h) => tipo === "sitio" || EN_EL_BLOG.has(h));
  const comparar = (vistas, cuando) => {
    const f = [];
    const faltan = esperadas.filter((h) => !vistas.includes(h));
    const demas = vistas.filter((h) => !esperadas.includes(h));
    if (faltan.length) f.push(`${cuando} no se cargó ${faltan.join(", ")}`);
    if (demas.length) f.push(`${cuando} se cargó ${demas.join(", ")}, que no va en ${tipo === "blog" ? "el blog" : "el sitio"}`);
    return f;
  };
  const fallas = [];

  // Europa, sin elegir y después de rechazar: nada.
  const p = await pestania();
  try {
    await p.ir(urlEuropa);
    if (!(await p.evaluar(avisoVisible))) fallas.push("Europa: no se ve el aviso de cookies");
    let antes = cargadas(p.pedidos);
    if (antes.length) fallas.push(`Europa: sin elegir se cargó ${antes.join(", ")}`);
    let extra = sobrantes(await p.cookies());
    if (extra.length) fallas.push(`Europa: sin elegir hay cookies: ${extra.join(", ")}`);
    if (await clic(p, "necessary")) {
      await esperar(ESPERA);
      const despues = cargadas(p.pedidos).filter((h) => !antes.includes(h));
      if (despues.length) fallas.push(`Europa: después de rechazar se cargó ${despues.join(", ")}`);
      extra = sobrantes(await p.cookies());
      if (extra.length) fallas.push(`Europa: después de rechazar hay cookies: ${extra.join(", ")}`);
      const eleccion = (await p.cookies()).find((c) => c.name === "tc_consent");
      if (!eleccion || !decodeURIComponent(eleccion.value).includes('"categories":["necessary"]')) fallas.push("Europa: el rechazo no quedó guardado en tc_consent");
    }
  } finally {
    await p.cerrar();
  }

  // Europa, aceptando todo: las herramientas de esa parte del sitio, y ninguna otra.
  const q = await pestania();
  try {
    await q.ir(urlEuropa);
    if (await clic(q, "all")) {
      await esperar(ESPERA);
      fallas.push(...comparar(cargadas(q.pedidos), "Europa: al aceptar"));
    }
  } finally {
    await q.cerrar();
  }

  // Resto del mundo: activo desde que se entra, con el aviso; después de rechazar, nada.
  if (fueraDeEuropa) {
    const r = await pestania();
    try {
      await r.ir(url);
      if (!(await r.evaluar(avisoVisible))) fallas.push("fuera de Europa: no se ve el aviso de cookies");
      fallas.push(...comparar(cargadas(r.pedidos), "fuera de Europa: sin elegir"));
      if (await clic(r, "necessary")) {
        await esperar(3000); // el aviso borra lo retirado y recarga la página
        r.pedidos.length = 0;
        await r.ir(url);
        const despues = cargadas(r.pedidos);
        if (despues.length) fallas.push(`fuera de Europa: después de rechazar se cargó ${despues.join(", ")}`);
        const eleccion = (await r.cookies()).find((c) => c.name === "tc_consent");
        if (!eleccion || !decodeURIComponent(eleccion.value).includes('"categories":["necessary"]')) fallas.push("fuera de Europa: el rechazo no quedó guardado en tc_consent");
      }
    } finally {
      await r.cerrar();
    }
  }

  console.log(`${fallas.length ? "✗" : "✓"} ${url}${fallas.length ? `\n    ${fallas.join("\n    ")}` : ""}`);
  problemas.push(...fallas.map((f) => `${url}: ${f}`));
}

ws.close();
chrome.kill();
await esperar(300);
rmSync(perfil, { recursive: true, force: true });

if (problemas.length) {
  console.error(`\n${problemas.length} problema(s) de consentimiento de cookies.`);
  process.exit(1);
}
console.log(`\nConsentimiento de cookies revisado en ${PAGINAS.length} páginas de ${base.origin}.`);
