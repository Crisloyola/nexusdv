import { contacto } from "@/lib/data";
import { OPCIONES_PRESUPUESTO, OPCIONES_PROYECTO } from "@/lib/servicios";
import { CORREO_VALIDO, crearLimite, crearTransporte, escaparHtml, fechaLima, revisarSolicitud } from "@/lib/correo";

export const runtime = "nodejs";

// Formulario de contacto: avisa al equipo por correo. No escribe a la persona (evita que usen la web para mandar spam).
const excedeLimite = crearLimite(3, 15 * 60 * 1000);

const texto = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max + 1) : "");

export async function POST(request: Request) {
  const rechazo = revisarSolicitud(request, 8192);
  if (rechazo) return rechazo;

  let cuerpo: Record<string, unknown>;
  try { cuerpo = await request.json(); } catch { return Response.json({ error: "JSON no válido" }, { status: 400 }); }
  if (!cuerpo || typeof cuerpo !== "object") return Response.json({ error: "Solicitud no válida" }, { status: 400 });
  // trampa para robots: campo invisible "nx_hp" (antes "website"; se aceptan los dos por páginas en caché)
  if (texto(cuerpo.nx_hp, 200) || texto(cuerpo.website, 200)) return Response.json({ ok: true });
  // Tiempo mínimo de llenado: una persona tarda más de 3 segundos; un robot no. Se responde "ok" para no darle pistas.
  if (typeof cuerpo.t === "number" && cuerpo.t >= 0 && cuerpo.t < 3000) return Response.json({ ok: true });

  const nombre = texto(cuerpo.nombre, 80);
  const correo = texto(cuerpo.correo, 254).toLowerCase();
  const telefono = texto(cuerpo.telefono, 30);
  const empresa = texto(cuerpo.empresa, 100);
  const presupuesto = texto(cuerpo.presupuesto, 40);
  const proyecto = texto(cuerpo.proyecto, 80);
  const mensaje = texto(cuerpo.mensaje, 2000);

  if (nombre.length < 2 || nombre.length > 80) return Response.json({ error: "Escribe tu nombre" }, { status: 400 });
  if (correo.length > 254 || !CORREO_VALIDO.test(correo)) return Response.json({ error: "Escribe un correo válido" }, { status: 400 });
  if (telefono && !/^[+\d][\d\s()-]{5,28}$/.test(telefono)) return Response.json({ error: "Escribe un número válido" }, { status: 400 });
  if (empresa.length > 100) return Response.json({ error: "El nombre de la empresa es muy largo" }, { status: 400 });
  if (!OPCIONES_PROYECTO.includes(proyecto)) return Response.json({ error: "Elige qué necesitas" }, { status: 400 });
  if (presupuesto && !OPCIONES_PRESUPUESTO.includes(presupuesto)) return Response.json({ error: "Elige un presupuesto de la lista" }, { status: 400 });
  if (mensaje.length < 10 || mensaje.length > 2000) return Response.json({ error: "Cuéntanos un poco más de tu proyecto" }, { status: 400 });

  if (excedeLimite(request)) return Response.json({ error: "Espera un momento antes de volver a intentarlo" }, { status: 429 });

  const transporte = crearTransporte();
  if (!transporte) return Response.json({ error: "El correo no está configurado" }, { status: 503 });

  const filas: [string, string][] = [["Nombre", nombre], ["Empresa", empresa || "—"], ["Correo", correo], ["WhatsApp / teléfono", telefono || "—"], ["Servicio", proyecto], ["Presupuesto", presupuesto || "—"], ["Fecha", fechaLima()]];
  try {
    await transporte.sendMail({
      from: { name: "NEXUSDV · Web", address: contacto.correo },
      to: contacto.correo,
      replyTo: { name: nombre, address: correo },
      subject: `Nueva cotización: ${proyecto} · ${nombre}${empresa ? ` (${empresa})` : ""}`,
      text: `Llegó una solicitud desde el formulario de la web.\n\n${filas.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nMensaje:\n${mensaje}`,
      html: `<p>Llegó una solicitud desde el formulario de la web.</p><table cellpadding="4">${filas
        .map(([k, v]) => `<tr><td><b>${k}</b></td><td>${escaparHtml(v)}</td></tr>`).join("")}</table><p><b>Mensaje:</b></p><p style="white-space:pre-wrap">${escaparHtml(mensaje)}</p><p>Responde a este correo para contestarle directamente.</p>`,
    });
    return Response.json({ ok: true });
  } catch (error) {
    console.error("contacto:", error);
    return Response.json({ error: "No se pudo enviar el mensaje" }, { status: 502 });
  } finally {
    transporte.close();
  }
}
