// FUENTE ÚNICA de servicios, precios y forma de trabajo.
// La web (Servicios, Precios, Pasos, Preguntas, SEO) y Nexo (lib/bot.ts y la IA) leen de aquí.
// Para cambiar un precio o un servicio, edita SOLO este archivo: ningún otro archivo escribe montos a mano.

export const NOTA_PRECIOS = "El equipo confirma tu cotización según lo que necesitas";

/** Planes de páginas web. Los muestra Precios y los conoce Nexo. */
export type PlanWeb = {
  id: string; nombre: string; precio: number;
  /** true = el precio se muestra como "Desde S/ …". */ esDesde?: boolean;
  plazo: string; texto: string; incluye: string[]; destacado?: boolean;
  /** Páginas o secciones (ficha del paquete y tabla comparativa). */ paginas: string;
  /** Dominio y hosting de este plan, tal como se muestran en la ficha. */ dominio: string; hosting: string;
  /** Mensaje que se escribe solo en WhatsApp al tocar el botón del plan. */ mensaje: string;
  /** utm_campaign del botón. */ campana: string
};
/** En `mensaje`, {precio} se reemplaza por el precio del plan: así el WhatsApp nunca queda con un monto viejo. */
const PLANES_BASE: PlanWeb[] = [
  {
    id: "landing", nombre: "Landing Page", precio: 540, plazo: "5 a 7 días hábiles", campana: "landing_page",
    mensaje: "Hola NEXUSDV, estoy interesado en contratar una Landing Page de {precio}. Quisiera conocer qué incluye y cómo puedo empezar.",
    texto: "Para emprendedores y profesionales.",
    paginas: "1 página", dominio: "Opcional, se cotiza aparte", hosting: "Se cotiza aparte",
    incluye: ["Una página personalizada", "Diseño responsive", "WhatsApp y formulario"],
  },
  {
    id: "empresarial", nombre: "Web Empresarial", precio: 820, plazo: "unas 2 semanas", destacado: true, campana: "web_empresarial",
    mensaje: "Hola NEXUSDV, necesito una Web Empresarial de {precio} para mi empresa. ¿Podrían enviarme más información?",
    texto: "Para empresas que quieren mostrar sus servicios y recibir clientes.",
    paginas: "Hasta 3 páginas", dominio: ".com incluido 1 año", hosting: "Se cotiza aparte",
    incluye: ["Hasta 3 páginas", "Diseño personalizado", "WhatsApp y formularios", "SEO básico", "Dominio .com por 1 año"],
  },
  {
    id: "corporativa", nombre: "Web Corporativa", precio: 1200, plazo: "unas 3 semanas", campana: "web_corporativa",
    mensaje: "Hola NEXUSDV, me interesa la Web Corporativa de {precio}. ¿Podrían enviarme más información?",
    texto: "Para marcas que necesitan más páginas, animaciones y portafolio.",
    paginas: "Hasta 5 páginas", dominio: ".com incluido 1 año", hosting: "Se cotiza aparte",
    incluye: ["Hasta 5 páginas", "Diseño avanzado", "Animaciones", "Portafolio y galerías", "Formularios avanzados", "SEO básico", "Dominio .com por 1 año"],
  },
  {
    id: "tienda", nombre: "Tienda Virtual", precio: 1990, esDesde: true, plazo: "3 a 4 semanas", campana: "tienda_virtual",
    mensaje: "Hola NEXUSDV, quiero crear una tienda virtual para mi negocio (desde {precio}). Me gustaría conocer sus funcionalidades.",
    texto: "Tu catálogo en línea para vender y recibir pedidos.",
    paginas: "Según tu catálogo", dominio: ".com incluido 1 año", hosting: "Incluido el primer año",
    incluye: ["Catálogo de productos", "Carrito de compras", "Gestión de productos", "Pedidos online", "Integración de pagos según alcance", "Dominio .com por 1 año"],
  },
];

/** Precio para mostrar: "S/ 1,000". */
export const soles = (n: number) => `S/ ${n.toLocaleString("en-US")}`;

export const PLANES_WEB: PlanWeb[] = PLANES_BASE.map((p) => ({ ...p, mensaje: p.mensaje.replace("{precio}", soles(p.precio)) }));

