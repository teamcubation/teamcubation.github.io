// Textos legales: Política de privacidad, Política de cookies y Aviso legal (RGPD, LSOPDGDD, LSSI),
// por idioma. Los dos españoles comparten el texto: está escrito en tercera persona (sin tú ni usted),
// así que vale para Latinoamérica y para España; solo cambian los enlaces, que quedan dentro de cada
// versión. Las tablas de la Política de cookies salen del inventario de src/content/cookies.ts.
//
// Redactados el 2026-12-15 para el inicio de la actividad en España, sin revisión de un abogado (por
// decisión de Teamcubation). Si cambia la fecha, actualizar ACTUALIZADO.
import type { Locale } from "../i18n/config";
import { ruta } from "../i18n/routes";
import { cookies, textosAviso, type Categoria } from "./cookies";

export const ACTUALIZADO = "2026-12-15";

/** Datos de las dos sociedades (también los usa el aviso del formulario de contacto). */
export const ENTIDADES = {
  espana: {
    nombre: "Teamcubation España SL",
    nif: "B25872227",
    domicilio: "Calle de Hermosilla 48, 1.º derecha, 28001 Madrid",
    euid: "ES28065.082429745",
    irus: "1000464292785",
  },
  argentina: {
    nombre: "TQ Desarrolladores S.A.S.",
    domicilio: "Deán Funes 163, piso 2, depto. 13, Córdoba",
  },
  email: "info@teamcubation.com",
};

export interface DocLegal {
  seoTitle: string;
  seoDesc: string;
  h1: string;
  /** "Última actualización: …" */
  fecha: string;
  html: string;
}

const E = ENTIDADES;
const mail = `<a href="mailto:${E.email}">${E.email}</a>`;
const ext = (href: string, texto: string) => `<a href="${href}" target="_blank" rel="noopener noreferrer">${texto}</a>`;

const FECHA: Record<Locale, string> = {
  es: "Última actualización: 15 de diciembre de 2026",
  "es-es": "Última actualización: 15 de diciembre de 2026",
  en: "Last updated: December 15, 2026",
  pt: "Última atualização: 15 de dezembro de 2026",
};

// ---------------------------------------------------------------------------------------------
// Tablas de cookies

const TABLA: Record<Locale, { tipo: string; propia: string; tercero: string; almacen: Record<string, string> }> = {
  es: { tipo: "Tipo", propia: "Propia", tercero: "De terceros", almacen: { cookie: "cookie", localStorage: "localStorage", sessionStorage: "sessionStorage" } },
  "es-es": { tipo: "Tipo", propia: "Propia", tercero: "De terceros", almacen: { cookie: "cookie", localStorage: "localStorage", sessionStorage: "sessionStorage" } },
  en: { tipo: "Type", propia: "First-party", tercero: "Third-party", almacen: { cookie: "cookie", localStorage: "localStorage", sessionStorage: "sessionStorage" } },
  pt: { tipo: "Tipo", propia: "Próprio", tercero: "De terceiros", almacen: { cookie: "cookie", localStorage: "localStorage", sessionStorage: "sessionStorage" } },
};

function tablaCookies(cat: Categoria, l: Locale): string {
  const c = textosAviso[l].panel.columnas;
  const tb = TABLA[l];
  const filas = cookies[cat]
    .map(
      (k) =>
        `<tr><td><code>${k.nombre.replace(/, /g, "</code>, <code>")}</code></td><td>${k.proveedor}</td>` +
        `<td>${k.propia ? tb.propia : `${tb.tercero} (${k.dominio})`}, ${tb.almacen[k.almacen]}</td>` +
        `<td>${k.finalidad[l]}</td><td>${k.duracion[l]}</td></tr>`
    )
    .join("");
  return (
    `<div class="legal-tabla" role="region" aria-label="${textosAviso[l].panel.categorias[cat].titulo}" tabindex="0"><table>` +
    `<thead><tr><th>${c.nombre}</th><th>${c.proveedor}</th><th>${tb.tipo}</th><th>${c.finalidad}</th><th>${c.duracion}</th></tr></thead>` +
    `<tbody>${filas}</tbody></table></div>`
  );
}

const boton = (l: Locale) =>
  `<p><button type="button" class="legal-boton" data-cc="show-preferencesModal">${textosAviso[l].configurar}</button></p>`;

const NAVEGADORES = (l: Locale, nombre = "Google Chrome") =>
  `<ul>
<li>${ext(`https://support.google.com/chrome/answer/95647?hl=${l === "pt" ? "pt-BR" : l === "en" ? "en" : "es"}`, nombre)}</li>
<li>${ext("https://support.mozilla.org/kb/clear-cookies-and-site-data-firefox", "Mozilla Firefox")}</li>
<li>${ext("https://support.apple.com/guide/safari/sfri11471/mac", "Safari")}</li>
<li>${ext("https://support.microsoft.com/microsoft-edge/63947406-40ac-c3b8-57b9-2a946a29ae09", "Microsoft Edge")}</li>
</ul>`;

// ---------------------------------------------------------------------------------------------
// Español (Latinoamérica y España)

function privacidadEs(l: "es" | "es-es"): DocLegal {
  const cookiesHref = ruta("cookies", l);
  const configurar = textosAviso[l].configurar;
  return {
    seoTitle: "Política de privacidad | Teamcubation",
    seoDesc: "Cómo trata Teamcubation los datos personales de quienes visitan su sitio, le escriben o se suscriben a su newsletter, y cómo ejercer los derechos de protección de datos.",
    h1: "Política de privacidad",
    fecha: FECHA[l],
    html: `
<p>Esta política explica cómo Teamcubation trata los datos personales de quienes visitan teamcubation.com (incluido su blog), le escriben o se suscriben a su newsletter, y qué derechos tienen sobre esos datos.</p>

<h2><span class="sec-num">1.</span>Quién es responsable de los datos</h2>
<p>Teamcubation opera a través de dos sociedades del mismo grupo:</p>
<ul>
<li><strong>${E.espana.nombre}</strong>, NIF ${E.espana.nif}, con domicilio en ${E.espana.domicilio} (España). Es la responsable de los datos de las personas que están en el Espacio Económico Europeo (EEE) o que contactan con Teamcubation por servicios en Europa.</li>
<li><strong>${E.argentina.nombre}</strong>, con domicilio en ${E.argentina.domicilio} (Argentina). Es la responsable de los datos del resto de las personas.</li>
</ul>
<p>Las dos comparten el sitio, el correo y las herramientas que se describen aquí, y se comunican entre sí los datos necesarios para atender cada consulta. Para cualquier pregunta sobre privacidad, o para ejercer los derechos del apartado 5, hay un único contacto: ${mail}. Teamcubation no tiene un delegado de protección de datos porque su actividad no lo exige.</p>

