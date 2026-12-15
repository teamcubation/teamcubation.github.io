// /consent/defaults.js: los valores de Google Consent Mode que van antes de GTM, para el blog (el
// sitio los lleva en línea en HeadComun.astro). Se carga sin async ni defer, antes del snippet de GTM.
import type { APIRoute } from "astro";
import { defaultsScript } from "../../consent/config";

export const GET: APIRoute = () =>
  new Response(defaultsScript() + "\n", {
    headers: { "Content-Type": "application/javascript; charset=utf-8" },
  });