/** Precio de un plan como se lee en una frase: "S/ 540" o "desde S/ 1,990". */
export const precioPlan = (p: PlanWeb) => `${p.esDesde ? "desde " : ""}${soles(p.precio)}`;

/** "Landing Page S/ 540, Web Empresarial S/ 820, … y Tienda Virtual desde S/ 1,990". Para FAQ, Nexo y textos. */
export const listaPrecios = () => {
  const xs = PLANES_WEB.map((p) => `${p.nombre} ${precioPlan(p)}`);
  return `${xs.slice(0, -1).join(", ")} y ${xs[xs.length - 1]}`;
};

/** Precio más bajo de una web (para "Webs desde S/ …"). */
export const precioMinimo = () => Math.min(...PLANES_WEB.map((p) => p.precio));

/**
 * Promoción temporal. Se muestra SOLA entre `inicio` y `fin` (hora de Lima, -05:00):
 * antes o después de esas fechas desaparece de la web, de Nexo y de la imagen para compartir.
 * Para una nueva promo, cambia solo este bloque.
 */
const PROMO_BASE = {
  nombre: "Promoción de Navidad",
  /** Versiones cortas para espacios chicos (cinta de la tarjeta, botón fijo en celular). */
  etiqueta: "Navidad",
  corto: "Landing + dominio",
  inicio: "2026-11-27T00:00:00-05:00",
  fin: "2026-12-31T23:59:59-05:00",
  finTexto: "31 de diciembre",
  /** Plan de PLANES_WEB al que se aplica. */ planId: "landing",
  precio: 300,
  producto: "Landing Page + dominio .com",
  /** Lo que la promo suma a la lista del plan. */ extra: "Dominio .com por 1 año incluido",
  condiciones: "El hosting se cotiza aparte.",
  campana: "promocion_navidad",
};
const planPromo = PLANES_WEB.find((p) => p.id === PROMO_BASE.planId)!;
export const PROMOCION = {
  ...PROMO_BASE,
  plan: planPromo,
  precioNormal: planPromo.precio,
  ahorro: planPromo.precio - PROMO_BASE.precio,
  /** "31 de diciembre de 2026" (con año, para textos donde importa la fecha exacta). */
  finLargo: `${PROMO_BASE.finTexto} de ${PROMO_BASE.fin.slice(0, 4)}`,
  mensaje: `Hola NEXUSDV, me interesa la ${PROMO_BASE.nombre}: ${PROMO_BASE.producto} por 1 año por ${soles(PROMO_BASE.precio)}.`,
};

/** ¿La promo está vigente ahora? */
export const promoActiva = (ahora = new Date()) =>
  ahora >= new Date(PROMOCION.inicio) && ahora <= new Date(PROMOCION.fin);

/** Días que le quedan a la promo, contando hoy (1 = último día). */
export const diasPromo = (ahora = new Date()) =>
  Math.max(0, Math.ceil((new Date(PROMOCION.fin).getTime() - ahora.getTime()) / 86_400_000));

/** "Quedan 35 días" / "¡Último día!" */
export const quedanPromo = (ahora = new Date()) => {
  const d = diasPromo(ahora);
  return d <= 1 ? "¡Último día!" : `Quedan ${d} días`;
};

/** Lo que Nexo sabe de la promo. Se calcula en cada mensaje para que se apague sola al terminar. */
export function promoParaNexo(ahora = new Date()): string {
  if (!promoActiva(ahora)) return "PROMOCIÓN: no hay ninguna promoción activa. Si preguntan, di que por ahora no hay promociones y da los precios normales.";
  return `PROMOCIÓN ACTIVA (${PROMOCION.nombre}): ${PROMOCION.producto} por 1 año a ${soles(PROMOCION.precio)} (precio normal de la ${PROMOCION.plan.nombre}: ${soles(PROMOCION.precioNormal)}, ahorra ${soles(PROMOCION.ahorro)}). Válida hasta el ${PROMOCION.finTexto} (${quedanPromo(ahora).toLowerCase()}). Incluye: ${[PROMOCION.extra, ...PROMOCION.plan.incluye, "SEO básico"].join(", ")}. ${PROMOCION.condiciones} Cuando hablen de páginas web o precios, menciónala primero.`;
}

