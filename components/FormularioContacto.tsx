"use client";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { contacto } from "@/lib/data";
import { OPCIONES_PRESUPUESTO, OPCIONES_PROYECTO } from "@/lib/servicios";
import { Icon } from "./Icons";
import { medir } from "./Medicion";

type Campos = { nombre: string; empresa: string; correo: string; telefono: string; proyecto: string; presupuesto: string; mensaje: string };
type Errores = Partial<Record<keyof Campos, string>>;
const VACIO: Campos = { nombre: "", empresa: "", correo: "", telefono: "", proyecto: "", presupuesto: "", mensaje: "" };

function validar(c: Campos): Errores {
  const e: Errores = {};
  if (c.nombre.trim().length < 2) e.nombre = "Escribe tu nombre.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(c.correo.trim())) e.correo = "Escribe un correo válido. Ejemplo: nombre@empresa.com.";
  if (c.telefono.trim() && !/^[+\d][\d\s()-]{5,28}$/.test(c.telefono.trim())) e.telefono = "Escribe solo números. Ejemplo: 987 654 321.";
  if (!c.proyecto) e.proyecto = "Elige un servicio.";
  if (c.mensaje.trim().length < 10) e.mensaje = "Cuéntanos un poco más (mínimo 10 letras).";
  return e;
}

/**
 * Formulario de cotización. Envía un correo real al equipo (app/api/contacto) y nunca le escribe a la persona.
 * Anti-spam: campo trampa, tiempo mínimo de llenado, límite por IP y verificación de origen en el servidor.
 */
