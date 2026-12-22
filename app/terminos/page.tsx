import type { Metadata } from "next";
import { contacto } from "@/lib/data";
import { NOTA_PRECIOS, POLITICAS, RENOVACIONES } from "@/lib/servicios";
import { Logo } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Términos y condiciones · NEXUSDV",
  description: "Condiciones de los servicios de NEXUSDV: cotización, diseño, cambios, plazos, dominio, hosting, soporte y mantenimiento.",
  alternates: { canonical: "/terminos" },
};

/**
 * Términos y condiciones. Cada condición sale de POLITICAS / RENOVACIONES (lib/servicios.ts), las mismas que
 * usan Precios, Preguntas y Nexo. Si cambia una política, se actualiza sola aquí.
 * Revisión legal pendiente: el dueño debe confirmar este texto antes de considerarlo definitivo.
 */
export default function Terminos() {
  return (
    <main className="legal">
      <div className="wrap legal__in">
        <a className="logo" href="/" aria-label="NEXUSDV, volver al inicio"><i><Logo /></i>NEXUSDV</a>
        <h1>Términos y condiciones</h1>
        <p className="legal__fecha">Última actualización: 21 de diciembre de 2026</p>

        <h2>Quiénes somos</h2>
        <p>NEXUSDV es un estudio de diseño y desarrollo digital en {contacto.ciudad}. Estos términos describen cómo trabajamos los proyectos de páginas web, aplicaciones, sistemas, integraciones, asistentes con IA y correo corporativo. Para cualquier consulta escríbenos a <a href={`mailto:${contacto.correo}`}>{contacto.correo}</a>.</p>

        <h2>Cotización y contratación</h2>
        <ul>
          <li>La cotización es sin costo y sin compromiso. {NOTA_PRECIOS}.</li>
          <li>Los precios publicados están en soles (PEN). Los planes marcados como &quot;desde&quot; y los proyectos a medida se confirman en la cotización.</li>
          <li>Las promociones solo son válidas dentro de las fechas que indica la web.</li>
          <li>La forma y el calendario de pago se acuerdan por escrito en la cotización, antes de empezar.</li>
        </ul>

        <h2>Diseño y cambios</h2>
        <p>Primero te mostramos el diseño y lo apruebas antes de programar. {POLITICAS.cambios}</p>

        <h2>Plazos</h2>
        <p>{POLITICAS.plazos} Los plazos pueden moverse si faltan textos, imágenes o accesos que debe entregar el cliente.</p>

        <h2>Dominio y hosting</h2>
        <ul>
          <li>{POLITICAS.dominio}</li>
          {RENOVACIONES.map((r) => <li key={r}>{r}</li>)}
        </ul>

        <h2>Administración, soporte y mantenimiento</h2>
        <ul>
          <li>{POLITICAS.administra}</li>
          <li>{POLITICAS.soporte}</li>
        </ul>

        <h2>Datos personales</h2>
        <p>El uso de tus datos se explica en nuestra <a href="/privacidad">política de privacidad</a>.</p>

        <h2>Ley aplicable</h2>
        <p>Estos términos se rigen por las leyes de la República del Perú.</p>

        <p className="legal__volver"><a href="/">← Volver al inicio</a></p>
      </div>
    </main>
  );
}