/** Correo corporativo (con tu dominio). Lo muestra Precios debajo de los planes y lo conoce Nexo. */
export type PlanCorreo = { id: string; nombre: string; precio: number; detalle: string; destacado?: boolean; mensaje: string; campana: string };
const CORREO_BASE: PlanCorreo[] = [
  {
    id: "correo1", nombre: "1 correo + dominio .com", precio: 250, detalle: "Ideal para empezar", campana: "correo_1",
    mensaje: "Hola NEXUSDV, me interesa el plan de 1 correo corporativo + dominio .com por {precio}. ¿Podrían darme más información?",
  },
  {
    id: "correo4", nombre: "4 correos + dominio .com", precio: 550, detalle: "Para tu equipo", destacado: true, campana: "correo_4",
    mensaje: "Hola NEXUSDV, me interesa el plan de 4 correos corporativos + dominio .com por {precio}. ¿Podrían darme más información?",
  },
  {
    id: "correo3web", nombre: "3 correos para tu web", precio: 350, detalle: "Si ya tienes tu web con nosotros", campana: "correo_3_web",
    mensaje: "Hola NEXUSDV, ya tengo (o voy a contratar) mi web con ustedes y quiero agregar 3 correos corporativos por {precio}.",
  },
];
const PLANES_CORREO: PlanCorreo[] = CORREO_BASE.map((c) => ({ ...c, mensaje: c.mensaje.replace("{precio}", soles(c.precio)) }));
const correoPor = (id: string) => PLANES_CORREO.find((c) => c.id === id)!;
export const CORREO = {
  titulo: "Correo corporativo",
  texto: "Da una imagen seria desde el primer mensaje con correos a nombre de tu empresa.",
  ejemplo: "ventas@tuempresa.com",
  puntos: ["Con tu propio dominio", "Lo configuramos por ti", "En tu celular y computadora"],
  nota: "Precios por 1 año · el dominio .pe se cotiza aparte",
  planes: PLANES_CORREO,
  /** Plan pensado para quien ya tiene (o contrata) su web con NEXUSDV. */
  paraWeb: correoPor("correo3web"),
  paraNexo: `Correo corporativo con el dominio del cliente (por ejemplo ventas@tuempresa.com). Precios por 1 año: 1 correo + dominio .com ${soles(correoPor("correo1").precio)}; 4 correos + dominio .com ${soles(correoPor("correo4").precio)} (el más recomendado); 3 correos para clientes que ya tienen o contratan su web con NEXUSDV (el dominio .com ya viene en la web) ${soles(correoPor("correo3web").precio)}. Si quieren dominio .pe, se cotiza aparte, sin montos. La renovación anual se informa antes de contratar.`,
};

/** Renovaciones y extras que se muestran en Precios (debajo de los planes). */
export const RENOVACIONES = [
  "Hosting: incluido el primer año en la Tienda Virtual; en los demás planes se cotiza aparte.",
  "Renovación anual informada antes de contratar.",
  "Dominio .com por 1 año incluido desde la Web Empresarial; otras extensiones se cotizan.",
  "Mantenimiento opcional.",
];

/** Cómo trabajamos después de cotizar. Preguntas, Términos, la ficha de cada paquete y Nexo leen de aquí. */
export const POLITICAS = {
  cambios: "Incluye 1 ronda de cambios en el diseño antes de programar. Los cambios posteriores se cotizan.",
  administra: "NEXUSDV administra tu web y la mantiene en línea. Tú nos escribes por WhatsApp cuando necesites algo.",
  dominio: "Sí. Siempre que sea posible, el dominio se registra a tu nombre y es tuyo. NEXUSDV se encarga de toda la configuración técnica.",
  soporte: "30 días de soporte sin costo después de publicar, para errores y ajustes menores. Luego puedes tomar un plan de mantenimiento mensual, que se cotiza.",
  plazos: "Desde que apruebas el diseño: Landing Page de 5 a 7 días hábiles, Web Empresarial unas 2 semanas, Web Corporativa unas 3 semanas y Tienda Virtual de 3 a 4 semanas. Apps y sistemas según lo que necesites.",
  hosting: "La Tienda Virtual incluye hosting el primer año; en los demás planes el hosting se cotiza aparte. La Web Empresarial, la Web Corporativa y la Tienda Virtual incluyen dominio .com por 1 año; en la Landing Page regular el dominio es opcional y se cotiza aparte; solo lo incluye una promoción, cuando hay una vigente. La renovación anual se informa antes de contratar y el mantenimiento es opcional.",
};

