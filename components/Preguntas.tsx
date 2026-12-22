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
              <p>{f.a}</p>
              {/* Notas de la promo: solo mientras está vigente (data-promo se oculta sola al vencer; ver app/layout.tsx). */}
              {promo && i === 0 && <p className="faq__promo" data-promo=""><b>{PROMOCION.nombre}:</b> {PROMOCION.producto} por 1 año a {soles(PROMOCION.precio)} en lugar de {soles(PROMOCION.precioNormal)}, hasta el {PROMOCION.finLargo}. {PROMOCION.condiciones}</p>}
              {promo && /dominio y hosting/.test(f.q) && <p className="faq__promo" data-promo=""><b>{PROMOCION.nombre}:</b> hasta el {PROMOCION.finLargo}, la {PROMOCION.plan.nombre} incluye dominio .com por 1 año. Fuera de la promo, en la {PROMOCION.plan.nombre} regular el dominio es opcional y se cotiza aparte. {PROMOCION.condiciones}</p>}
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
