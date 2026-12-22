import { waTexto } from "@/lib/data";
import { PROMOCION, precioMinimo, promoActiva, soles } from "@/lib/servicios";
import { Icon } from "./Icons";

/**
 * Llamado a la acción entre secciones: justo después de ver trabajos y testimonios, cuando hay más intención.
 * Con promo vigente se renderizan las dos versiones: la de la promo (data-promo) y la normal (data-sin-promo).
 * Un script en app/layout.tsx oculta la de la promo apenas vence, aunque el HTML en caché sea anterior.
 */
export function CtaBanda() {
  const promo = promoActiva();
  const normal = {
    texto: <>Webs desde <b>{soles(precioMinimo())}</b>. Te enviamos la cotización sin costo.</>,
    boton: (
      <a className="btn btn--lime btn--lg" href={waTexto("Hola NEXUSDV, vi sus proyectos y quiero cotizar mi web.", "banda_cotizar")} target="_blank" rel="noopener"
        data-ubicacion="banda" {...(promo ? { "data-sin-promo": "" } : {})}>
        <Icon id="wa" />Cotizar por WhatsApp
      </a>
    ),
  };
  return (
    <section className="banda" aria-labelledby="banda-t">
      <div className="wrap">
        <div className="banda__in rv">
          <div className="banda__txt">
            <h2 id="banda-t">¿Quieres una web como estas?</h2>
            {promo && <p data-promo="">Aprovecha la {PROMOCION.nombre}: {PROMOCION.producto} a <b>{soles(PROMOCION.precio)}</b>, hasta el {PROMOCION.finTexto}.</p>}
            <p {...(promo ? { "data-sin-promo": "" } : {})}>{normal.texto}</p>
          </div>
          <div className="banda__btns">
            {promo && (
              <a className="btn btn--lime btn--lg" href={waTexto(PROMOCION.mensaje, "banda_promo")} target="_blank" rel="noopener" data-promo="" data-ubicacion="banda_promo">
                <Icon id="wa" />Pedir la promo · {soles(PROMOCION.precio)}
              </a>
            )}
            {normal.boton}
            <a className="btn btn--ghost btn--lg" href="#precios">Ver precios<Icon id="right" /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
