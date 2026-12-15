// Inventario de cookies y almacenamiento del navegador, por categoría de consentimiento, y los
// textos del aviso de cookies. Una sola fuente para tres lugares: el aviso y su panel de
// configuración (/consent/consent.js, que también carga el blog), las tablas de la Política de
// cookies y los patrones que se borran al retirar el consentimiento.
//
// El inventario sale de una auditoría con Chrome sin perfil sobre teamcubation.com (2026-12-15,
// con todas las etiquetas de GTM-PS65VB9 activas). Si se agrega o se quita una herramienta, hay
// que actualizar esta lista y subir CONSENT_REVISION (src/consent/config.ts): el aviso vuelve a
// preguntar a todos.
import type { Locale } from "../i18n/config";

type Texto = Record<Locale, string>;
/** Mismo texto en los dos españoles (sin formas de tú ni de usted). */
const t = (es: string, en: string, pt: string): Texto => ({ es, "es-es": es, en, pt });

export type Categoria = "necessary" | "analytics" | "marketing";
export const CATEGORIAS: Categoria[] = ["necessary", "analytics", "marketing"];

export interface CookieInfo {
  /** Nombre o nombres (varias cookies de un mismo tercero van en una fila). */
  nombre: string;
  proveedor: string;
  /** Dominio donde se guarda: el del sitio (propia) o el del tercero. */
  dominio: string;
  almacen: "cookie" | "localStorage" | "sessionStorage";
  propia: boolean;
  duracion: Texto;
  finalidad: Texto;
}

const DIAS_400 = t("400 días", "400 days", "400 dias");
const ANIO = t("1 año", "1 year", "1 ano");
const DIA = t("1 día", "1 day", "1 dia");
const DIAS_90 = t("90 días", "90 days", "90 dias");
const SESION = t("Hasta cerrar la pestaña", "Until the tab is closed", "Até fechar a aba");
const HASTA_13 = t("Hasta 13 meses", "Up to 13 months", "Até 13 meses");
const SIN_VENCIMIENTO = t("Hasta que se borre", "Until deleted", "Até ser apagado");

