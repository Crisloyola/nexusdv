import { AbrirNexo } from "./AbrirNexo";
import { NexoCara } from "./Icons";

/** Sección de Nexo: qué hace el asistente y cómo abrirlo. La demo funcionando está en la vitrina. */
export function NexoSeccion() {
  return (
    <section className="sec" id="nexo" aria-labelledby="nexo-t">
      <div className="wrap">
        <div className="nexo rv">
          <span className="nexo__cara" aria-hidden="true"><NexoCara /></span>
          <p className="eyebrow">Asistente con IA</p>
          <h2 id="nexo-t" className="tit tit--c"><b>Pregúntale a Nexo ahora mismo.</b></h2>
          <p className="sec__p">Responde tus dudas a cualquier hora y te pasa con una persona por WhatsApp.</p>
          <AbrirNexo className="btn btn--light btn--lg">Hablar con Nexo</AbrirNexo>
        </div>
      </div>
    </section>
  );
}