export function FormularioContacto() {
  const id = useId();
  const [c, setC] = useState<Campos>(VACIO);
  const [err, setErr] = useState<Errores>({});
  const [estado, setEstado] = useState<"" | "enviando" | "ok">("");
  const [errEnvio, setErrEnvio] = useState("");
  const inicio = useRef(0);
  useEffect(() => { inicio.current = Date.now(); }, []);

  const campo = (k: keyof Campos) => ({
    id: `${id}-${k}`,
    name: k,
    value: c[k],
    "aria-invalid": err[k] ? true : undefined,
    "aria-describedby": err[k] ? `${id}-${k}-e` : undefined,
    onChange: (ev: { target: { value: string } }) => { setC({ ...c, [k]: ev.target.value }); setErr({ ...err, [k]: undefined }); setErrEnvio(""); },
  });
  const error = (k: keyof Campos) => err[k] && <span className="fc__e" id={`${id}-${k}-e`}>{err[k]}</span>;

  const enviar = async (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const form = ev.currentTarget;
    const e = validar(c);
    setErr(e); setErrEnvio("");
    const primero = Object.keys(e)[0];
    if (primero) { document.getElementById(`${id}-${primero}`)?.focus(); return; }
    setEstado("enviando");
    try {
      const r = await fetch("/api/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...c, website: new FormData(form).get("website"), t: Date.now() - inicio.current }),
      });
      if (!r.ok) {
        setEstado("");
        setErrEnvio(r.status === 429 ? "Ya recibimos un mensaje reciente desde aquí. Espera unos minutos o escríbenos por WhatsApp." : "No pudimos enviar tu mensaje. Escríbenos por WhatsApp o a " + contacto.correo + ".");
        return;
      }
      setEstado("ok");
      medir("generate_lead", { formulario: "cotizacion", proyecto: c.proyecto, presupuesto: c.presupuesto || "sin_dato" });
    } catch {
      setEstado("");
      setErrEnvio("No pudimos conectar. Revisa tu conexión o escríbenos por WhatsApp.");
    }
  };

  return (
    <section className="fc rv" id="cotizar" aria-labelledby={`${id}-t`}>
      <div className="fc__intro">
        <p className="eyebrow">Solicitar cotización</p>
        <h2 className="fc__h" id={`${id}-t`}>Cuéntanos tu proyecto.</h2>
        <p className="fc__p">Te respondemos con tu cotización, sin costo y sin compromiso. Si prefieres, escríbenos directo por WhatsApp.</p>
        <ul className="fc__lista">
          <li><Icon id="chk" />Antes de programar, apruebas el diseño.</li>
          <li><Icon id="chk" />Te respondemos por correo o WhatsApp, como prefieras.</li>
          <li><Icon id="chk" />Usamos tus datos solo para responderte.</li>
        </ul>
        <a className="btn btn--ghost fc__wa" href={contacto.whatsappLink} target="_blank" rel="noopener" data-ubicacion="formulario_alternativa">
          <Icon id="wa" />Prefiero WhatsApp
        </a>
      </div>

      {estado === "ok" ? (
        <div className="fc__ok" role="status" aria-live="polite">
          <Icon id="chk" />
          <h3>¡Gracias, {c.nombre.trim().split(" ")[0]}! Recibimos tu solicitud.</h3>
          <p>Te responderemos a <b>{c.correo.trim()}</b>{c.telefono.trim() ? " o por WhatsApp" : ""}. Si te urge, escríbenos directo:</p>
          <a className="btn btn--lime" href={contacto.whatsappLink} target="_blank" rel="noopener" data-ubicacion="formulario_gracias"><Icon id="wa" />Escribir por WhatsApp</a>
        </div>
      ) : (
        <form className="fc__form" onSubmit={enviar} noValidate>
          <div className="fc__f">
            <label htmlFor={`${id}-nombre`}>Nombre completo</label>
            <input {...campo("nombre")} type="text" autoComplete="name" maxLength={80} placeholder="Tu nombre y apellido" />
            {error("nombre")}
          </div>
          <div className="fc__f">
            <label htmlFor={`${id}-empresa`}>Empresa o negocio <small>(opcional)</small></label>
            <input {...campo("empresa")} type="text" autoComplete="organization" maxLength={100} placeholder="Nombre de tu negocio" />
          </div>
          <div className="fc__f">
            <label htmlFor={`${id}-correo`}>Correo electrónico</label>
            <input {...campo("correo")} type="email" inputMode="email" autoComplete="email" maxLength={254} placeholder="nombre@empresa.com" />
            {error("correo")}
          </div>
          <div className="fc__f">
            <label htmlFor={`${id}-telefono`}>WhatsApp <small>(opcional)</small></label>
            <input {...campo("telefono")} type="tel" inputMode="tel" autoComplete="tel" maxLength={30} placeholder="987 654 321" />
            {error("telefono")}
          </div>
          <div className="fc__f">
            <label htmlFor={`${id}-proyecto`}>Servicio solicitado</label>
            <select {...campo("proyecto")} required>
              <option value="" disabled>Elige un servicio</option>
              {OPCIONES_PROYECTO.map((o) => <option key={o} value={o}>{o}</option>)}
            </select>
            {error("proyecto")}
          </div>
          <div className="fc__f">
            <label htmlFor={`${id}-presupuesto`}>Presupuesto aproximado <small>(opcional)</small></label>
            <select {...campo("presupuesto")}>
              <option value="">Prefiero no decirlo</option>
              {OPCIONES_PRESUPUESTO.map((o) => <option key={o} value={o}>{o}</option>)}
            </select>
          </div>
          <div className="fc__f fc__f--full">
            <label htmlFor={`${id}-mensaje`}>Descripción del proyecto</label>
            <textarea {...campo("mensaje")} rows={4} maxLength={2000} placeholder="Ejemplo: tengo una pastelería y quiero una web con catálogo y pedidos por WhatsApp." />
            {error("mensaje")}
          </div>
          <div className="fc__trap" aria-hidden="true">
            <label htmlFor={`${id}-website`}>Deja este campo vacío</label>
            <input id={`${id}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" />
          </div>
          {errEnvio && <p className="fc__e fc__f--full" role="alert">{errEnvio} <a href={contacto.whatsappLink} target="_blank" rel="noopener">Abrir WhatsApp</a></p>}
          <div className="fc__pie fc__f--full">
            <button className="btn btn--lime btn--lg" type="submit" disabled={estado === "enviando"}>
              {estado === "enviando" ? "Enviando…" : <>Enviar solicitud<Icon id="arr" /></>}
            </button>
            <small>Al enviar aceptas nuestra <a href="/privacidad">política de privacidad</a>.</small>
          </div>
        </form>
      )}
    </section>
  );
}