/** Lo que tienen en común todos los paquetes web (ficha de cada tarjeta de Precios). Sale de POLITICAS y SERVICIOS. */
export const FICHA_COMUN = {
  incluido: ["Diseño responsive (celular, tablet y computadora)", "Botón directo a tu WhatsApp", "Configuración SEO básica"],
  revisiones: "1 ronda de cambios",
  soporte: "30 días sin costo",
  mantenimiento: "Opcional, se cotiza",
  renovacion: "Informada al cotizar",
};

export type Servicio = {
  id: "web" | "app" | "sys" | "api" | "ia";
  titulo: string;
  texto: string;
  /** Qué se construye dentro de este servicio (funcionalidades). */
  tipos: string[];
  /** Beneficios para el negocio. */
  puntos: string[];
  /** Precio tal como se muestra en la web. */
  precio: string;
  /** Mensaje que se escribe solo en WhatsApp al tocar "Cotizar" en este servicio. */
  mensaje: string;
  /** Lo que Nexo debe saber y puede decir de este servicio (sin inventar nada más). */
  paraNexo: string;
};

const web = PLANES_WEB;
export const SERVICIOS: Servicio[] = [
  {
    id: "web", titulo: "Desarrollo web",
    mensaje: "Hola NEXUSDV, vengo de su web y quiero cotizar una página web para mi negocio.",
    texto: "Diseño propio, sin plantillas genéricas. Tu web muestra quién eres, qué vendes y lleva al cliente directo a tu chat.",
    tipos: ["Landing pages", "Webs empresariales y corporativas", "Tiendas virtuales", "Sitios web a medida"],
    puntos: ["Diseño hecho para tu marca", "Se ve perfecta en celular", "Botón directo a tu WhatsApp", "Configuración SEO básica para facilitar la indexación en Google"],
    precio: `Desde ${soles(precioMinimo())}`,
    paraNexo: `Páginas web a medida: diseño propio, adaptadas a celular, botón a WhatsApp, con configuración SEO básica para facilitar la indexación en Google. Planes: ${web.map((p) => `${p.nombre} ${precioPlan(p)}${p.destacado ? ", la más recomendada" : ""} (${p.incluye.join(", ")}; hosting: ${p.hosting.toLowerCase()}; ${p.plazo})`).join(". ")}. Solo la Tienda Virtual incluye hosting el primer año; en los demás planes el hosting se cotiza aparte. Los plazos cuentan desde que el cliente aprueba el diseño.`,
  },
  {
    id: "app", titulo: "Desarrollo de aplicaciones",
    mensaje: "Hola NEXUSDV, vengo de su web y quiero cotizar una aplicación móvil para mi negocio.",
    texto: "Tu propia app para que tus clientes compren, reserven, sigan sus pedidos o acumulen puntos desde el celular.",
    tipos: ["Apps móviles Android y iPhone", "Aplicaciones para empresas", "Soluciones multiplataforma"],
    puntos: ["Una sola app para Android y iPhone", "Publicación en Google Play y App Store", "Notificaciones a tus clientes", "Panel para administrarla"],
    precio: "A medida · cotización sin costo",
    paraNexo: "Apps a medida para Android y iPhone (multiplataforma), también aplicaciones internas para empresas, con ayuda para publicarlas en Google Play y App Store. Precio: a medida, cotización sin costo. Plazo: depende de lo que necesite, se confirma en la cotización.",
  },
  {
    id: "sys", titulo: "Sistemas personalizados",
    mensaje: "Hola NEXUSDV, vengo de su web y quiero cotizar un sistema personalizado para mi negocio.",
    texto: "Ordena tu negocio con un sistema hecho para ti: ventas, inventario, reservas o fidelización de clientes.",
    tipos: ["Paneles administrativos", "Sistemas de gestión", "Automatización de procesos", "Integración de plataformas"],
    puntos: ["Ventas, inventario y reservas", "Cuentas para tu equipo", "Reportes claros de tu negocio", "Funciona en celular y computadora"],
    precio: "A medida · cotización sin costo",
    paraNexo: "Sistemas a medida: ventas, inventario, reservas o fidelización de clientes, con panel para administrar, cuentas para el equipo y reportes. Precio: a medida, cotización sin costo. Plazo: depende de lo que necesite, se confirma en la cotización.",
  },
  {
    id: "api", titulo: "API e integraciones",
    mensaje: "Hola NEXUSDV, vengo de su web y quiero cotizar una integración (API) entre mis sistemas o plataformas.",
    texto: "Conectamos tu web, tu sistema y las herramientas que ya usas para que la información fluya sola, sin copiar datos a mano.",
    tipos: ["Integración de servicios", "Conexión entre sistemas", "Automatización de información"],
    puntos: ["Tus sistemas hablan entre sí", "Menos tareas repetidas a mano", "Información al día en un solo lugar", "Hecho a medida de tu proceso"],
    precio: "A medida · cotización sin costo",
    paraNexo: "API e integraciones: conectar la web o el sistema del cliente con otros servicios y plataformas, intercambiar información entre sistemas y automatizar tareas repetitivas con datos. Precio: a medida, cotización sin costo. Plazo: depende, se confirma en la cotización. No prometas integraciones con una plataforma específica: el equipo confirma en la cotización qué se puede conectar.",
  },
  {
    id: "ia", titulo: "Inteligencia artificial",
    mensaje: "Hola NEXUSDV, vengo de su web y quiero cotizar un asistente con inteligencia artificial para mi web.",
    texto: "Un asistente como Nexo dentro de tu web: atiende a tus clientes a cualquier hora y te los pasa por WhatsApp listos para comprar.",
    tipos: ["Asistentes virtuales", "Respuestas automáticas 24/7", "Integración de IA en tu web"],
    puntos: ["Responde preguntas frecuentes 24/7", "Orienta a tus clientes", "Toma reservas o pedidos", "Pasa la conversación a tu WhatsApp"],
    precio: "A medida · cotización sin costo",
    paraNexo: "Asistentes con IA para la web del cliente. Pueden: responder preguntas frecuentes 24/7, orientar al cliente, tomar reservas o pedidos y derivar la conversación a WhatsApp. Funcionan en la página web del cliente. Precio: a medida, cotización sin costo. Plazo: depende, se confirma en la cotización. Tú (Nexo) eres un ejemplo real de este servicio. No prometas ninguna otra función.",
  },
];

