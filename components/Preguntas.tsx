import { preguntas } from "@/lib/data";
import { confianza } from "@/lib/servicios";
import { AbrirNexo } from "./AbrirNexo";

/** Preguntas frecuentes (las mismas que lee Google en los datos estructurados) más las de confianza. */
export function Preguntas() {
  const lista = [...preguntas, ...confianza("").slice(1)];
  return (
    <section className="sec" id="preguntas" aria-labelledby="preguntas-t">
      <div className="wrap faq">
        <div className="faq__head rv">
          <p className="eyebrow">Preguntas</p>
          <h2 id="preguntas-t" className="tit tit--c"><b>¿Necesitas respuestas?</b> <span>Nexo responde al instante.</span></h2>
          <AbrirNexo className="btn btn--ghost btn--lg">Preguntarle a Nexo</AbrirNexo>
        </div>
        <div className="faq__list rv">
          {lista.map((f, i) => (
            <details key={f.q} name="faq" open={i === 0}><summary><span className="faq__n">{String(i + 1).padStart(2, "0")}</span>{f.q}</summary><p>{f.a}</p></details>
          ))}
        </div>
      </div>
    </section>
  );
}
