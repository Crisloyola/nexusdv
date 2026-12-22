// Piezas compartidas por las rutas que envían correo (suscripción y formulario de contacto).
import nodemailer from "nodemailer";

/** Límite simple por IP: `max` envíos cada `ventanaMs`. Vive en memoria de la instancia del servidor. */
export function crearLimite(max: number, ventanaMs: number) {
  const intentos = new Map<string, { inicio: number; cantidad: number }>();
  return function excede(request: Request) {
    const ahora = Date.now();
    for (const [ip, registro] of intentos) {
      if (ahora - registro.inicio >= ventanaMs) intentos.delete(ip);
    }
    const ip = request.headers.get("x-real-ip")?.trim()
      || request.headers.get("x-forwarded-for")?.split(",")[0]?.trim()
      || "desconocida";
    const registro = intentos.get(ip);
    if (registro && ahora - registro.inicio < ventanaMs) {
      if (registro.cantidad >= max) return true;
      registro.cantidad += 1;
      return false;
    }
    if (intentos.size >= 5000) return true;
    intentos.set(ip, { inicio: ahora, cantidad: 1 });
    return false;
  };
}

export function escaparHtml(valor: string) {
  const entidades: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  return valor.replace(/[&<>"']/g, (caracter) => entidades[caracter] ?? caracter);
}

export const CORREO_VALIDO = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Revisa que sea JSON, pequeño y enviado desde esta misma web. Devuelve una respuesta de error o null. */
export function revisarSolicitud(request: Request, maxBytes: number): Response | null {
  const tipo = request.headers.get("content-type")?.toLowerCase() ?? "";
  if (!tipo.includes("application/json")) return Response.json({ error: "Se requiere JSON" }, { status: 415 });
  const largo = Number(request.headers.get("content-length") ?? 0);
  if (largo > maxBytes) return Response.json({ error: "Solicitud demasiado grande" }, { status: 413 });
  const origen = request.headers.get("origin");
  if (origen) {
    let urlOrigen: URL;
    try { urlOrigen = new URL(origen); } catch { return Response.json({ error: "Origen no válido" }, { status: 403 }); }
    if (urlOrigen.host !== request.headers.get("host")) return Response.json({ error: "Origen no permitido" }, { status: 403 });
  }
  return null;
}

/** Transporte SMTP con las variables SMTP_*; null si falta configurarlo. */
export function crearTransporte() {
  const host = process.env.SMTP_HOST?.trim();
  const puerto = Number(process.env.SMTP_PORT || 465);
  const usuario = process.env.SMTP_USER?.trim();
  const clave = process.env.SMTP_PASSWORD;
  if (!host || !Number.isInteger(puerto) || puerto < 1 || puerto > 65535 || !usuario || !clave) return null;
  return nodemailer.createTransport({
    host,
    port: puerto,
    secure: process.env.SMTP_SECURE === undefined ? puerto === 465 : process.env.SMTP_SECURE === "true",
    auth: { user: usuario, pass: clave },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });
}

export const fechaLima = () => new Date().toLocaleString("es-PE", { timeZone: "America/Lima" });
