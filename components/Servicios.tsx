import { ServiciosLista } from "./ServiciosLista";

/** Qué hacemos: lista numerada; al elegir un servicio se ve su detalle y un trabajo real. Textos y precios en lib/servicios.ts. */
export function Servicios() {
  return (
    <section className="sec" id="servicios" aria-labelledby="servicios-t">
      <div className="wrap">
        <div className="sec__head rv">
          <p className="eyebrow">Qué hacemos</p>
          <h2 id="servicios-t" className="tit tit--c"><b>Servicios.</b> <span>Todo se cotiza sin costo.</span></h2>
        </div>
        <div className="rv"><ServiciosLista /></div>
      </div>
    </section>
  );
}
