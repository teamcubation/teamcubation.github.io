// Revisa el consentimiento de cookies en el sitio publicado y en el blog, con Chrome sin perfil:
// - antes de elegir y después de rechazar, ninguna herramienta de analítica o marketing se carga
//   y no queda ninguna cookie fuera de las necesarias;
// - después de aceptar todo, GTM carga GA4, Clarity, el píxel de Meta y Leadfeeder en el sitio, y
//   solo GA4 en el blog (decisión de 2026-12-15).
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

for (const [ruta, tipo] of PAGINAS) {
  const url = new URL(ruta, base).href;
  const fallas = [];

  // Sin elegir, y después de rechazar.
  const p = await pestania();
  try {
    await p.ir(url);
    if (!(await p.evaluar(avisoVisible))) fallas.push("no se ve el aviso de cookies");
    let antes = cargadas(p.pedidos);
    if (antes.length) fallas.push(`sin elegir se cargó ${antes.join(", ")}`);
    let extra = sobrantes(await p.cookies());
    if (extra.length) fallas.push(`sin elegir hay cookies: ${extra.join(", ")}`);
    const hayBoton = await p.evaluar(`!!document.querySelector('#cc-main .cm [data-role="necessary"]')`);
    if (hayBoton) {
      await p.evaluar(`document.querySelector('#cc-main .cm [data-role="necessary"]').click()`);
      await esperar(ESPERA);
      const despues = cargadas(p.pedidos).filter((h) => !antes.includes(h));
      if (despues.length) fallas.push(`después de rechazar se cargó ${despues.join(", ")}`);
      extra = sobrantes(await p.cookies());
      if (extra.length) fallas.push(`después de rechazar hay cookies: ${extra.join(", ")}`);
      const eleccion = (await p.cookies()).find((c) => c.name === "tc_consent");
      if (!eleccion || !decodeURIComponent(eleccion.value).includes('"categories":["necessary"]')) fallas.push("el rechazo no quedó guardado en tc_consent");
    }
  } finally {
    await p.cerrar();
  }

  // Aceptando todo: tienen que cargarse las herramientas de esa parte del sitio, y ninguna otra.
  const q = await pestania();
  try {
    await q.ir(url);
    if (await q.evaluar(`!!document.querySelector('#cc-main .cm [data-role="all"]')`)) {
      await q.evaluar(`document.querySelector('#cc-main .cm [data-role="all"]').click()`);
      await esperar(ESPERA);
      const esperadas = Object.keys(HERRAMIENTAS).filter((h) => tipo === "sitio" || EN_EL_BLOG.has(h));
      const vistas = cargadas(q.pedidos);
      const faltan = esperadas.filter((h) => !vistas.includes(h));
      const demas = vistas.filter((h) => !esperadas.includes(h));
      if (faltan.length) fallas.push(`al aceptar no se cargó ${faltan.join(", ")}`);
      if (demas.length) fallas.push(`al aceptar se cargó ${demas.join(", ")}, que no va en ${tipo === "blog" ? "el blog" : "el sitio"}`);
    }
  } finally {
    await q.cerrar();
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