export const cookies: Record<Categoria, CookieInfo[]> = {
  necessary: [
    {
      nombre: "tc_consent",
      proveedor: "Teamcubation",
      dominio: "teamcubation.com",
      almacen: "cookie",
      propia: true,
      duracion: ANIO,
      finalidad: t(
        "Guarda la elección sobre cookies para no volver a preguntarla en cada página.",
        "Stores the cookie choice so it isn't asked again on every page.",
        "Guarda a escolha sobre cookies para não perguntá-la de novo em cada página."
      ),
    },
    {
      nombre: "pll_language",
      proveedor: "Teamcubation (blog)",
      dominio: "teamcubation.com",
      almacen: "cookie",
      propia: true,
      duracion: ANIO,
      finalidad: t(
        "Recuerda el idioma del blog (español o inglés) para no volver a redirigir a la persona al de su navegador.",
        "Remembers the blog's language (Spanish or English) so the visitor isn't sent back to their browser's language.",
        "Lembra o idioma do blog (espanhol ou inglês) para não levar a pessoa de novo ao idioma do navegador."
      ),
    },
    {
      nombre: "lang-redirected",
      proveedor: "Teamcubation",
      dominio: "teamcubation.com",
      almacen: "sessionStorage",
      propia: true,
      duracion: SESION,
      finalidad: t(
        "Recuerda que ya se llevó a la persona al idioma de su navegador, para no repetirlo.",
        "Remembers that the visitor was already taken to their browser's language, so it isn't repeated.",
        "Lembra que a pessoa já foi levada ao idioma do navegador, para não repetir."
      ),
    },
  ],
  analytics: [
    {
      nombre: "_ga",
      proveedor: "Google (Google Analytics)",
      dominio: "teamcubation.com",
      almacen: "cookie",
      propia: true,
      duracion: DIAS_400,
      finalidad: t(
        "Identificador aleatorio para contar visitantes distintos.",
        "Random identifier used to count distinct visitors.",
        "Identificador aleatório para contar visitantes diferentes."
      ),
    },
    {
      nombre: "_ga_VVX5NJFK14",
      proveedor: "Google (Google Analytics)",
      dominio: "teamcubation.com",
      almacen: "cookie",
      propia: true,
      duracion: DIAS_400,
      finalidad: t(
        "Guarda el estado de la sesión para medir las visitas.",
        "Keeps the session state to measure visits.",
        "Guarda o estado da sessão para medir as visitas."
      ),
    },
    {
      nombre: "_clck",
      proveedor: "Microsoft (Clarity)",
      dominio: "teamcubation.com",
      almacen: "cookie",
      propia: true,
      duracion: ANIO,
      finalidad: t(
        "Identificador aleatorio de Clarity, que muestra mapas de calor y reproducciones anónimas de la navegación.",
        "Clarity's random identifier. Clarity shows heatmaps and anonymous replays of how the site is browsed.",
        "Identificador aleatório do Clarity, que mostra mapas de calor e reproduções anônimas da navegação."
      ),
    },
    {
      nombre: "_clsk",
      proveedor: "Microsoft (Clarity)",
      dominio: "teamcubation.com",
      almacen: "cookie",
      propia: true,
      duracion: DIA,
      finalidad: t(
        "Une las páginas vistas de una misma visita.",
        "Links the pages viewed in a single visit.",
        "Une as páginas vistas numa mesma visita."
      ),
    },
    {
      nombre: "_cltk",
      proveedor: "Microsoft (Clarity)",
      dominio: "teamcubation.com",
      almacen: "sessionStorage",
      propia: true,
      duracion: SESION,
      finalidad: t(
        "Dato de control de la sesión de Clarity.",
        "Clarity session control data.",
        "Dado de controle da sessão do Clarity."
      ),
    },
    {
      nombre: "MUID, CLID, ANONCHK, SM, MR, SRM_B",
      proveedor: "Microsoft",
      dominio: "clarity.ms, bing.com",
      almacen: "cookie",
      propia: false,
      duracion: HASTA_13,
      finalidad: t(
        "Cookies de Microsoft que Clarity usa para reconocer el navegador entre visitas.",
        "Microsoft cookies that Clarity uses to recognize the browser across visits.",
        "Cookies da Microsoft que o Clarity usa para reconhecer o navegador entre visitas."
      ),
    },
  ],
  marketing: [
    {
      nombre: "_fbp",
      proveedor: "Meta (píxel de Meta)",
      dominio: "teamcubation.com",
      almacen: "cookie",
      propia: true,
      duracion: DIAS_90,
      finalidad: t(
        "Identifica el navegador para medir los resultados de los anuncios de Meta y mostrarlos a quienes visitaron el sitio.",
        "Identifies the browser to measure the results of Meta ads and show them to people who visited the site.",
        "Identifica o navegador para medir os resultados dos anúncios da Meta e mostrá-los a quem visitou o site."
      ),
    },
    {
      nombre: "_fbc",
      proveedor: "Meta (píxel de Meta)",
      dominio: "teamcubation.com",
      almacen: "cookie",
      propia: true,
      duracion: DIAS_90,
      finalidad: t(
        "Guarda el clic en un anuncio de Meta cuando la visita llega desde uno.",
        "Stores the click on a Meta ad when the visit comes from one.",
        "Guarda o clique num anúncio da Meta quando a visita vem de um."
      ),
    },
    {
      nombre: "lastExternalReferrer, lastExternalReferrerTime",
      proveedor: "Meta (píxel de Meta)",
      dominio: "teamcubation.com",
      almacen: "localStorage",
      propia: true,
      duracion: SIN_VENCIMIENTO,
      finalidad: t(
        "Guarda desde qué sitio llegó la visita, para atribuir los anuncios.",
        "Stores which site the visit came from, to attribute ads.",
        "Guarda de qual site veio a visita, para atribuir os anúncios."
      ),
    },
    {
      nombre: "fr",
      proveedor: "Meta",
      dominio: "facebook.com",
      almacen: "cookie",
      propia: false,
      duracion: DIAS_90,
      finalidad: t(
        "Cookie de Meta para mostrar y medir anuncios.",
        "Meta cookie used to show and measure ads.",
        "Cookie da Meta para mostrar e medir anúncios."
      ),
    },
    {
      nombre: "_lfa",
      proveedor: "Dealfront (Leadfeeder)",
      dominio: "teamcubation.com",
      almacen: "cookie",
      propia: true,
      duracion: ANIO,
      finalidad: t(
        "Identificador aleatorio que une las visitas de un navegador, para mostrarnos qué empresa visita el sitio (a partir de la dirección IP) y qué páginas ve.",
        "Random identifier that links a browser's visits, so Leadfeeder can show us which company is visiting the site (from the IP address) and which pages it views.",
        "Identificador aleatório que une as visitas de um navegador, para nos mostrar qual empresa visita o site (a partir do endereço IP) e quais páginas vê."
      ),
    },
    {
      nombre: "_lfa, _lfa_expiry",
      proveedor: "Dealfront (Leadfeeder)",
      dominio: "teamcubation.com",
      almacen: "localStorage",
      propia: true,
      duracion: ANIO,
      finalidad: t(
        "Copia del identificador anterior y su vencimiento.",
        "Copy of the identifier above and its expiry date.",
        "Cópia do identificador acima e seu vencimento."
      ),
    },
  ],
};

