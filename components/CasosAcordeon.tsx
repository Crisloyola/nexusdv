"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { proyectos } from "@/lib/data";
import { Icon } from "./Icons";

/**
 * Casos de éxito como acordeón de paneles: uno abierto y los demás en tira vertical.
 * Escritorio: se abre al pasar el mouse o al hacer clic. Celular/tablet: paneles apilados que se abren con un toque.
 */
export function CasosAcordeon() {
  const [on, setOn] = useState(0);
  const espera = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(espera.current), []);

  // Con mouse en escritorio, un pequeño retraso evita que el panel salte al cruzar el cursor.
  const entrar = (i: number, e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || window.innerWidth <= 960) return;
    clearTimeout(espera.current);
    espera.current = setTimeout(() => setOn(i), 110);
  };
  const salir = () => clearTimeout(espera.current);

  return (
    <div className="acc" onPointerLeave={salir}>
      {proyectos.map((p, i) => {
        const abierto = i === on;
        return (
          <article key={p.nombre} className={`acc__i${abierto ? " is-on" : ""}`} onPointerEnter={(e) => entrar(i, e)}>
            <button type="button" className="acc__btn" id={`caso-b${i}`} aria-expanded={abierto} aria-controls={`caso-p${i}`} onClick={() => setOn(i)}>
              <span className="acc__n">{String(i + 1).padStart(2, "0")}</span>
              <span className="acc__t">{p.nombre}</span>
              <span className="acc__tipo">{p.etiqueta}</span>
              <span className="acc__plus" aria-hidden="true" />
            </button>
            <div className="acc__body" id={`caso-p${i}`} role="region" aria-labelledby={`caso-b${i}`} inert={!abierto}>
              <div className="acc__in">
                <div className="acc__media">
                  <span className="acc__win">
                    <span className="case__bar"><i /><i /><i /><span>{p.dominio}</span></span>
                    <Image src={p.imgDesktop.src} width={p.imgDesktop.w} height={p.imgDesktop.h} alt={p.imgDesktop.alt} quality={85} sizes="(max-width: 960px) 92vw, 560px" />
                  </span>
                  <span className="acc__ph">
                    <Image src={p.imgMovil.src} width={p.imgMovil.w} height={p.imgMovil.h} alt={p.imgMovil.alt} quality={85} sizes="140px" />
                  </span>
                </div>
                <div className="acc__txt">
                  <dl className="caso">
                    <div><dt>Solución</dt><dd>{p.caso.solucion}</dd></div>
                    <div className="caso__res"><dt>Resultado</dt><dd>{p.caso.resultado}</dd></div>
                  </dl>
                  <a className="btn btn--ghost" href={p.url} target="_blank" rel="noopener">{p.urlTexto}<Icon id="arr" /></a>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
