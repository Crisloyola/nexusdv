"use client";
import { useRef, useState } from "react";
import { contacto, waTexto } from "@/lib/data";
import { SERVICIOS } from "@/lib/servicios";
import { abrirNexo } from "./Asistente";
import { Icon, Logo } from "./Icons";
import { WaChat } from "./WaDemo";
import { abrirCookies } from "./AvisoCookies";
import { FormularioContacto } from "./FormularioContacto";
import { NAV } from "./Header";

/** Botón que copia el correo. Si el navegador no deja copiar, selecciona el texto para copiarlo a mano. */
function Copiar({ texto }: { texto: string }) {
  const [estado, setEstado] = useState("Copiar");
  const ref = useRef<HTMLButtonElement>(null);
  const seleccionar = () => {
    const b = ref.current?.previousElementSibling;
    if (!b) return;
    const r = document.createRange(); r.selectNodeContents(b);
    const s = window.getSelection(); s?.removeAllRanges(); s?.addRange(r);
    setEstado("Seleccionado");
  };
  const copiar = () => {
    const listo = () => { setEstado("Copiado"); setTimeout(() => setEstado("Copiar"), 1800); };
    try { navigator.clipboard.writeText(texto).then(listo, seleccionar); } catch { seleccionar(); }
  };
  return <button ref={ref} className="copy" type="button" onClick={copiar} aria-live="polite">{estado}</button>;
}

const WA_CIERRE = waTexto("Hola, NEXUS. Vengo de su web y quiero hablar de mi proyecto.", "cierre");

/** Cierre de la página: llamado final, formulario de cotización, datos de contacto y pie con enlaces. */
export function Contacto() {
  return (
    <footer className="end" id="contacto">
      <div className="wrap">
        <div className="cta rv">
          <p className="eyebrow eyebrow--ink">¿Tienes un proyecto?</p>
          <h2 className="cta__h">Hablemos de tu proyecto.</h2>
          <p className="cta__p">Transformamos tus ideas en soluciones digitales. Cuéntanos qué necesitas y te enviamos una cotización sin costo.</p>
          <div className="cta__btns">
            <a className="btn btn--ink btn--lg" href={WA_CIERRE} target="_blank" rel="noopener" data-ubicacion="cierre"><Icon id="wa" />Escribir por WhatsApp</a>
            <a className="btn btn--ghost-ink btn--lg" href="#cotizar">Llenar el formulario</a>
          </div>
          <WaChat />
        </div>

        <FormularioContacto />

        <div className="rows" role="list">
          <div className="crow" role="listitem"><span className="crow__k">WhatsApp</span><b>Contáctanos ahora</b><a href={contacto.whatsappLink} target="_blank" rel="noopener" data-ubicacion="contacto_fila">Abrir chat</a></div>
          <div className="crow" role="listitem"><span className="crow__k">Correo</span><b>{contacto.correo}</b><Copiar texto={contacto.correo} /></div>
          <div className="crow" role="listitem"><span className="crow__k">Instagram</span><b>{contacto.instagram}</b><a href={contacto.instagramLink} target="_blank" rel="noopener">Ver perfil</a></div>
        </div>

        <div className="pie">
          <div className="pie__marca">
            <a className="logo" href="#inicio" aria-label="NEXUSDV, volver al inicio"><i><Logo /></i>NEXUSDV</a>
            <p>Desarrollo digital en {contacto.ciudad}. Transformamos tus ideas en soluciones digitales: webs, apps, sistemas, integraciones e IA.</p>
            <div className="pie__redes">
              <a href={contacto.instagramLink} target="_blank" rel="noopener" aria-label="Instagram de NEXUSDV"><Icon id="ig" /></a>
              <a href={contacto.whatsappLink} target="_blank" rel="noopener" aria-label="WhatsApp de NEXUSDV" data-ubicacion="pie_redes"><Icon id="wa" /></a>
              <a href={`mailto:${contacto.correo}`} aria-label="Correo de NEXUSDV"><Icon id="mail" /></a>
            </div>
          </div>
          <nav className="pie__col" aria-label="Navegación del pie">
            <h2>Navegación</h2>
            <ul>{NAV.map((n) => <li key={n.href}><a href={n.href}>{n.label}</a></li>)}<li><a href="#preguntas">Preguntas frecuentes</a></li></ul>
          </nav>
          <div className="pie__col">
            <h2>Servicios</h2>
            <ul>{SERVICIOS.map((s) => <li key={s.id}><a href="#servicios">{s.titulo}</a></li>)}<li><a href="#correo">Correo corporativo</a></li></ul>
          </div>
          <div className="pie__col">
            <h2>Contacto</h2>
            <ul>
              <li><a href={contacto.whatsappLink} target="_blank" rel="noopener" data-ubicacion="pie_contacto">Escríbenos por WhatsApp</a></li>
              <li><a href={`mailto:${contacto.correo}`}>{contacto.correo}</a></li>
              <li><a href={contacto.instagramLink} target="_blank" rel="noopener">Instagram {contacto.instagram}</a></li>
              <li><span>{contacto.ciudad}</span></li>
            </ul>
          </div>
        </div>

        <div className="foot">
          <span>© {new Date().getFullYear()} NEXUSDV · Todos los derechos reservados.</span>
          <span className="foot__legal">
            <a href="/privacidad">Política de privacidad</a>
            <a href="/terminos">Términos y condiciones</a>
            <button type="button" onClick={abrirCookies}>Cookies</button>
            <button type="button" onClick={abrirNexo}>Hablar con Nexo</button>
          </span>
        </div>
      </div>
    </footer>
  );
}
