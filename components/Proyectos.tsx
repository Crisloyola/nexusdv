import { CasosLista } from "./CasosLista";

/** Trabajos: lista editorial de proyectos entregados, con vista previa al pasar el mouse. Datos en lib/data.ts. */
export function Proyectos() {
  return (
    <section className="sec" id="proyectos" aria-labelledby="proyectos-t">
      <div className="wrap">
        <div className="sec__head rv">
          <p className="eyebrow">Trabajos</p>
          <h2 id="proyectos-t" className="tit tit--c"><b>Casos de éxito.</b> <span>En línea hoy: entra y míralos tú mismo.</span></h2>
        </div>
        <div className="rv"><CasosLista /></div>
      </div>
    </section>
  );
}
