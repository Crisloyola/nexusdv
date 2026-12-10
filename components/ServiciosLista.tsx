"use client";
import Image from "next/image";
import { useState } from "react";
import { proyectos, waTexto } from "@/lib/data";
import { SERVICIOS } from "@/lib/servicios";
import { Icon, NexoCara } from "./Icons";
import { AbrirNexo } from "./AbrirNexo";

const LML = proyectos[0];
const CREATRIX = proyectos[2];

/** Lo que se ve a la derecha de cada servicio: trabajo real entregado (o el ejemplo de Nexo). */
function Muestra({ id }: { id: string }) {
  if (id === "web") return (
    <div className="sv__media">
      <span className="sv__win">
        <span className="case__bar"><i /><i /><i /><span>{LML.dominio}</span></span>
        <Image src={LML.imgDesktop.src} width={LML.imgDesktop.w} height={LML.imgDesktop.h} alt={LML.imgDesktop.alt} quality={85} sizes="(max-width: 960px) 92vw, 620px" />
      </span>
      <span className="sv__ph"><Image src={LML.imgMovil.src} width={LML.imgMovil.w} height={LML.imgMovil.h} alt={LML.imgMovil.alt} quality={85} sizes="150px" /></span>
      <small className="sv__nota">Proyecto entregado · {LML.nombre}</small>
    </div>
  );
  if (id === "app") return (
    <div className="sv__media">
      <span className="sv__ph sv__ph--solo"><Image src={CREATRIX.imgMovil.src} width={CREATRIX.imgMovil.w} height={CREATRIX.imgMovil.h} alt={CREATRIX.imgMovil.alt} quality={85} sizes="240px" /></span>
      <small className="sv__nota">{CREATRIX.nombre} · se instala como app</small>
    </div>
  );
  if (id === "sys") return (
    <div className="sv__media">
      <span className="sv__win">
        <span className="case__bar"><i /><i /><i /><span>{CREATRIX.dominio}</span></span>
        <Image src={CREATRIX.imgDesktop.src} width={CREATRIX.imgDesktop.w} height={CREATRIX.imgDesktop.h} alt={CREATRIX.imgDesktop.alt} quality={85} sizes="(max-width: 960px) 92vw, 620px" />
      </span>
      <small className="sv__nota">Proyecto entregado · {CREATRIX.nombre}</small>
    </div>
  );
  return (
    <div className="sv__media sv__media--ia">
      <span className="bento__cara"><NexoCara /></span>
      <ul className="bento__chat" aria-label="Ejemplo de conversación con Nexo">
        <li className="bento__b bento__b--u">¿Cuánto cuesta una página web?</li>
        <li className="bento__b bento__b--b">Una Landing Page desde S/ 540. ¿Quieres que te cotice por WhatsApp?</li>
      </ul>
      <small className="sv__nota">Ejemplo · Nexo, el asistente de esta web</small>
    </div>
  );
}

export function ServiciosLista() {
  const [on, setOn] = useState(0);
  const s = SERVICIOS[on];
  return (
    <div className="sv">
      <ul className="sv__lista" role="tablist" aria-label="Servicios">
        {SERVICIOS.map((x, i) => (
          <li key={x.id}>
            <button type="button" role="tab" id={`sv-t-${x.id}`} aria-selected={i === on} aria-controls="sv-panel"
              className={`sv__btn${i === on ? " is-on" : ""}`} onClick={() => setOn(i)}
              onPointerEnter={(e) => e.pointerType === "mouse" && setOn(i)}>
              <span className="sv__n">{String(i + 1).padStart(2, "0")}</span>
              <span className="sv__t">{x.titulo}</span>
              <span className="sv__f"><Icon id="arr" /></span>
            </button>
          </li>
        ))}
      </ul>
      <div className="sv__panel" id="sv-panel" role="tabpanel" aria-labelledby={`sv-t-${s.id}`} key={s.id}>
        <Muestra id={s.id} />
        <div className="sv__txt">
          <p>{s.texto}</p>
          <ul className="sv__tags">{s.puntos.map((x) => <li key={x}>{x}</li>)}</ul>
          <div className="sv__pie">
            <span>{s.precio}</span>
            {s.id === "ia" ? (
              <AbrirNexo className="btn btn--lime">Probar a Nexo<Icon id="right" /></AbrirNexo>
            ) : (
              <a className="btn btn--lime" href={waTexto(`Hola NEXUSDV, vengo de su web y quiero cotizar: ${s.titulo.toLowerCase()}.`)} target="_blank" rel="noopener">Cotizar<Icon id="arr" /></a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
