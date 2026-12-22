import type { CSSProperties } from "react";
import { PASOS } from "@/lib/servicios";

/** Proceso en 4 etapas: tarjetas que se apilan una sobre otra mientras haces scroll (position: sticky). Textos en PASOS. */
export function Pasos() {
  return (
    <section className="sec" id="proceso" aria-labelledby="proceso-t">
      <div className="wrap">
        <div className="sec__head rv">
          <p className="eyebrow">Proceso de trabajo</p>
          <h2 id="proceso-t" className="tit"><b>De la idea a publicado, en {PASOS.length} etapas.</b> <span>Ves y apruebas el diseño antes de programar.</span></h2>
        </div>
        <ol className="stack">
          {PASOS.map((s, i) => (
            <li className={`stack__c stack__c--${i + 1}`} key={s.t} style={{ "--i": i } as CSSProperties}>
              <span className="stack__n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <div className="stack__txt">
                <h3>{s.t}</h3>
                <p>{s.p}</p>
                <span className="step__m">{s.m}</span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