<h2><span class="sec-num">2.</span>Qué datos se tratan y para qué</h2>
<h3>Formulario de contacto y correo electrónico</h3>
<p><strong>Datos:</strong> el perfil elegido, el nombre, el correo electrónico, el teléfono (opcional), el mensaje, el idioma de la página y, si se llega desde la página de un programa, ese programa. Para detectar envíos automáticos también se registran la dirección IP, el navegador, el tiempo que la página estuvo abierta y un campo oculto que solo completan los programas de spam. Lo mismo vale para los correos que llegan directamente a las direcciones de Teamcubation.</p>
<p><strong>Finalidad:</strong> responder la consulta y, si corresponde, preparar una propuesta y hacer su seguimiento.</p>
<p><strong>Base legal:</strong> la aplicación de medidas precontractuales a petición de la persona interesada (art. 6.1.b del RGPD) y el interés legítimo de Teamcubation en atender las consultas que recibe y en proteger el formulario del spam (art. 6.1.f del RGPD).</p>
<p><strong>Plazo:</strong> mientras se gestiona la consulta y, si no da lugar a una relación comercial, hasta dos años después del último contacto. Si se firma un contrato, durante la relación y los plazos legales posteriores.</p>

<h3>Reunión elegida en la agenda</h3>
<p>El botón para elegir día y hora de la página de contacto abre la página de citas de Google Calendar. Google trata los datos de la reserva (nombre, correo electrónico y lo que se escriba) según su propia política de privacidad, y Teamcubation los recibe para hacer la reunión. Base legal y plazo: los mismos del formulario.</p>

<h3>Newsletter del blog</h3>
<p><strong>Datos:</strong> el correo electrónico.</p>
<p><strong>Finalidad:</strong> enviar el newsletter mensual de Teamcubation sobre adopción de IA, automatización y desarrollo de equipos.</p>
<p><strong>Base legal:</strong> el consentimiento (art. 6.1.a del RGPD), que se da al suscribirse y se puede retirar en cualquier momento con el enlace de baja de cada envío o escribiendo a ${mail}.</p>
<p><strong>Plazo:</strong> hasta la baja.</p>

<h3>Cookies y tecnologías similares</h3>
<p>El sitio usa herramientas de analítica (Google Analytics y Microsoft Clarity) y de marketing (el píxel de Meta y Leadfeeder, de Dealfront). En el Espacio Económico Europeo, el Reino Unido y Suiza solo se activan con consentimiento previo; en el resto del mundo se activan al entrar, y el aviso de cookies permite rechazarlas. La región se deduce de la dirección IP de la visita, sin guardarla. Qué hace cada una, qué datos recoge y cuánto dura está en la <a href="${cookiesHref}">Política de cookies</a>. Leadfeeder deduce la empresa a la que pertenece la dirección IP de la visita y muestra qué páginas vio; no identifica a la persona que navega.</p>
<p><strong>Base legal:</strong> en Europa, el consentimiento (art. 6.1.a del RGPD y art. 22.2 de la Ley 34/2002, LSSI); en el resto del mundo, el interés legítimo de ${E.argentina.nombre} en medir el uso del sitio y dar a conocer sus servicios. En los dos casos se pueden rechazar o retirar en cualquier momento desde «${configurar}», al pie de cada página.</p>

<h3>Registros técnicos y seguridad</h3>
<p>Los servidores del sitio, del blog y del formulario registran datos técnicos de cada solicitud (dirección IP, fecha y hora, página pedida y navegador) para funcionar y protegerse de abusos. <strong>Base legal:</strong> el interés legítimo en la seguridad del servicio (art. 6.1.f del RGPD). <strong>Plazo:</strong> hasta 30 días, salvo que hagan falta para investigar un incidente.</p>

<p>Teamcubation no toma decisiones automatizadas con efectos jurídicos sobre las personas ni elabora perfiles con ese fin.</p>

<h2><span class="sec-num">3.</span>A quién se comunican los datos</h2>
<p>Teamcubation no vende datos personales. Solo los comunica:</p>
<ul>
<li>entre las dos sociedades del grupo del apartado 1, para atender cada consulta;</li>
<li>a los proveedores que los tratan por cuenta de Teamcubation (encargados del tratamiento), con contrato y solo para prestar su servicio: Amazon Web Services (alojamiento del formulario y del blog), GitHub (alojamiento del sitio), Google (correo electrónico, agenda y Google Analytics), Microsoft (Clarity), Dealfront (Leadfeeder) y el servicio de envío del newsletter;</li>
<li>a Meta Platforms Ireland, si se aceptan las cookies de marketing: Meta es corresponsable, junto con Teamcubation, de la recogida y la transmisión de los datos del píxel, y responsable de lo que hace con ellos después (${ext("https://www.facebook.com/privacy/policy/", "política de privacidad de Meta")});</li>
<li>a autoridades, tribunales y administraciones públicas cuando una ley lo exija.</li>
</ul>

<h2><span class="sec-num">4.</span>Transferencias internacionales</h2>
<p>Algunos de esos destinatarios están fuera del EEE:</p>
<ul>
<li><strong>Argentina</strong>, donde trabaja parte del equipo de Teamcubation y tiene su sede ${E.argentina.nombre}. La Comisión Europea reconoce que Argentina ofrece un nivel de protección adecuado (Decisión 2003/490/CE, confirmada en su revisión de enero de 2024).</li>
<li><strong>Estados Unidos</strong>, donde Amazon, GitHub, Google, Microsoft y Meta pueden tratar datos. Esas empresas están adheridas al Marco de Privacidad de Datos UE-EE. UU. (Data Privacy Framework), que la Comisión Europea reconoció como adecuado el 10 de julio de 2023, y sus contratos incluyen además las cláusulas contractuales tipo de la Comisión.</li>
</ul>

<h2><span class="sec-num">5.</span>Derechos</h2>
<p>Cualquier persona puede pedir el acceso a sus datos, su rectificación o su supresión, la limitación del tratamiento y la portabilidad, y oponerse a los tratamientos basados en el interés legítimo. Cuando un tratamiento se basa en el consentimiento, se puede retirar en cualquier momento sin que eso afecte a lo hecho antes: las cookies, desde «${configurar}»; el newsletter, con el enlace de baja de cada envío.</p>
<p>Para ejercer estos derechos basta con escribir a ${mail} indicando qué se pide. Si hace falta confirmar la identidad, se pedirá lo mínimo necesario. La respuesta llega en el plazo de un mes, que el RGPD permite prorrogar dos meses más en casos complejos.</p>
<p>Quien considere que no se atendieron bien sus derechos puede presentar una reclamación ante la <strong>Agencia Española de Protección de Datos</strong> (${ext("https://www.aepd.es/", "www.aepd.es")}, Calle de Jorge Juan 6, 28001 Madrid) o ante la autoridad de protección de datos de su país.</p>
<p><strong>Argentina.</strong> El titular de los datos personales tiene la facultad de ejercer el derecho de acceso a ellos en forma gratuita a intervalos no inferiores a seis meses, salvo que se acredite un interés legítimo al efecto conforme a lo establecido en el artículo 14, inciso 3, de la Ley 25.326. La Agencia de Acceso a la Información Pública, órgano de control de la Ley 25.326, tiene la atribución de atender las denuncias y reclamos que interpongan quienes resulten afectados en sus derechos por incumplimiento de las normas vigentes en materia de protección de datos personales (${ext("https://www.argentina.gob.ar/aaip", "www.argentina.gob.ar/aaip")}).</p>
<p><strong>Brasil.</strong> Los derechos del artículo 18 de la Ley 13.709/2018 (LGPD) se ejercen por el mismo canal, y se puede reclamar ante la Autoridad Nacional de Protección de Datos (${ext("https://www.gov.br/anpd/", "www.gov.br/anpd")}).</p>

