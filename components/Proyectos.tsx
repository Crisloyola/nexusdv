"use client";
import Image from "next/image";
import { useState } from "react";
import { CATEGORIAS, proyectos, type Categoria } from "@/lib/data";
import { Icon } from "./Icons";

type Filtro = "todos" | Categoria;
const FILTROS: { id: Filtro; label: string }[] = [
  { id: "todos", label: "Todos" },
  ...(Object.keys(CATEGORIAS) as Categoria[]).map((id) => ({ id, label: CATEGORIAS[id] })),
];

/**
 * Portafolio: casos reales con captura de escritorio + celular, el problema que resolvía, la solución,
 * lo que se desarrolló y el enlace al sitio en línea. Filtros por categoría. Todo sale de lib/data.ts; sin métricas inventadas.
 */
export function Proyectos() {
  const [filtro, setFiltro] = useState<Filtro>("todos");
  const lista = filtro === "todos" ? proyectos : proyectos.filter((p) => p.categoria === filtro);
  const cuenta = (f: Filtro) => (f === "todos" ? proyectos.length : proyectos.filter((p) => p.categoria === f).length);

  return (
    <section className="sec" id="proyectos" aria-labelledby="proyectos-t">
      <div className="wrap">
        <div className="sec__head sec__head--fila rv">
          <div className="sec__head-txt">
            <p className="eyebrow">Proyectos</p>
            <h2 id="proyectos-t" className="tit"><b>Proyectos reales.</b> <span>Entra y míralos funcionando.</span></h2>
          </div>
          <div className="filtros" role="group" aria-label="Filtrar proyectos por categoría">
            {FILTROS.map((f) => (
              <button key={f.id} type="button" className="filtros__b" aria-pressed={filtro === f.id} onClick={() => setFiltro(f.id)}>
                {f.label}<span>{cuenta(f.id)}</span>
              </button>
            ))}
          </div>
        </div>

        <p className="sr-only" aria-live="polite">{`${lista.length} proyectos`}</p>
        <div className="cs rv">
          {lista.map((p) => {
            const [categoria, tipo] = p.etiqueta.split(" · ");
            return (
              <article className="cs__c" key={`${filtro}-${p.nombre}`}>
                <a className="cs__img" href={`/proyectos/${p.slug}`} tabIndex={-1} aria-hidden="true">
                  <Image src={p.imgDesktop.src} width={p.imgDesktop.w} height={p.imgDesktop.h} alt="" quality={75}
                    sizes="(max-width: 860px) 92vw, 580px" />
                  <span className="cs__ph"><Image src={p.imgMovil.src} width={p.imgMovil.w} height={p.imgMovil.h} alt="" quality={75} sizes="100px" /></span>
                </a>
                <div className="cs__body">
                  <p className="cs__cat">{categoria}{tipo && <span>{tipo}</span>}</p>
                  <h3><a href={`/proyectos/${p.slug}`}>{p.nombre}</a></h3>
                  <p className="cs__d">{p.descripcion}</p>
                  <dl className="cs__caso">
                    <div><dt>El reto</dt><dd>{p.caso.problema}</dd></div>
                    <div><dt>La solución</dt><dd>{p.caso.solucion}</dd></div>
                  </dl>
                  <ul className="cs__f" aria-label={`Lo que desarrollamos para ${p.nombre}`}>
                    {p.datos.map((d) => <li key={d.t}><b>{d.t}</b>{d.v}</li>)}
                  </ul>
                  {p.tecnologias && p.tecnologias.length > 0 && (
                    <ul className="cs__tec" aria-label="Tecnologías">{p.tecnologias.map((t) => <li key={t}>{t}</li>)}</ul>
                  )}
                  <div className="cs__acc">
                    <a className="cs__a cs__a--1" href={`/proyectos/${p.slug}`}>
                      Ver ficha<span className="sr-only"> del proyecto {p.nombre}</span><Icon id="right" />
                    </a>
                    <a className="cs__a" href={p.url} target="_blank" rel="noopener" data-ubicacion={`proyecto_${p.dominio}`}>
                      Ver proyecto<span className="sr-only">: {p.nombre} en línea (se abre en otra pestaña)</span><Icon id="arr" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
