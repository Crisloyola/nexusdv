import { planes, waTexto } from "@/lib/data";
import { PROMOCION, promoActiva, soles } from "@/lib/servicios";
import { Icon } from "./Icons";

/** Llamado a la acción entre secciones: justo después de ver trabajos y testimonios, cuando hay más intención. */
export function CtaBanda() {
  const promo = promoActiva();
  const desde = Math.min(...planes.map((p) => p.precio));
  return (
    <section className="banda" aria-labelledby="banda-t">
      <div className="wrap">
        <div className="banda__in rv">
          <div className="banda__txt">
            <h2 id="banda-t">¿Quieres una web como estas?</h2>
            <p suppressHydrationWarning>{promo
              ? <>Aprovecha la {PROMOCION.nombre}: {PROMOCION.producto} a <b>{soles(PROMOCION.precio)}</b>, hasta el {PROMOCION.finTexto}.</>
              : <>Webs desde <b>{soles(desde)}</b>. Te enviamos la cotización sin costo.</>}</p>
          </div>
          <div className="banda__btns">
            <a className="btn btn--lime btn--lg" href={promo ? waTexto(PROMOCION.mensaje, "banda_promo") : waTexto("Hola, NEXUS. Vi sus proyectos y quiero cotizar mi web.", "banda_cotizar")} target="_blank" rel="noopener">
              <Icon id="wa" />{promo ? `Pedir la promo · ${soles(PROMOCION.precio)}` : "Cotizar por WhatsApp"}
            </a>
            <a className="btn btn--ghost btn--lg" href="#precios">Ver precios<Icon id="right" /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
