"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { waTexto } from "@/lib/data";
import { Icon, Logo } from "./Icons";

/** Navegación principal. El pie de página usa la misma lista. */
export const NAV = [
  { href: "#inicio", label: "Inicio" },
  { href: "#servicios", label: "Servicios" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#nosotros", label: "Nosotros" },
  { href: "#precios", label: "Precios" },
  { href: "#contacto", label: "Contacto" },
];

const WA_CABECERA = waTexto("Hola NEXUSDV, vengo de su web y quiero solicitar una cotización.", "cabecera");

/** Texto que "rueda": al pasar el mouse sube y entra una copia desde abajo. */
function Rueda({ t }: { t: string }) {
  return <span className="roll"><span>{t}</span><span aria-hidden="true">{t}</span></span>;
}

/**
 * Barra flotante de cristal con indicador deslizante que sigue al mouse y se queda en la sección activa.
 * En celular abre un menú de pantalla completa con revelado curvo y enlaces grandes numerados.
 * `aviso`: barra de la promo encima del menú (si hay).
 */
export function Header({ aviso }: { aviso?: ReactNode }) {
  const [abierto, setAbierto] = useState(false);
  const nav = useRef<HTMLElement>(null);
  const pildora = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", abierto);
    if (!abierto) return;
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setAbierto(false); };
    const ancho = () => { if (window.innerWidth > 960) setAbierto(false); };
    document.addEventListener("keydown", esc);
    window.addEventListener("resize", ancho);
    return () => { document.removeEventListener("keydown", esc); window.removeEventListener("resize", ancho); };
  }, [abierto]);

  /* indicador deslizante: sigue al mouse y vuelve al enlace activo (aria-current, lo marca RevealInit al hacer scroll) */
  useEffect(() => {
    const n = nav.current, p = pildora.current;
    if (!n || !p) return;
    const poner = (a: HTMLElement | null) => {
      if (!a) { p.style.opacity = "0"; return; }
      p.style.opacity = "1";
      p.style.width = `${a.offsetWidth}px`;
      p.style.transform = `translateX(${a.offsetLeft}px)`;
    };
    const activo = () => n.querySelector<HTMLElement>('a[aria-current="true"]');
    const sobre = (e: Event) => poner((e.target as Element).closest("a"));
    const fuera = () => poner(activo());
    n.addEventListener("pointerover", sobre);
    n.addEventListener("pointerleave", fuera);
    n.addEventListener("focusin", sobre);
    n.addEventListener("focusout", fuera);
    const mo = new MutationObserver(fuera);
    mo.observe(n, { attributes: true, subtree: true, attributeFilter: ["aria-current"] });
    window.addEventListener("resize", fuera);
    fuera();
    return () => {
      n.removeEventListener("pointerover", sobre); n.removeEventListener("pointerleave", fuera);
      n.removeEventListener("focusin", sobre); n.removeEventListener("focusout", fuera);
      mo.disconnect(); window.removeEventListener("resize", fuera);
    };
  }, []);

  const cerrar = () => setAbierto(false);

  return (
    <header className={`top${abierto ? " top--open" : ""}`}>
      {aviso}
      <div className="top__bar">
        <a className="logo" href="#inicio" aria-label="NEXUSDV, inicio" onClick={cerrar}><i><Logo /></i>NEXUSDV</a>
        <nav ref={nav} aria-label="Principal">
          <span ref={pildora} className="navpill" aria-hidden="true" />
          {NAV.map((n) => <a key={n.href} href={n.href}><Rueda t={n.label} /></a>)}
        </nav>
        <a className="btn btn--lime top__cta" aria-label="Solicitar cotización por WhatsApp" href={WA_CABECERA} target="_blank" rel="noopener" data-ubicacion="cabecera">
          <Icon id="wa" /><span>Solicitar cotización</span>
        </a>
        <button className="burger" type="button" onClick={() => setAbierto((v) => !v)}
          aria-label={abierto ? "Cerrar menú" : "Abrir menú"} aria-expanded={abierto} aria-controls="menu">
          <i /><i /><i />
        </button>
      </div>

      <nav id="menu" className="menu" aria-label="Menú" hidden={!abierto}>
        <ol>
          {NAV.map((n, i) => (
            <li key={n.href} style={{ "--k": i } as React.CSSProperties}>
              <a href={n.href} onClick={cerrar}><small>{String(i + 1).padStart(2, "0")}</small><Rueda t={n.label} /></a>
            </li>
          ))}
        </ol>
        <a className="btn btn--lime btn--lg menu__cta" href={WA_CABECERA} target="_blank" rel="noopener" onClick={cerrar} data-ubicacion="menu_movil">
          <Icon id="wa" />Solicitar cotización
        </a>
      </nav>
    </header>
  );
}