<h2><span class="sec-num">6.</span>Seguridad</h2>
<p>Teamcubation aplica medidas técnicas y organizativas proporcionales al riesgo: conexiones cifradas (HTTPS), acceso a los datos limitado a las personas que los necesitan para su trabajo y proveedores que ofrecen garantías de seguridad.</p>

<h2><span class="sec-num">7.</span>Menores</h2>
<p>El sitio está dirigido a empresas y profesionales. Teamcubation no recoge a sabiendas datos de menores de 14 años y, si detecta que los recibió, los borra.</p>

<h2><span class="sec-num">8.</span>Cambios en esta política</h2>
<p>Si esta política cambia, se publicará aquí la nueva versión con su fecha. Si el cambio afecta a las cookies, el aviso de cookies volverá a pedir la elección.</p>
`,
  };
}

function cookiesEs(l: "es" | "es-es"): DocLegal {
  const tx = textosAviso[l];
  const cat = tx.panel.categorias;
  return {
    seoTitle: "Política de cookies | Teamcubation",
    seoDesc: "Qué cookies usa el sitio de Teamcubation, para qué sirven, quién las gestiona y cómo aceptarlas, rechazarlas o cambiar la elección.",
    h1: "Política de cookies",
    fecha: FECHA[l],
    html: `
<p>Esta política explica qué cookies y tecnologías similares usa teamcubation.com (incluido su blog), para qué sirven y cómo aceptarlas, rechazarlas o cambiar la elección.</p>

<h2><span class="sec-num">1.</span>Qué son las cookies</h2>
<p>Las cookies son pequeños archivos que un sitio guarda en el navegador para recordar información entre una página y otra, o entre una visita y la siguiente. Esta política cubre también tecnologías parecidas: el almacenamiento del navegador (localStorage y sessionStorage) y los píxeles, pequeñas imágenes o scripts que avisan a un tercero de que se vio una página.</p>
<p>Las cookies <strong>propias</strong> se guardan con el dominio teamcubation.com, aunque las lea un proveedor. Las <strong>de terceros</strong> las guarda y gestiona otra empresa, con su propio dominio.</p>

<h2><span class="sec-num">2.</span>Quién las usa</h2>
<p>El sitio es de Teamcubation (los datos están en el <a href="${ruta("avisoLegal", l)}">Aviso legal</a>). Algunas herramientas son de terceros: Google, Microsoft, Meta y Dealfront. El tratamiento de los datos personales se explica en la <a href="${ruta("privacidad", l)}">Política de privacidad</a>.</p>

<h2><span class="sec-num">3.</span>Cómo aceptarlas, rechazarlas o cambiar la elección</h2>
<p>En el Espacio Económico Europeo, el Reino Unido y Suiza, un aviso en la primera visita permite aceptarlas todas, rechazarlas todas o elegir por tipo, y hasta que se elige solo funcionan las necesarias: no se carga ninguna herramienta de analítica ni de marketing. En el resto del mundo, las de analítica y marketing se activan al entrar y el mismo aviso permite rechazarlas o elegir por tipo. La región se deduce de la dirección IP de la visita, sin guardarla; si no se puede saber, se aplica la regla de Europa. La elección se guarda un año y después se vuelve a preguntar; también se vuelve a preguntar si cambian las cookies que usa el sitio.</p>
<p>La elección se puede cambiar en cualquier momento con este botón o desde «${tx.configurar}», al pie de cada página. Al retirar el consentimiento, el sitio borra sus cookies propias de esa categoría; las de terceros se borran desde el navegador.</p>
${boton(l)}

<h2><span class="sec-num">4.</span>Cookies que usa el sitio</h2>
<h3>${cat.necessary.titulo}</h3>
<p>${cat.necessary.texto}</p>
${tablaCookies("necessary", l)}
<h3>${cat.analytics.titulo}</h3>
<p>${cat.analytics.texto} En Europa solo se activan con consentimiento; en el resto del mundo, mientras no se rechacen.</p>
${tablaCookies("analytics", l)}
<h3>${cat.marketing.titulo}</h3>
<p>${cat.marketing.texto} En Europa solo se activan con consentimiento; en el resto del mundo, mientras no se rechacen.</p>
${tablaCookies("marketing", l)}
<p>Las duraciones son las máximas: borrar las cookies del navegador las elimina antes.</p>

<h2><span class="sec-num">5.</span>Transferencias internacionales</h2>
<p>Google, Microsoft y Meta pueden tratar los datos de estas herramientas en Estados Unidos, al amparo del Marco de Privacidad de Datos UE-EE. UU. Los detalles están en la <a href="${ruta("privacidad", l)}">Política de privacidad</a>.</p>

<h2><span class="sec-num">6.</span>Cómo gestionarlas desde el navegador</h2>
<p>Además del panel del sitio, todos los navegadores permiten ver, bloquear y borrar cookies:</p>
${NAVEGADORES(l)}
<p>Si se bloquean todas las cookies, el sitio no puede recordar la elección y el aviso aparece en cada visita.</p>

<h2><span class="sec-num">7.</span>Contacto</h2>
<p>Para cualquier pregunta sobre esta política: ${mail}.</p>
`,
  };
}

function avisoLegalEs(l: "es" | "es-es"): DocLegal {
  return {
    seoTitle: "Aviso legal | Teamcubation",
    seoDesc: "Datos del titular del sitio de Teamcubation (Teamcubation España SL) y condiciones de uso.",
    h1: "Aviso legal",
    fecha: FECHA[l],
    html: `
<h2><span class="sec-num">1.</span>Titular del sitio</h2>
<p>En cumplimiento del artículo 10 de la Ley 34/2002, de 11 de julio, de servicios de la sociedad de la información y de comercio electrónico (LSSI), estos son los datos del titular de teamcubation.com:</p>
<ul>
<li><strong>Denominación social:</strong> ${E.espana.nombre}</li>
<li><strong>NIF:</strong> ${E.espana.nif}</li>
<li><strong>Domicilio social:</strong> ${E.espana.domicilio} (España)</li>
<li><strong>Datos registrales:</strong> inscrita en el Registro Mercantil de Madrid; EUID ${E.espana.euid}, IRUS ${E.espana.irus}</li>
<li><strong>Correo electrónico:</strong> ${mail}</li>
</ul>
<p>El sitio lo comparte con ${E.argentina.nombre} (${E.argentina.domicilio}, Argentina), sociedad del mismo grupo que presta los servicios de Teamcubation fuera de Europa.</p>

<h2><span class="sec-num">2.</span>Objeto</h2>
<p>teamcubation.com presenta a Teamcubation, sus programas y servicios, su metodología y su plataforma Teamboarding, e incluye un blog. Los servicios se contratan mediante una propuesta y un contrato aparte: el sitio no vende en línea. El uso de Teamboarding se rige por sus <a href="/terms/">Términos y condiciones</a>.</p>

<h2><span class="sec-num">3.</span>Condiciones de uso</h2>
<p>Quien usa el sitio se compromete a hacerlo de buena fe y conforme a la ley y a este aviso: sin dañar el sitio ni sus sistemas, sin introducir programas maliciosos y sin usar el formulario de contacto para enviar comunicaciones no solicitadas.</p>

