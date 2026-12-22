import type { CSSProperties } from "react";
import Image from "next/image";
import { planes, proyectos, testimonios, trayectoria, waTexto } from "@/lib/data";
import { PROMOCION, promoActiva, soles } from "@/lib/servicios";
import { Icon } from "./Icons";
import { LimeGradientBlinds } from "./FinalCtaBanner";

/** Parte un texto en palabras que suben desde una máscara, una tras otra (el lector de pantalla las lee como una frase). */
function Palabras({ texto, desde = 0 }: { texto: string; desde?: number }) {
  const ps = texto.split(" ");
  return (
    <>
      {ps.map((p, i) => (
        <span key={i}>
          <span className="w" style={{ "--i": desde + i } as CSSProperties}><span>{p}</span></span>
          {i < ps.length - 1 ? " " : null}
        </span>
      ))}
    </>
  );
}

/**
 * Portada: promesa centrada sobre rayos de luz lima y la acción principal.
 * Con promo vigente, la tarjeta de la promo ES la acción principal (abre WhatsApp); sin promo, el botón lima de la Landing.
 */
export function Hero() {
  const landing = planes.find((p) => p.id === "landing")!;
  const promo = promoActiva();
  const p = proyectos[0];
  return (
    <section className="hero" aria-labelledby="hero-t">
      <div className="hero__rayos" aria-hidden="true">
        <LimeGradientBlinds className="hero__blindsCanvas" />
      </div>
      <div className="wrap hero__in">
        <p className="eyebrow eyebrow--chip">Estudio de desarrollo web · Lima</p>
        <h1 id="hero-t" className="hero__h">
          <Palabras texto="Páginas web en Lima" />{" "}
          <span className="hero__hl"><Palabras texto="que venden por WhatsApp" desde={4} /></span>
        </h1>
        <p className="hero__lead">Desarrollo web a medida: diseñamos webs, apps y sistemas para tu negocio.</p>
        <div className="hero__cta">
          {promo ? (
            <a className="btn btn--lime btn--lg" href={waTexto(PROMOCION.mensaje, PROMOCION.campana)} target="_blank" rel="noopener">
              <Icon id="wa" />Pedir la promo · {soles(PROMOCION.precio)}
            </a>
          ) : (
            <a className="btn btn--lime btn--lg" href={waTexto(landing.mensaje, landing.campana)} target="_blank" rel="noopener">
              <Icon id="wa" />Quiero mi página web
            </a>
          )}
          <a className="btn btn--ghost btn--lg" href="#proyectos">Ver proyectos<Icon id="right" /></a>
        </div>
        <div className="hero__proof">
          <span className="hero__logos" aria-hidden="true">
            {testimonios.filter((t) => t.logo).map((t) => <Image key={t.negocio} src={t.logo!} width={36} height={36} alt="" />)}
          </span>
          <span><b>+{trayectoria.proyectos} proyectos</b> · {trayectoria.anios} años de experiencia · Cotización sin costo</span>
        </div>
        <div className="hero__vista" aria-hidden="true">
          <span className="hero__win">
            <span className="case__bar"><i /><i /><i /><span>{p.dominio}</span></span>
            <Image src={p.imgDesktop.src} width={p.imgDesktop.w} height={p.imgDesktop.h} alt="" quality={85} priority sizes="(max-width: 960px) 92vw, 900px" />
          </span>
          <span className="hero__ph"><Image src={p.imgMovil.src} width={p.imgMovil.w} height={p.imgMovil.h} alt="" quality={85} priority sizes="160px" /></span>
        </div>
      </div>
      <ul className="hero__datos"><li>Desliza para explorar ↓</li><li>Lima, Perú</li><li>Webs · Apps · Sistemas · IA</li></ul>
    </section>
  );
}