/** Lo que se borra al retirar el consentimiento de una categoría (solo lo propio: el sitio no puede
 *  borrar cookies de otros dominios). Las expresiones se pasan como texto al script del aviso. */
export const borrarAlRetirar: Record<Exclude<Categoria, "necessary">, { cookies: string[]; local: string[]; session: string[] }> = {
  analytics: { cookies: ["^_ga($|_)", "^_cl(ck|sk)$"], local: [], session: ["^_cltk$"] },
  marketing: { cookies: ["^_fb[pc]$", "^_lfa"], local: ["^lastExternalReferrer", "^_lfa"], session: [] },
};

export interface TextosAviso {
  /** Enlace del pie que abre el panel (también lo usa la Política de cookies). */
  configurar: string;
  aviso: { titulo: string; texto: string; aceptar: string; rechazar: string; configurar: string };
  /** Texto del aviso fuera de Europa, donde analítica y marketing ya están activas (opt-out). */
  avisoFuera: string;
  panel: {
    titulo: string;
    intro: string;
    /** Introducción del panel fuera de Europa. */
    introFuera: string;
    aceptar: string;
    rechazar: string;
    guardar: string;
    cerrar: string;
    categorias: Record<Categoria, { titulo: string; texto: string }>;
    columnas: { nombre: string; proveedor: string; finalidad: string; duracion: string };
    masInfo: { titulo: string; texto: string };
  };
  politica: string;
}

/** Textos del aviso por idioma. El aviso los toma del idioma de la página (en el blog, ES o EN).
 *  `{politica}` se reemplaza por el enlace a la Política de cookies del idioma. */