/** Forma de trabajo, en orden. */
export const FORMA_DE_TRABAJO = [
  "Nos cuentas tu proyecto y te cotizamos sin costo",
  "Diseñamos tu proyecto y tú apruebas el diseño",
  "Lo programamos y probamos",
  "Lo publicamos conectado a tu WhatsApp",
  "Te acompañamos después",
];

/** Las 4 etapas de la sección "Proceso". Cada texto sale de las políticas reales. */
export const PASOS = [
  { t: "Consulta y análisis", p: "Nos cuentas tu negocio y lo que necesitas por WhatsApp o con el formulario. Te enviamos la cotización sin costo.", m: "cotización sin costo" },
  { t: "Planificación y diseño", p: "Definimos qué tendrá tu proyecto y te mostramos el diseño. Lo apruebas antes de programar, con 1 ronda de cambios incluida.", m: "diseño → tu aprobación" },
  { t: "Desarrollo e implementación", p: "Construimos tu web, app o sistema y lo probamos en celular y computadora antes de publicarlo.", m: "código → pruebas" },
  { t: "Entrega y soporte", p: "Lo publicamos con tu dominio, conectado a tu WhatsApp, y te acompañamos 30 días sin costo después de publicar.", m: "en línea → 30 días de soporte" },
];

/** Lo que muestra la sección Precios: los 4 planes web y una tarjeta para lo que va a medida. */
export const planes = PLANES_WEB;
export const A_MEDIDA = {
  nombre: "Aplicaciones y sistemas personalizados",
  texto: "Apps, sistemas, integraciones y asistentes con IA para vender, atender y ordenar tu negocio. Se cotizan según lo que necesitas.",
  precio: "A medida",
  boton: "Cotizar mi proyecto",
  incluye: ["Análisis de tu proceso", "Diseño que apruebas antes de programar", "Panel para administrar", "30 días de soporte sin costo"],
};

