"use client";
import Image from "next/image";
import { useState } from "react";
import type { Testimonio } from "@/lib/data";

/** Testimonios como una frase grande a la vez, con contador "01 / 04" y flechas (teclado: izquierda y derecha). */
export function TestimoniosPila({ items }: { items: Testimonio[] }) {
  const [a, setA] = useState(0);
  const n = items.length;
  const ir = (d: number) => setA((v) => (v + d + n) % n);
  const t = items[a];
  const dos = (x: number) => String(x).padStart(2, "0");

  return (
    <div className="quote" role="group" aria-roledescription="carrusel" aria-label="Testimonios de clientes"
      onKeyDown={(e) => { if (e.key === "ArrowRight") ir(1); else if (e.key === "ArrowLeft") ir(-1); }}>
      <div className="quote__cuenta" aria-hidden="true"><b>{dos(a + 1)}</b> / {dos(n)}</div>
      <figure className="quote__f" key={a} aria-live="polite">
        <blockquote>“{t.texto}”</blockquote>
        <figcaption>
          {t.logo ? (
            <Image className="testi__av testi__av--logo" src={t.logo} width={44} height={44} alt={`Logo de ${t.negocio}`} />
          ) : (
            <span className="testi__av" aria-hidden="true">{(t.nombre ?? t.negocio)[0]}</span>
          )}
          <span><b>{t.nombre ?? t.negocio}</b><small>{t.nombre ? t.negocio : "Cliente"}{t.proyecto ? ` · ${t.proyecto}` : ""}</small></span>
        </figcaption>
      </figure>
      <div className="quote__nav">
        <button type="button" className="carr__btn carr__btn--prev" onClick={() => ir(-1)} aria-label="Testimonio anterior"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg></button>
        <button type="button" className="carr__btn" onClick={() => ir(1)} aria-label="Testimonio siguiente"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg></button>
      </div>
    </div>
  );
}
