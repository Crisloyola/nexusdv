import type { CSSProperties } from "react";
import { contacto, waTexto } from "@/lib/data";
import { Icon } from "./Icons";

const FRASE = "Diseñamos y desarrollamos páginas web, apps y sistemas para negocios en Lima. Cada proyecto es a medida y termina en tu WhatsApp.";

/** Declaración del estudio: una frase grande cuyas palabras se encienden al hacer scroll. */
export function Estudio() {
  const palabras = FRASE.split(" ");
  return (
    <section className="sec estudio" id="estudio" aria-labelledby="estudio-t">
      <div className="wrap">
        <p className="eyebrow">Estudio</p>
        <h2 id="estudio-t" className="estudio__t" aria-label={FRASE}>
          {palabras.map((w, i) => (
            <span key={i} className="estudio__w" aria-hidden="true" style={{ "--i": i } as CSSProperties}>{w} </span>
          ))}
        </h2>
        <div className="estudio__pie rv">
          <a className="btn btn--lime btn--lg" href={contacto.whatsappLink} target="_blank" rel="noopener"><Icon id="wa" />Hablemos de tu proyecto</a>
          <a className="btn btn--ghost btn--lg" href={waTexto("Hola NEXUSDV, quiero cotizar un proyecto.")} target="_blank" rel="noopener">Pedir cotización<Icon id="right" /></a>
        </div>
      </div>
    </section>
  );
}
