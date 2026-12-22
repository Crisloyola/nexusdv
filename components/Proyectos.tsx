import Image from "next/image";
import { proyectos } from "@/lib/data";
import { Icon } from "./Icons";

/**
 * Portafolio en formato caso de estudio: captura de escritorio + celular, categoría, descripción,
 * funcionalidades entregadas y enlace al sitio en línea. Todo sale de lib/data.ts; sin métricas inventadas.
 */
export function Proyectos() {
  return (
    <section className="sec" id="proyectos" aria-labelledby="proyectos-t">
      <div className="wrap">
        <div className="sec__head rv">
          <p className="eyebrow">Proyectos</p>
          <h2 id="proyectos-t" className="tit tit--c"><b>Casos de éxito.</b> <span>Todos están en línea: entra y míralos.</span></h2>
        </div>
        <div className="cs">
          {proyectos.map((p) => {
            const [categoria, tipo] = p.etiqueta.split(" · ");
            return (
              <article className="cs__c rv" key={p.nombre}>
                <a className="cs__img" href={p.url} target="_blank" rel="noopener" tabIndex={-1} aria-hidden="true">
                  <Image src={p.imgDesktop.src} width={p.imgDesktop.w} height={p.imgDesktop.h} alt="" quality={80}
                    sizes="(max-width: 860px) 92vw, 600px" />
                  <span className="cs__ph"><Image src={p.imgMovil.src} width={p.imgMovil.w} height={p.imgMovil.h} alt="" quality={80} sizes="96px" /></span>
                </a>
                <div className="cs__body">
                  <p className="cs__cat">{categoria}{tipo && <span>{tipo}</span>}</p>
                  <h3>{p.nombre}</h3>
                  <p className="cs__d">{p.descripcion}</p>
                  <ul className="cs__f" aria-label={`Lo que desarrollamos para ${p.nombre}`}>
                    {p.datos.map((d) => <li key={d.t}><b>{d.t}</b>{d.v}</li>)}
                  </ul>
                  <a className="cs__a" href={p.url} target="_blank" rel="noopener">
                    Ver proyecto<span className="sr-only">: {p.nombre} (se abre en otra pestaña)</span><Icon id="arr" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