/** Preguntas frecuentes: las muestra la web y las lee Google (datos estructurados). Respuestas solo con datos de arriba. */
export const preguntas = [
  { q: "¿Cuánto cuesta una página web?", a: `Precios regulares: ${listaPrecios()}. Desde la Web Empresarial incluyen dominio .com por 1 año. Te enviamos la cotización exacta sin costo.` },
  { q: "¿Cuánto tiempo demora el desarrollo?", a: POLITICAS.plazos },
  { q: "¿Incluyen dominio y hosting?", a: POLITICAS.hosting },
  { q: "¿La página será responsive?", a: "Sí. Todas nuestras webs se diseñan para verse y funcionar bien en celular, tablet y computadora." },
  { q: "¿Puedo actualizar mi web?", a: `${POLITICAS.administra} Los ajustes menores están incluidos durante los 30 días de soporte; después se cotizan o entran en un plan de mantenimiento.` },
  { q: "¿Ofrecen mantenimiento?", a: POLITICAS.soporte },
  { q: "¿Puedo solicitar cambios?", a: POLITICAS.cambios },
  { q: "¿El dominio será mío?", a: POLITICAS.dominio },
  { q: "¿Qué sucede después de la entrega?", a: `Publicamos tu proyecto conectado a tu WhatsApp. ${POLITICAS.soporte}` },
  { q: "¿Hacen apps, sistemas e integraciones?", a: "Sí. Apps para Android y iPhone, sistemas a medida (ventas, inventario, reservas, fidelización), integraciones entre plataformas y asistentes con IA. Se cotizan sin costo según lo que necesites." },
  { q: "¿Venden correos corporativos?", a: `Sí, con tu dominio (como ${CORREO.ejemplo}). ${PLANES_CORREO.map((c) => `${c.nombre} ${soles(c.precio)}`).join(", ")}. ${CORREO.nota.replace(" · ", "; ")}.` },
  { q: "¿Puedo pedir varios servicios juntos?", a: "Sí. Web, app, sistema y asistente con IA: te cotizamos todo en una sola propuesta." },
];

/** Texto con los datos oficiales que recibe la IA de Nexo. Se arma solo desde lo de arriba. */
export function datosParaNexo(): string {
  return [
    "SERVICIOS (datos oficiales, no hay otros):",
    ...SERVICIOS.map((s) => `- ${s.paraNexo}`),
    "",
    `FORMA DE TRABAJO: ${FORMA_DE_TRABAJO.join(" → ")}. El cliente ve y aprueba el diseño antes de programar.`,
    "Se pueden pedir varios servicios juntos y se cotizan en una sola propuesta.",
    `CAMBIOS: ${POLITICAS.cambios}`,
    `ADMINISTRACIÓN: ${POLITICAS.administra}`,
    `DOMINIO: ${POLITICAS.dominio}`,
    `SOPORTE: ${POLITICAS.soporte}`,
    `PLAZOS: ${POLITICAS.plazos}`,
    `HOSTING: ${POLITICAS.hosting}`,
    `CORREO CORPORATIVO: ${CORREO.paraNexo}`,
    "FORMAS DE PAGO A NEXUSDV: no están publicadas; si preguntan, di que el equipo las explica al enviar la cotización.",
    // La promoción NO va aquí: app/api/chat/route.ts la agrega en cada mensaje con promoParaNexo().
  ].join("\n");
}

/** Opciones de "Servicio solicitado" en el formulario de contacto. La API acepta solo estas. */
export const OPCIONES_PROYECTO: string[] = [
  ...PLANES_WEB.map((p) => p.nombre),
  "App móvil",
  "Sistema personalizado",
  "API o integración",
  "Asistente con IA",
  "Correo corporativo",
  "Aún no lo sé",
];

/** Opciones de "Presupuesto aproximado" en el formulario. Solo orientan la cotización; no son precios. */
export const OPCIONES_PRESUPUESTO: string[] = [
  "Menos de S/ 1,000",
  "S/ 1,000 a S/ 3,000",
  "S/ 3,000 a S/ 6,000",
  "Más de S/ 6,000",
  "Aún no lo sé",
];