<h2><span class="sec-num">4.</span>Propiedad intelectual e industrial</h2>
<p>Los textos, imágenes, ilustraciones, diseño, código, logotipos y marcas del sitio (entre ellas, Teamcubation y Teamboarding) pertenecen a Teamcubation o a terceros que autorizaron su uso. Se pueden ver, imprimir y enlazar para uso personal o profesional sin fines comerciales; cualquier otra reproducción, distribución, comunicación pública o transformación necesita autorización previa por escrito. Los nombres y logotipos de clientes y medios se muestran con fines informativos y pertenecen a sus titulares.</p>

<h2><span class="sec-num">5.</span>Responsabilidad</h2>
<p>Teamcubation procura que la información del sitio sea correcta y esté al día, pero no garantiza la ausencia de errores ni que el sitio esté disponible sin interrupciones. Salvo en los casos en que la ley no permita limitarla, no responde de los daños que puedan derivarse de esas interrupciones ni del uso de la información del sitio.</p>

<h2><span class="sec-num">6.</span>Enlaces</h2>
<p>El sitio enlaza a páginas de terceros, como notas de prensa y redes sociales. Teamcubation no controla esas páginas ni responde de sus contenidos ni de sus políticas de privacidad. Si se le comunica que un enlace lleva a un contenido ilícito, lo retirará.</p>

<h2><span class="sec-num">7.</span>Privacidad y cookies</h2>
<p>El tratamiento de datos personales se explica en la <a href="${ruta("privacidad", l)}">Política de privacidad</a>, y el uso de cookies, en la <a href="${ruta("cookies", l)}">Política de cookies</a>.</p>

<h2><span class="sec-num">8.</span>Ley aplicable y jurisdicción</h2>
<p>Este aviso se rige por la legislación española. Para cualquier controversia, las partes se someten a los juzgados y tribunales de la ciudad de Madrid, salvo que la ley establezca otro fuero, como el del domicilio de un consumidor.</p>
`,
  };
}

// ---------------------------------------------------------------------------------------------
// English

const privacidadEn: DocLegal = {
  seoTitle: "Privacy Policy | Teamcubation",
  seoDesc: "How Teamcubation handles the personal data of people who visit its website, write to it or subscribe to its newsletter, and how to exercise data protection rights.",
  h1: "Privacy Policy",
  fecha: FECHA.en,
  html: `
<p>This policy explains how Teamcubation handles the personal data of people who visit teamcubation.com (including its blog), write to it or subscribe to its newsletter, and what rights they have over that data.</p>

<h2><span class="sec-num">1.</span>Who is responsible for the data</h2>
<p>Teamcubation operates through two companies of the same group:</p>
<ul>
<li><strong>${E.espana.nombre}</strong>, tax ID (NIF) ${E.espana.nif}, registered at ${E.espana.domicilio} (Spain). It is the controller for the data of people in the European Economic Area (EEA) or who contact Teamcubation about services in Europe.</li>
<li><strong>${E.argentina.nombre}</strong>, registered at ${E.argentina.domicilio} (Argentina). It is the controller for everyone else's data.</li>
</ul>
<p>Both share the website, email and tools described here, and pass each other the data needed to handle each inquiry. For any privacy question, or to exercise the rights in section 5, there is a single contact: ${mail}. Teamcubation has not appointed a data protection officer because its activity does not require one.</p>

<h2><span class="sec-num">2.</span>What data we process and why</h2>
<h3>Contact form and email</h3>
<p><strong>Data:</strong> the profile chosen, name, email address, phone number (optional), message, the page's language and, when the visitor comes from a program's page, that program. To detect automated submissions we also record the IP address, the browser, how long the page was open and a hidden field that only spam programs fill in. The same applies to emails sent directly to Teamcubation's addresses.</p>
<p><strong>Purpose:</strong> to answer the inquiry and, where relevant, prepare a proposal and follow up on it.</p>
<p><strong>Legal basis:</strong> steps taken at the request of the person before entering into a contract (Art. 6(1)(b) GDPR) and Teamcubation's legitimate interest in answering the inquiries it receives and protecting the form from spam (Art. 6(1)(f) GDPR).</p>
<p><strong>Retention:</strong> while the inquiry is being handled and, if it does not lead to a business relationship, up to two years after the last contact. If a contract is signed, for the duration of the relationship and the legal periods that follow.</p>

<h3>Meetings booked through the calendar</h3>
<p>The button to pick a day and time on the contact page opens Google Calendar's booking page. Google processes the booking data (name, email address and anything written) under its own privacy policy, and Teamcubation receives it to hold the meeting. Legal basis and retention: the same as for the form.</p>

<h3>Blog newsletter</h3>
<p><strong>Data:</strong> the email address.</p>
<p><strong>Purpose:</strong> to send Teamcubation's monthly newsletter on AI adoption, automation and team development.</p>
<p><strong>Legal basis:</strong> consent (Art. 6(1)(a) GDPR), given when subscribing and withdrawable at any time through the unsubscribe link in every issue or by writing to ${mail}.</p>
<p><strong>Retention:</strong> until unsubscribing.</p>

