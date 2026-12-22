import type { CSSProperties } from "react";
import Image from "next/image";
import { proyectos, testimonios, trayectoria, waTexto } from "@/lib/data";
import { Icon } from "./Icons";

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

const WA_HERO = waTexto("Hola, NEXUS. Vengo de su web y quiero solicitar una cotización para mi proyecto.", "hero");

/**
 * Portada: promesa, dos acciones y una vista previa real de un proyecto entregado.
 * El fondo es solo CSS (cuadrícula y luz lima): sin WebGL ni JavaScript, para que cargue rápido.
 */
export function Hero() {
  const p = proyectos[0];
  return (
    <section className="hero" id="inicio" aria-labelledby="hero-t">
      <div className="hero__fondo" aria-hidden="true" />
      <div className="wrap hero__in">
        <p className="eyebrow eyebrow--chip">Desarrollo web en Lima · Perú</p>
        <h1 id="hero-t" className="hero__h">
          <Palabras texto="Desarrollamos tecnología que" />{" "}
          <span className="hero__hl"><Palabras texto="impulsa tu negocio." desde={3} /></span>
        </h1>
        <p className="hero__lead">
          En NEXUSDV diseñamos y desarrollamos páginas web, aplicaciones y soluciones digitales personalizadas
          para emprendedores y empresas que buscan crecer.
        </p>
        <div className="hero__cta">
          <a className="btn btn--lime btn--lg" href={WA_HERO} target="_blank" rel="noopener" data-ubicacion="hero">
            <Icon id="wa" />Solicitar cotización
          </a>
          <a className="btn btn--ghost btn--lg" href="#proyectos">Explorar proyectos<Icon id="right" /></a>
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
            <Image src={p.imgDesktop.src} width={p.imgDesktop.w} height={p.imgDesktop.h} alt="" quality={80} priority fetchPriority="high" sizes="(max-width: 960px) 92vw, 980px" />
          </span>
          <span className="hero__ph"><Image src={p.imgMovil.src} width={p.imgMovil.w} height={p.imgMovil.h} alt="" quality={80} sizes="160px" /></span>
          <span className="hero__chip hero__chip--a"><i />En línea · conectado a WhatsApp</span>
          <span className="hero__chip hero__chip--b"><Icon id="chk" />Diseño aprobado</span>
        </div>
      </div>
      <ul className="hero__datos"><li>Desliza para explorar ↓</li><li>Lima, Perú</li><li>Web · Apps · Sistemas · APIs · IA</li></ul>
    </section>
  );
}
