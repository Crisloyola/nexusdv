import { preguntas } from "@/lib/data";
import { PROMOCION, promoActiva, soles } from "@/lib/servicios";
import { AbrirNexo } from "./AbrirNexo";

/** Preguntas frecuentes en acordeón (una abierta a la vez). Son las mismas que lee Google en los datos estructurados. */
export function Preguntas() {
  const promo = promoActiva();
  return (
    <section className="sec" id="preguntas" aria-labelledby="preguntas-t">
      <div className="wrap faq">
        <div className="faq__head rv">
          <p className="eyebrow">Preguntas frecuentes</p>
          <h2 id="preguntas-t" className="tit"><b>¿Tienes dudas?</b> <span>Aquí están las respuestas.</span></h2>
          <p className="faq__p">¿No encuentras la tuya? Nexo, nuestro asistente, responde al instante.</p>
          <AbrirNexo className="btn btn--ghost btn--lg">Preguntarle a Nexo</AbrirNexo>
        </div>
        <div className="faq__list rv">
          {preguntas.map((f, i) => (
            <details key={f.q} name="faq" open={i === 0}>
              <summary><span className="faq__n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>{f.q}</summary>
              <p>{f.a}{i === 0 && promo && <span data-promo="">{` Hasta el ${PROMOCION.finTexto}, la ${PROMOCION.nombre} deja la ${PROMOCION.producto} en ${soles(PROMOCION.precio)} (precio normal ${soles(PROMOCION.precioNormal)}).`}</span>}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
