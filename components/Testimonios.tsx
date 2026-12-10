import { testimonios } from "@/lib/data";
import { TestimoniosPila } from "./TestimoniosPila";

/**
 * Clientes: fila de logos que se intercambian con desenfoque y una pila de testimonios reales (lib/data.ts).
 * Si la lista está vacía, la sección no se muestra.
 */
export function Testimonios() {
  if (testimonios.length === 0) return null;
  return (
    <section className="sec" id="testimonios" aria-labelledby="testimonios-t">
      <div className="wrap">
        <div className="sec__head rv">
          <p className="eyebrow">Clientes</p>
          <h2 id="testimonios-t" className="tit tit--c"><b>No lo decimos nosotros.</b> <span>Lo dicen ellos.</span></h2>
        </div>
        <div className="rv"><TestimoniosPila items={testimonios} /></div>
      </div>
    </section>
  );
}