export const textosAviso: Record<Locale, TextosAviso> = {
  es: {
    configurar: "Configurar cookies",
    aviso: {
      titulo: "Usamos cookies",
      texto:
        "Teamcubation y terceros (Google, Microsoft, Meta y Dealfront) usamos cookies para medir el uso del sitio y, con fines de marketing, para mostrarle anuncios e identificar a las empresas que nos visitan. Solo se activan si usted las acepta. Puede elegir por tipo en «Configurar» y cambiar su decisión cuando quiera desde «Configurar cookies», al pie de cada página. Más información en la {politica}.",
      aceptar: "Aceptar todas",
      rechazar: "Rechazar todas",
      configurar: "Configurar",
    },
    avisoFuera:
      "Teamcubation y terceros (Google, Microsoft, Meta y Dealfront) usamos cookies para medir el uso del sitio y, con fines de marketing, para mostrarle anuncios e identificar a las empresas que nos visitan. Están activas: puede rechazarlas o elegir por tipo en «Configurar», y cambiar su decisión cuando quiera desde «Configurar cookies», al pie de cada página. Más información en la {politica}.",
    panel: {
      titulo: "Configuración de cookies",
      intro:
        "Elija qué tipos de cookies acepta. Las necesarias están siempre activas; las demás solo se activan si las acepta, y puede cambiar su elección cuando quiera.",
      introFuera:
        "Elija qué tipos de cookies acepta. Las necesarias están siempre activas; las demás están activas mientras no las rechace, y puede cambiar su elección cuando quiera.",
      aceptar: "Aceptar todas",
      rechazar: "Rechazar todas",
      guardar: "Guardar selección",
      cerrar: "Cerrar",
      categorias: {
        necessary: {
          titulo: "Necesarias",
          texto: "Hacen funcionar el sitio y guardan su elección sobre cookies. No necesitan consentimiento.",
        },
        analytics: {
          titulo: "Analíticas",
          texto:
            "Google Analytics y Microsoft Clarity nos dicen cuántas personas visitan el sitio, qué páginas leen y cómo navegan, con mapas de calor y reproducciones anónimas de la navegación.",
        },
        marketing: {
          titulo: "Marketing",
          texto:
            "El píxel de Meta mide los resultados de nuestros anuncios en Facebook e Instagram y nos permite mostrarlos a quienes visitaron el sitio. Leadfeeder (Dealfront) nos muestra qué empresa visita el sitio a partir de la dirección IP, sin identificar a la persona.",
        },
      },
      columnas: { nombre: "Nombre", proveedor: "Proveedor", finalidad: "Finalidad", duracion: "Duración" },
      masInfo: {
        titulo: "Más información",
        texto: "Los detalles de cada cookie, sus responsables y sus plazos están en la {politica}. Para cualquier consulta: info@teamcubation.com.",
      },
    },
    politica: "Política de Cookies",
  },
  "es-es": {
    configurar: "Configurar cookies",
    aviso: {
      titulo: "Usamos cookies",
      texto:
        "En Teamcubation, junto con terceros (Google, Microsoft, Meta y Dealfront), usamos cookies para medir el uso del sitio y, con fines de marketing, para mostrarte anuncios e identificar a las empresas que nos visitan. Solo se activan si las aceptas. Puedes elegir por tipo en «Configurar» y cambiar tu decisión cuando quieras desde «Configurar cookies», al pie de cada página. Más información en la {politica}.",
      aceptar: "Aceptar todas",
      rechazar: "Rechazar todas",
      configurar: "Configurar",
    },
    avisoFuera:
      "En Teamcubation, junto con terceros (Google, Microsoft, Meta y Dealfront), usamos cookies para medir el uso del sitio y, con fines de marketing, para mostrarte anuncios e identificar a las empresas que nos visitan. Están activas: puedes rechazarlas o elegir por tipo en «Configurar», y cambiar tu decisión cuando quieras desde «Configurar cookies», al pie de cada página. Más información en la {politica}.",
    panel: {
      titulo: "Configuración de cookies",
      intro:
        "Elige qué tipos de cookies aceptas. Las necesarias están siempre activas; las demás solo se activan si las aceptas, y puedes cambiar tu elección cuando quieras.",
      introFuera:
        "Elige qué tipos de cookies aceptas. Las necesarias están siempre activas; las demás están activas mientras no las rechaces, y puedes cambiar tu elección cuando quieras.",
      aceptar: "Aceptar todas",
      rechazar: "Rechazar todas",
      guardar: "Guardar selección",
      cerrar: "Cerrar",
      categorias: {
        necessary: {
          titulo: "Necesarias",
          texto: "Hacen funcionar el sitio y guardan tu elección sobre cookies. No necesitan consentimiento.",
        },
        analytics: {
          titulo: "Analíticas",
          texto:
            "Google Analytics y Microsoft Clarity nos dicen cuántas personas visitan el sitio, qué páginas leen y cómo navegan, con mapas de calor y reproducciones anónimas de la navegación.",
        },
        marketing: {
          titulo: "Marketing",
          texto:
            "El píxel de Meta mide los resultados de nuestros anuncios en Facebook e Instagram y nos permite mostrarlos a quienes han visitado el sitio. Leadfeeder (Dealfront) nos muestra qué empresa visita el sitio a partir de la dirección IP, sin identificar a la persona.",
        },
      },
      columnas: { nombre: "Nombre", proveedor: "Proveedor", finalidad: "Finalidad", duracion: "Duración" },
      masInfo: {
        titulo: "Más información",
        texto: "Los detalles de cada cookie, sus responsables y sus plazos están en la {politica}. Para cualquier pregunta: info@teamcubation.com.",
      },
    },
    politica: "Política de cookies",
  },
  en: {
    configurar: "Cookie settings",
    aviso: {
      titulo: "We use cookies",
      texto:
        "Teamcubation and third parties (Google, Microsoft, Meta and Dealfront) use cookies to measure how the site is used and, for marketing, to show you ads and identify the companies that visit us. They only turn on if you accept them. You can choose by type under “Settings” and change your mind at any time from “Cookie settings” at the bottom of every page. More in our {politica}.",
      aceptar: "Accept all",
      rechazar: "Reject all",
      configurar: "Settings",
    },
    avisoFuera:
      "Teamcubation and third parties (Google, Microsoft, Meta and Dealfront) use cookies to measure how the site is used and, for marketing, to show you ads and identify the companies that visit us. They’re on: you can reject them or choose by type under “Settings”, and change your mind at any time from “Cookie settings” at the bottom of every page. More in our {politica}.",
    panel: {
      titulo: "Cookie settings",
      intro:
        "Choose which types of cookies you accept. Necessary cookies are always on; the others only turn on if you accept them, and you can change your choice at any time.",
      introFuera:
        "Choose which types of cookies you accept. Necessary cookies are always on; the others stay on unless you reject them, and you can change your choice at any time.",
      aceptar: "Accept all",
      rechazar: "Reject all",
      guardar: "Save choices",
      cerrar: "Close",
      categorias: {
        necessary: {
          titulo: "Necessary",
          texto: "They make the site work and store your cookie choice. They don't need consent.",
        },
        analytics: {
          titulo: "Analytics",
          texto:
            "Google Analytics and Microsoft Clarity tell us how many people visit the site, which pages they read and how they browse, with heatmaps and anonymous replays of visits.",
        },
        marketing: {
          titulo: "Marketing",
          texto:
            "The Meta pixel measures the results of our Facebook and Instagram ads and lets us show them to people who visited the site. Leadfeeder (Dealfront) shows us which company is visiting the site, based on the IP address, without identifying the person.",
        },
      },
      columnas: { nombre: "Name", proveedor: "Provider", finalidad: "Purpose", duracion: "Duration" },
      masInfo: {
        titulo: "More information",
        texto: "Details of each cookie, who is responsible for it and how long it lasts are in our {politica}. Questions: info@teamcubation.com.",
      },
    },
    politica: "Cookie Policy",
  },
  pt: {
    configurar: "Configurar cookies",
    aviso: {
      titulo: "Usamos cookies",
      texto:
        "A Teamcubation e terceiros (Google, Microsoft, Meta e Dealfront) usam cookies para medir o uso do site e, para fins de marketing, mostrar anúncios a você e identificar as empresas que nos visitam. Eles só são ativados se você aceitar. Você pode escolher por tipo em “Configurar” e mudar sua decisão quando quiser em “Configurar cookies”, no rodapé de cada página. Mais informações na {politica}.",
      aceptar: "Aceitar todos",
      rechazar: "Rejeitar todos",
      configurar: "Configurar",
    },
    avisoFuera:
      "A Teamcubation e terceiros (Google, Microsoft, Meta e Dealfront) usam cookies para medir o uso do site e, para fins de marketing, mostrar anúncios a você e identificar as empresas que nos visitam. Eles estão ativos: você pode rejeitá-los ou escolher por tipo em “Configurar”, e mudar sua decisão quando quiser em “Configurar cookies”, no rodapé de cada página. Mais informações na {politica}.",
    panel: {
      titulo: "Configuração de cookies",
      intro:
        "Escolha quais tipos de cookies você aceita. Os necessários estão sempre ativos; os demais só são ativados se você aceitar, e você pode mudar sua escolha quando quiser.",
      introFuera:
        "Escolha quais tipos de cookies você aceita. Os necessários estão sempre ativos; os demais ficam ativos enquanto você não os rejeitar, e você pode mudar sua escolha quando quiser.",
      aceptar: "Aceitar todos",
      rechazar: "Rejeitar todos",
      guardar: "Salvar escolha",
      cerrar: "Fechar",
      categorias: {
        necessary: {
          titulo: "Necessários",
          texto: "Fazem o site funcionar e guardam sua escolha sobre cookies. Não precisam de consentimento.",
        },
        analytics: {
          titulo: "Analíticos",
          texto:
            "O Google Analytics e o Microsoft Clarity nos dizem quantas pessoas visitam o site, quais páginas leem e como navegam, com mapas de calor e reproduções anônimas da navegação.",
        },
        marketing: {
          titulo: "Marketing",
          texto:
            "O pixel da Meta mede os resultados dos nossos anúncios no Facebook e no Instagram e nos permite mostrá-los a quem visitou o site. O Leadfeeder (Dealfront) nos mostra qual empresa visita o site a partir do endereço IP, sem identificar a pessoa.",
        },
      },
      columnas: { nombre: "Nome", proveedor: "Fornecedor", finalidad: "Finalidade", duracion: "Duração" },
      masInfo: {
        titulo: "Mais informações",
        texto: "Os detalhes de cada cookie, seus responsáveis e prazos estão na {politica}. Dúvidas: info@teamcubation.com.",
      },
    },
    politica: "Política de Cookies",
  },
};
