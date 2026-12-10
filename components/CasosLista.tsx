"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { proyectos } from "@/lib/data";
import { Icon } from "./Icons";

/**
 * Trabajos como lista editorial: filas grandes numeradas. En escritorio, al pasar el mouse aparece una vista previa
 * que sigue al cursor; en celular cada fila muestra su captura. Cada fila abre el proyecto en línea.
 */
export function CasosLista() {
  const [on, setOn] = useState<number | null>(null);
  const prev = useRef<HTMLDivElement>(null);

  const mover = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !prev.current) return;
    const w = 360, h = 300, pad = 24;
    const x = Math.min(e.clientX + pad, window.innerWidth - w - pad);
    const y = Math.min(Math.max(e.clientY - h / 2, 80), window.innerHeight - h - pad);
    prev.current.style.transform = `translate(${x}px, ${y}px)`;
  };

  return (
    <div className="lista" onPointerMove={mover} onPointerLeave={() => setOn(null)}>
      <ol>
        {proyectos.map((p, i) => (
          <li key={p.nombre}>
            <a className={`fila${on === i ? " is-on" : ""}`} href={p.url} target="_blank" rel="noopener"
              onPointerEnter={(e) => e.pointerType === "mouse" && setOn(i)} onFocus={() => setOn(i)} onBlur={() => setOn(null)}>
              <span className="fila__n">{String(i + 1).padStart(2, "0")}</span>
              <span className="fila__t">{p.nombre}</span>
              <span className="fila__tipo">{p.etiqueta}</span>
              <span className="fila__ir"><Icon id="arr" /></span>
              <span className="fila__movil">
                <Image src={p.imgDesktop.src} width={p.imgDesktop.w} height={p.imgDesktop.h} alt={p.imgDesktop.alt} quality={80} sizes="92vw" />
                <small>{p.caso.resultado}</small>
              </span>
            </a>
          </li>
        ))}
      </ol>
      <div ref={prev} className={`lista__prev${on !== null ? " is-on" : ""}`} aria-hidden="true">
        {proyectos.map((p, i) => (
          <div key={p.nombre} className={`lista__card${on === i ? " is-on" : ""}`}>
            <Image src={p.imgDesktop.src} width={p.imgDesktop.w} height={p.imgDesktop.h} alt="" quality={80} sizes="360px" />
            <small>{p.caso.resultado}</small>
          </div>
        ))}
      </div>
    </div>
  );
}