<h3>Cookies and similar technologies</h3>
<p>The site uses analytics tools (Google Analytics and Microsoft Clarity) and marketing tools (the Meta pixel and Dealfront's Leadfeeder). In the European Economic Area, the United Kingdom and Switzerland they only turn on with prior consent; everywhere else they turn on when the visit starts, and the cookie notice lets you reject them. The region is inferred from the visit's IP address, which is not stored. What each one does, what data it collects and how long it lasts is in the <a href="${ruta("cookies", "en")}">Cookie Policy</a>. Leadfeeder infers the company that the visit's IP address belongs to and shows which pages it viewed; it does not identify the person browsing.</p>
<p><strong>Legal basis:</strong> in Europe, consent (Art. 6(1)(a) GDPR and Art. 22.2 of Spain's Law 34/2002, LSSI); everywhere else, ${E.argentina.nombre}'s legitimate interest in measuring how the site is used and promoting its services. In both cases they can be rejected or withdrawn at any time from “${textosAviso.en.configurar}” at the bottom of every page.</p>

<h3>Server logs and security</h3>
<p>The servers of the website, the blog and the form record technical data for each request (IP address, date and time, page requested and browser) to operate and protect themselves from abuse. <strong>Legal basis:</strong> legitimate interest in the security of the service (Art. 6(1)(f) GDPR). <strong>Retention:</strong> up to 30 days, unless needed to investigate an incident.</p>

<p>Teamcubation does not make automated decisions with legal effects on people, nor does it profile them for that purpose.</p>

<h2><span class="sec-num">3.</span>Who receives the data</h2>
<p>Teamcubation does not sell personal data. It only shares it:</p>
<ul>
<li>between the two group companies in section 1, to handle each inquiry;</li>
<li>with providers that process it on Teamcubation's behalf (processors), under contract and only to provide their service: Amazon Web Services (hosting of the form and the blog), GitHub (hosting of the website), Google (email, calendar and Google Analytics), Microsoft (Clarity), Dealfront (Leadfeeder) and the newsletter sending service;</li>
<li>with Meta Platforms Ireland, if marketing cookies are accepted: Meta is joint controller, with Teamcubation, for collecting and transmitting the pixel's data, and controller for what it does with it afterwards (${ext("https://www.facebook.com/privacy/policy/", "Meta's privacy policy")});</li>
<li>with authorities, courts and public bodies when the law requires it.</li>
</ul>

<h2><span class="sec-num">4.</span>International transfers</h2>
<p>Some of these recipients are outside the EEA:</p>
<ul>
<li><strong>Argentina</strong>, where part of Teamcubation's team works and ${E.argentina.nombre} is based. The European Commission recognizes that Argentina provides an adequate level of protection (Decision 2003/490/EC, confirmed in its January 2024 review).</li>
<li><strong>The United States</strong>, where Amazon, GitHub, Google, Microsoft and Meta may process data. These companies participate in the EU-U.S. Data Privacy Framework, which the European Commission recognized as adequate on July 10, 2023, and their contracts also include the Commission's standard contractual clauses.</li>
</ul>

<h2><span class="sec-num">5.</span>Your rights</h2>
<p>Anyone can request access to their data, its rectification or erasure, restriction of processing and portability, and can object to processing based on legitimate interest. Where processing is based on consent, it can be withdrawn at any time without affecting what was done before: for cookies, from “${textosAviso.en.configurar}”; for the newsletter, through the unsubscribe link in every issue.</p>
<p>To exercise these rights, just write to ${mail} saying what you are asking for. If we need to confirm your identity, we will ask for the minimum necessary. We reply within one month, which the GDPR allows to be extended by two more months in complex cases.</p>
<p>If you believe your rights were not properly handled, you can lodge a complaint with the <strong>Spanish Data Protection Agency</strong> (Agencia Española de Protección de Datos, ${ext("https://www.aepd.es/", "www.aepd.es")}, Calle de Jorge Juan 6, 28001 Madrid) or with the data protection authority of your country.</p>
<p><strong>Argentina.</strong> The data subject has the right to access their personal data free of charge at intervals of no less than six months, unless a legitimate interest is shown, as provided in Article 14(3) of Law 25,326. The Agency for Access to Public Information, the supervisory authority under Law 25,326, handles complaints from anyone whose rights are affected by a breach of the data protection rules (${ext("https://www.argentina.gob.ar/aaip", "www.argentina.gob.ar/aaip")}).</p>
<p><strong>Brazil.</strong> The rights in Article 18 of Law 13,709/2018 (LGPD) are exercised through the same channel, and complaints can be filed with the National Data Protection Authority (${ext("https://www.gov.br/anpd/", "www.gov.br/anpd")}).</p>

<h2><span class="sec-num">6.</span>Security</h2>
<p>Teamcubation applies technical and organizational measures proportionate to the risk: encrypted connections (HTTPS), access to data limited to the people who need it for their work, and providers that offer security guarantees.</p>

<h2><span class="sec-num">7.</span>Minors</h2>
<p>The site is aimed at companies and professionals. Teamcubation does not knowingly collect data from children under 14 and deletes it if it finds it has received any.</p>

<h2><span class="sec-num">8.</span>Changes to this policy</h2>
<p>If this policy changes, the new version will be published here with its date. If the change affects cookies, the cookie notice will ask for your choice again.</p>
`,
};

const cookiesEn: DocLegal = {
  seoTitle: "Cookie Policy | Teamcubation",
  seoDesc: "Which cookies Teamcubation's website uses, what they are for, who manages them and how to accept, reject or change your choice.",
  h1: "Cookie Policy",
  fecha: FECHA.en,
  html: `
<p>This policy explains which cookies and similar technologies teamcubation.com (including its blog) uses, what they are for and how to accept them, reject them or change your choice.</p>

<h2><span class="sec-num">1.</span>What cookies are</h2>
<p>Cookies are small files that a website stores in the browser to remember information from one page to the next, or from one visit to the next. This policy also covers similar technologies: browser storage (localStorage and sessionStorage) and pixels, small images or scripts that tell a third party that a page was viewed.</p>
<p><strong>First-party</strong> cookies are stored under the teamcubation.com domain, even when a provider reads them. <strong>Third-party</strong> cookies are stored and managed by another company, under its own domain.</p>

<h2><span class="sec-num">2.</span>Who uses them</h2>
<p>The site belongs to Teamcubation (details in the <a href="${ruta("avisoLegal", "en")}">Legal Notice</a>). Some tools belong to third parties: Google, Microsoft, Meta and Dealfront. How personal data is processed is explained in the <a href="${ruta("privacidad", "en")}">Privacy Policy</a>.</p>

<h2><span class="sec-num">3.</span>How to accept, reject or change your choice</h2>
<p>In the European Economic Area, the United Kingdom and Switzerland, a notice on your first visit lets you accept all, reject all or choose by type, and until you choose only necessary cookies work: no analytics or marketing tool is loaded. Everywhere else, analytics and marketing cookies turn on when the visit starts, and the same notice lets you reject them or choose by type. The region is inferred from the visit's IP address, which is not stored; if it can't be determined, the European rule applies. Your choice is kept for one year and then asked again; it is also asked again if the cookies the site uses change.</p>
<p>You can change your choice at any time with this button or from “${textosAviso.en.configurar}” at the bottom of every page. When you withdraw consent, the site deletes its own cookies in that category; third-party cookies are deleted from the browser.</p>
${boton("en")}

<h2><span class="sec-num">4.</span>Cookies the site uses</h2>
<h3>${textosAviso.en.panel.categorias.necessary.titulo}</h3>
<p>${textosAviso.en.panel.categorias.necessary.texto}</p>
${tablaCookies("necessary", "en")}
<h3>${textosAviso.en.panel.categorias.analytics.titulo}</h3>
<p>${textosAviso.en.panel.categorias.analytics.texto} In Europe they only turn on with consent; elsewhere, unless rejected.</p>
${tablaCookies("analytics", "en")}
<h3>${textosAviso.en.panel.categorias.marketing.titulo}</h3>
<p>${textosAviso.en.panel.categorias.marketing.texto} In Europe they only turn on with consent; elsewhere, unless rejected.</p>
${tablaCookies("marketing", "en")}
<p>Durations are maximums: clearing the browser's cookies removes them sooner.</p>

<h2><span class="sec-num">5.</span>International transfers</h2>
<p>Google, Microsoft and Meta may process the data from these tools in the United States, under the EU-U.S. Data Privacy Framework. Details are in the <a href="${ruta("privacidad", "en")}">Privacy Policy</a>.</p>

<h2><span class="sec-num">6.</span>Managing cookies in the browser</h2>
<p>Besides the site's panel, every browser lets you view, block and delete cookies:</p>
${NAVEGADORES("en")}
<p>If all cookies are blocked, the site cannot remember your choice and the notice will appear on every visit.</p>

<h2><span class="sec-num">7.</span>Contact</h2>
<p>For any question about this policy: ${mail}.</p>
`,
};

const avisoLegalEn: DocLegal = {
  seoTitle: "Legal Notice | Teamcubation",
  seoDesc: "Owner of Teamcubation's website (Teamcubation España SL) and terms of use.",
  h1: "Legal Notice",
  fecha: FECHA.en,
  html: `
<h2><span class="sec-num">1.</span>Website owner</h2>
<p>As required by Article 10 of Spain's Law 34/2002 of July 11 on information society services and electronic commerce (LSSI), these are the details of the owner of teamcubation.com:</p>
<ul>
<li><strong>Company name:</strong> ${E.espana.nombre}</li>
<li><strong>Tax ID (NIF):</strong> ${E.espana.nif}</li>
<li><strong>Registered office:</strong> ${E.espana.domicilio} (Spain)</li>
<li><strong>Registration:</strong> registered with the Madrid Commercial Registry; EUID ${E.espana.euid}, IRUS ${E.espana.irus}</li>
<li><strong>Email:</strong> ${mail}</li>
</ul>
<p>The website is shared with ${E.argentina.nombre} (${E.argentina.domicilio}, Argentina), a company of the same group that provides Teamcubation's services outside Europe.</p>

<h2><span class="sec-num">2.</span>Purpose</h2>
<p>teamcubation.com presents Teamcubation, its programs and services, its methodology and its Teamboarding platform, and includes a blog. Services are contracted through a separate proposal and contract: the site does not sell online. The use of Teamboarding is governed by its <a href="/terms/">Terms and Conditions</a>.</p>

<h2><span class="sec-num">3.</span>Terms of use</h2>
<p>Anyone using the site agrees to do so in good faith and in accordance with the law and this notice: without damaging the site or its systems, without introducing malicious software and without using the contact form to send unsolicited communications.</p>

<h2><span class="sec-num">4.</span>Intellectual and industrial property</h2>
<p>The texts, images, illustrations, design, code, logos and trademarks on the site (including Teamcubation and Teamboarding) belong to Teamcubation or to third parties that authorized their use. They may be viewed, printed and linked to for personal or professional non-commercial use; any other reproduction, distribution, public communication or transformation requires prior written authorization. The names and logos of clients and media are shown for information purposes and belong to their owners.</p>

<h2><span class="sec-num">5.</span>Liability</h2>
<p>Teamcubation strives to keep the information on the site accurate and up to date, but does not guarantee that it is error-free or that the site will be available without interruption. Except where the law does not allow it to be limited, it is not liable for damages that may arise from such interruptions or from the use of the information on the site.</p>

<h2><span class="sec-num">6.</span>Links</h2>
<p>The site links to third-party pages, such as press articles and social networks. Teamcubation does not control those pages and is not responsible for their content or their privacy policies. If it is told that a link leads to unlawful content, it will remove it.</p>

<h2><span class="sec-num">7.</span>Privacy and cookies</h2>
<p>How personal data is processed is explained in the <a href="${ruta("privacidad", "en")}">Privacy Policy</a>, and the use of cookies in the <a href="${ruta("cookies", "en")}">Cookie Policy</a>.</p>

<h2><span class="sec-num">8.</span>Governing law and jurisdiction</h2>
<p>This notice is governed by Spanish law. For any dispute, the parties submit to the courts of the city of Madrid, unless the law provides for another jurisdiction, such as a consumer's place of residence.</p>
`,
};

// ---------------------------------------------------------------------------------------------
// Português

const privacidadPt: DocLegal = {
  seoTitle: "Política de Privacidade | Teamcubation",
  seoDesc: "Como a Teamcubation trata os dados pessoais de quem visita seu site, escreve para ela ou assina sua newsletter, e como exercer os direitos de proteção de dados.",
  h1: "Política de Privacidade",
  fecha: FECHA.pt,
  html: `
<p>Esta política explica como a Teamcubation trata os dados pessoais de quem visita teamcubation.com (incluindo o blog), escreve para ela ou assina sua newsletter, e quais direitos essas pessoas têm sobre esses dados.</p>

<h2><span class="sec-num">1.</span>Quem é responsável pelos dados</h2>
<p>A Teamcubation opera por meio de duas empresas do mesmo grupo:</p>
<ul>
<li><strong>${E.espana.nombre}</strong>, NIF ${E.espana.nif}, com sede em ${E.espana.domicilio} (Espanha). É a controladora dos dados das pessoas que estão no Espaço Econômico Europeu (EEE) ou que contatam a Teamcubation por serviços na Europa.</li>
<li><strong>${E.argentina.nombre}</strong>, com sede em ${E.argentina.domicilio} (Argentina). É a controladora dos dados das demais pessoas.</li>
</ul>
<p>As duas compartilham o site, o e-mail e as ferramentas descritas aqui, e trocam entre si os dados necessários para atender cada contato. Para qualquer dúvida sobre privacidade, ou para exercer os direitos da seção 5, há um único canal: ${mail}. A Teamcubation não designou um encarregado de proteção de dados porque sua atividade não o exige; esse e-mail é o canal de comunicação com os titulares.</p>

<h2><span class="sec-num">2.</span>Quais dados tratamos e para quê</h2>
<h3>Formulário de contato e e-mail</h3>
<p><strong>Dados:</strong> o perfil escolhido, o nome, o e-mail, o telefone (opcional), a mensagem, o idioma da página e, quando a pessoa vem da página de um programa, esse programa. Para detectar envios automáticos também registramos o endereço IP, o navegador, o tempo que a página ficou aberta e um campo oculto que só os programas de spam preenchem. O mesmo vale para os e-mails enviados diretamente aos endereços da Teamcubation.</p>
<p><strong>Finalidade:</strong> responder ao contato e, quando for o caso, preparar uma proposta e acompanhá-la.</p>
<p><strong>Base legal:</strong> procedimentos preliminares a um contrato, a pedido do titular (art. 6.1.b do RGPD; art. 7, V, da LGPD), e o legítimo interesse da Teamcubation em atender os contatos que recebe e proteger o formulário contra spam (art. 6.1.f do RGPD; art. 7, IX, da LGPD).</p>
<p><strong>Prazo:</strong> enquanto o contato é atendido e, se não gerar uma relação comercial, até dois anos após o último contato. Se um contrato for assinado, durante a relação e os prazos legais posteriores.</p>

<h3>Reunião marcada pela agenda</h3>
<p>O botão para escolher dia e horário na página de contato abre a página de agendamento do Google Agenda. O Google trata os dados da reserva (nome, e-mail e o que for escrito) segundo sua própria política de privacidade, e a Teamcubation os recebe para fazer a reunião. Base legal e prazo: os mesmos do formulário.</p>

<h3>Newsletter do blog</h3>
<p><strong>Dados:</strong> o e-mail.</p>
<p><strong>Finalidade:</strong> enviar a newsletter mensal da Teamcubation sobre adoção de IA, automação e desenvolvimento de equipes.</p>
<p><strong>Base legal:</strong> o consentimento (art. 6.1.a do RGPD; art. 7, I, da LGPD), dado ao assinar e que pode ser revogado a qualquer momento pelo link de descadastro de cada envio ou escrevendo para ${mail}.</p>
<p><strong>Prazo:</strong> até o descadastro.</p>

<h3>Cookies e tecnologias semelhantes</h3>
<p>O site usa ferramentas de análise (Google Analytics e Microsoft Clarity) e de marketing (o pixel da Meta e o Leadfeeder, da Dealfront). No Espaço Econômico Europeu, no Reino Unido e na Suíça, elas só são ativadas com consentimento prévio; no resto do mundo, são ativadas ao entrar, e o aviso de cookies permite rejeitá-las. A região é deduzida do endereço IP da visita, sem armazená-lo. O que cada uma faz, quais dados coleta e quanto tempo dura está na <a href="${ruta("cookies", "pt")}">Política de Cookies</a>. O Leadfeeder deduz a empresa à qual pertence o endereço IP da visita e mostra quais páginas foram vistas; não identifica a pessoa que navega.</p>
<p><strong>Base legal:</strong> na Europa, o consentimento (art. 6.1.a do RGPD e art. 22.2 da Lei espanhola 34/2002, LSSI); no resto do mundo, incluindo o Brasil, o legítimo interesse da ${E.argentina.nombre} em medir o uso do site e divulgar seus serviços (art. 7, IX, da LGPD). Nos dois casos, é possível rejeitá-los ou revogar a escolha a qualquer momento em “${textosAviso.pt.configurar}”, no rodapé de cada página.</p>

<h3>Registros técnicos e segurança</h3>
<p>Os servidores do site, do blog e do formulário registram dados técnicos de cada solicitação (endereço IP, data e hora, página pedida e navegador) para funcionar e se proteger de abusos. <strong>Base legal:</strong> o legítimo interesse na segurança do serviço (art. 6.1.f do RGPD; art. 7, IX, da LGPD). <strong>Prazo:</strong> até 30 dias, salvo se forem necessários para investigar um incidente.</p>

<p>A Teamcubation não toma decisões automatizadas com efeitos jurídicos sobre as pessoas nem elabora perfis com esse fim.</p>

<h2><span class="sec-num">3.</span>Com quem os dados são compartilhados</h2>
<p>A Teamcubation não vende dados pessoais. Ela só os compartilha:</p>
<ul>
<li>entre as duas empresas do grupo da seção 1, para atender cada contato;</li>
<li>com fornecedores que os tratam em nome da Teamcubation (operadores), com contrato e só para prestar seu serviço: Amazon Web Services (hospedagem do formulário e do blog), GitHub (hospedagem do site), Google (e-mail, agenda e Google Analytics), Microsoft (Clarity), Dealfront (Leadfeeder) e o serviço de envio da newsletter;</li>
<li>com a Meta Platforms Ireland, se os cookies de marketing forem aceitos: a Meta é controladora conjunta, com a Teamcubation, da coleta e da transmissão dos dados do pixel, e controladora do que faz com eles depois (${ext("https://www.facebook.com/privacy/policy/", "política de privacidade da Meta")});</li>
<li>com autoridades, tribunais e órgãos públicos quando a lei exigir.</li>
</ul>

<h2><span class="sec-num">4.</span>Transferências internacionais</h2>
<p>Alguns desses destinatários estão fora do EEE e do Brasil:</p>
<ul>
<li><strong>Argentina</strong>, onde trabalha parte da equipe da Teamcubation e fica a sede da ${E.argentina.nombre}. A Comissão Europeia reconhece que a Argentina oferece um nível de proteção adequado (Decisão 2003/490/CE, confirmada em sua revisão de janeiro de 2024).</li>
<li><strong>Estados Unidos</strong>, onde Amazon, GitHub, Google, Microsoft e Meta podem tratar dados. Essas empresas aderiram ao EU-U.S. Data Privacy Framework, que a Comissão Europeia reconheceu como adequado em 10 de julho de 2023, e seus contratos incluem também cláusulas contratuais padrão.</li>
</ul>

<h2><span class="sec-num">5.</span>Direitos</h2>
<p>Qualquer pessoa pode pedir a confirmação do tratamento e o acesso aos seus dados, a correção, a anonimização, o bloqueio ou a eliminação, a portabilidade e informações sobre com quem os dados são compartilhados, e pode se opor aos tratamentos baseados no legítimo interesse. Quando um tratamento se baseia no consentimento, ele pode ser revogado a qualquer momento sem afetar o que foi feito antes: os cookies, em “${textosAviso.pt.configurar}”; a newsletter, pelo link de descadastro de cada envio.</p>
<p>Para exercer esses direitos, basta escrever para ${mail} dizendo o que está pedindo. Se for preciso confirmar a identidade, pediremos o mínimo necessário. Respondemos no prazo de um mês (15 dias para a confirmação e o acesso previstos na LGPD).</p>
<p>No Brasil, é possível peticionar à <strong>Autoridade Nacional de Proteção de Dados</strong> (${ext("https://www.gov.br/anpd/", "www.gov.br/anpd")}). Na União Europeia, à <strong>Agencia Española de Protección de Datos</strong> (${ext("https://www.aepd.es/", "www.aepd.es")}, Calle de Jorge Juan 6, 28001 Madrid) ou à autoridade de proteção de dados do país da pessoa.</p>
<p><strong>Argentina.</strong> O titular dos dados pessoais tem a faculdade de exercer o direito de acesso a eles gratuitamente, em intervalos não inferiores a seis meses, salvo se demonstrar um interesse legítimo, conforme o artigo 14, inciso 3, da Lei 25.326. A Agencia de Acceso a la Información Pública, órgão de controle da Lei 25.326, atende as denúncias e reclamações de quem for afetado em seus direitos pelo descumprimento das normas de proteção de dados pessoais (${ext("https://www.argentina.gob.ar/aaip", "www.argentina.gob.ar/aaip")}).</p>

<h2><span class="sec-num">6.</span>Segurança</h2>
<p>A Teamcubation aplica medidas técnicas e administrativas proporcionais ao risco: conexões criptografadas (HTTPS), acesso aos dados limitado às pessoas que precisam deles para o seu trabalho e fornecedores que oferecem garantias de segurança.</p>

<h2><span class="sec-num">7.</span>Menores</h2>
<p>O site é voltado para empresas e profissionais. A Teamcubation não coleta intencionalmente dados de menores de 14 anos e, se perceber que os recebeu, os apaga.</p>

<h2><span class="sec-num">8.</span>Mudanças nesta política</h2>
<p>Se esta política mudar, a nova versão será publicada aqui com sua data. Se a mudança afetar os cookies, o aviso de cookies pedirá a escolha de novo.</p>
`,
};

const cookiesPt: DocLegal = {
  seoTitle: "Política de Cookies | Teamcubation",
  seoDesc: "Quais cookies o site da Teamcubation usa, para que servem, quem os gerencia e como aceitá-los, rejeitá-los ou mudar a escolha.",
  h1: "Política de Cookies",
  fecha: FECHA.pt,
  html: `
<p>Esta política explica quais cookies e tecnologias semelhantes teamcubation.com (incluindo o blog) usa, para que servem e como aceitá-los, rejeitá-los ou mudar a escolha.</p>

<h2><span class="sec-num">1.</span>O que são cookies</h2>
<p>Cookies são pequenos arquivos que um site guarda no navegador para lembrar informações de uma página para outra, ou de uma visita para a seguinte. Esta política também cobre tecnologias parecidas: o armazenamento do navegador (localStorage e sessionStorage) e os pixels, pequenas imagens ou scripts que avisam um terceiro de que uma página foi vista.</p>
<p>Os cookies <strong>próprios</strong> são guardados com o domínio teamcubation.com, mesmo quando um fornecedor os lê. Os <strong>de terceiros</strong> são guardados e gerenciados por outra empresa, com seu próprio domínio.</p>

<h2><span class="sec-num">2.</span>Quem os usa</h2>
<p>O site é da Teamcubation (os dados estão no <a href="${ruta("avisoLegal", "pt")}">Aviso Legal</a>). Algumas ferramentas são de terceiros: Google, Microsoft, Meta e Dealfront. O tratamento dos dados pessoais é explicado na <a href="${ruta("privacidad", "pt")}">Política de Privacidade</a>.</p>

<h2><span class="sec-num">3.</span>Como aceitar, rejeitar ou mudar a escolha</h2>
<p>No Espaço Econômico Europeu, no Reino Unido e na Suíça, um aviso na primeira visita permite aceitar todos, rejeitar todos ou escolher por tipo, e até a escolha só funcionam os necessários: nenhuma ferramenta de análise ou de marketing é carregada. No resto do mundo, os de análise e marketing são ativados ao entrar, e o mesmo aviso permite rejeitá-los ou escolher por tipo. A região é deduzida do endereço IP da visita, sem armazená-lo; se não for possível saber, vale a regra da Europa. A escolha fica guardada por um ano e depois é perguntada de novo; também é perguntada de novo se os cookies que o site usa mudarem.</p>
<p>A escolha pode ser mudada a qualquer momento com este botão ou em “${textosAviso.pt.configurar}”, no rodapé de cada página. Ao revogar o consentimento, o site apaga seus cookies próprios dessa categoria; os de terceiros são apagados pelo navegador.</p>
${boton("pt")}

<h2><span class="sec-num">4.</span>Cookies que o site usa</h2>
<h3>${textosAviso.pt.panel.categorias.necessary.titulo}</h3>
<p>${textosAviso.pt.panel.categorias.necessary.texto}</p>
${tablaCookies("necessary", "pt")}
<h3>${textosAviso.pt.panel.categorias.analytics.titulo}</h3>
<p>${textosAviso.pt.panel.categorias.analytics.texto} Na Europa, só são ativados com consentimento; no resto do mundo, enquanto não forem rejeitados.</p>
${tablaCookies("analytics", "pt")}
<h3>${textosAviso.pt.panel.categorias.marketing.titulo}</h3>
<p>${textosAviso.pt.panel.categorias.marketing.texto} Na Europa, só são ativados com consentimento; no resto do mundo, enquanto não forem rejeitados.</p>
${tablaCookies("marketing", "pt")}
<p>As durações são as máximas: apagar os cookies do navegador os elimina antes.</p>

<h2><span class="sec-num">5.</span>Transferências internacionais</h2>
<p>Google, Microsoft e Meta podem tratar os dados dessas ferramentas nos Estados Unidos, com base no EU-U.S. Data Privacy Framework. Os detalhes estão na <a href="${ruta("privacidad", "pt")}">Política de Privacidade</a>.</p>

<h2><span class="sec-num">6.</span>Como gerenciá-los pelo navegador</h2>
<p>Além do painel do site, todos os navegadores permitem ver, bloquear e apagar cookies:</p>
${NAVEGADORES("pt")}
<p>Se todos os cookies forem bloqueados, o site não consegue lembrar a escolha e o aviso aparece em cada visita.</p>

<h2><span class="sec-num">7.</span>Contato</h2>
<p>Para qualquer dúvida sobre esta política: ${mail}.</p>
`,
};

const avisoLegalPt: DocLegal = {
  seoTitle: "Aviso Legal | Teamcubation",
  seoDesc: "Titular do site da Teamcubation (Teamcubation España SL) e condições de uso.",
  h1: "Aviso Legal",
  fecha: FECHA.pt,
  html: `
<h2><span class="sec-num">1.</span>Titular do site</h2>
<p>Em cumprimento do artigo 10 da Lei espanhola 34/2002, de 11 de julho, de serviços da sociedade da informação e de comércio eletrônico (LSSI), estes são os dados do titular de teamcubation.com:</p>
<ul>
<li><strong>Razão social:</strong> ${E.espana.nombre}</li>
<li><strong>NIF:</strong> ${E.espana.nif}</li>
<li><strong>Sede:</strong> ${E.espana.domicilio} (Espanha)</li>
<li><strong>Registro:</strong> inscrita no Registro Mercantil de Madri; EUID ${E.espana.euid}, IRUS ${E.espana.irus}</li>
<li><strong>E-mail:</strong> ${mail}</li>
</ul>
<p>O site é compartilhado com a ${E.argentina.nombre} (${E.argentina.domicilio}, Argentina), empresa do mesmo grupo que presta os serviços da Teamcubation fora da Europa.</p>

<h2><span class="sec-num">2.</span>Objeto</h2>
<p>teamcubation.com apresenta a Teamcubation, seus programas e serviços, sua metodologia e sua plataforma Teamboarding, e inclui um blog. Os serviços são contratados por meio de uma proposta e de um contrato à parte: o site não vende on-line. O uso do Teamboarding é regido por seus <a href="/terms/">Termos e Condições</a>.</p>

<h2><span class="sec-num">3.</span>Condições de uso</h2>
<p>Quem usa o site se compromete a fazê-lo de boa-fé e de acordo com a lei e com este aviso: sem danificar o site nem seus sistemas, sem introduzir programas maliciosos e sem usar o formulário de contato para enviar comunicações não solicitadas.</p>

<h2><span class="sec-num">4.</span>Propriedade intelectual e industrial</h2>
<p>Os textos, imagens, ilustrações, design, código, logotipos e marcas do site (entre elas, Teamcubation e Teamboarding) pertencem à Teamcubation ou a terceiros que autorizaram seu uso. Podem ser vistos, impressos e compartilhados por link para uso pessoal ou profissional sem fins comerciais; qualquer outra reprodução, distribuição, comunicação pública ou transformação exige autorização prévia por escrito. Os nomes e logotipos de clientes e veículos de imprensa são mostrados para fins informativos e pertencem aos seus titulares.</p>

<h2><span class="sec-num">5.</span>Responsabilidade</h2>
<p>A Teamcubation procura manter as informações do site corretas e atualizadas, mas não garante a ausência de erros nem que o site esteja disponível sem interrupções. Salvo nos casos em que a lei não permita limitá-la, não responde pelos danos que possam decorrer dessas interrupções nem do uso das informações do site.</p>

<h2><span class="sec-num">6.</span>Links</h2>
<p>O site tem links para páginas de terceiros, como matérias de imprensa e redes sociais. A Teamcubation não controla essas páginas nem responde por seus conteúdos ou por suas políticas de privacidade. Se for informada de que um link leva a um conteúdo ilícito, ela o retirará.</p>

<h2><span class="sec-num">7.</span>Privacidade e cookies</h2>
<p>O tratamento de dados pessoais é explicado na <a href="${ruta("privacidad", "pt")}">Política de Privacidade</a>, e o uso de cookies, na <a href="${ruta("cookies", "pt")}">Política de Cookies</a>.</p>

<h2><span class="sec-num">8.</span>Lei aplicável e foro</h2>
<p>Este aviso é regido pela legislação espanhola. Para qualquer controvérsia, as partes se submetem aos juízos e tribunais da cidade de Madri, salvo se a lei estabelecer outro foro, como o do domicílio de um consumidor.</p>
`,
};

export const privacidadContent: Record<Locale, DocLegal> = {
  es: privacidadEs("es"),
  "es-es": privacidadEs("es-es"),
  en: privacidadEn,
  pt: privacidadPt,
};

export const cookiesContent: Record<Locale, DocLegal> = {
  es: cookiesEs("es"),
  "es-es": cookiesEs("es-es"),
  en: cookiesEn,
  pt: cookiesPt,
};

export const avisoLegalContent: Record<Locale, DocLegal> = {
  es: avisoLegalEs("es"),
  "es-es": avisoLegalEs("es-es"),
  en: avisoLegalEn,
  pt: avisoLegalPt,
};
