"use client";
import { useEffect, useState } from "react";
import { waTexto } from "@/lib/data";
import { Icon } from "./Icons";

/**
 * Botón redondo de WhatsApp, encima del botón de Nexo. Aparece al bajar de la portada
 * (en la portada ya está el botón principal) y muestra una vez un globo "¿Cotizamos tu web?".
 */
export function WhatsAppFlotante() {
  const [ver, setVer] = useState(false);
  const [globo, setGlobo] = useState(false);

  useEffect(() => {
    const hero = document.querySelector(".hero");
    if (!hero) { setVer(true); return; }
    let mostrado = false;
    const io = new IntersectionObserver(([e]) => {
      const fuera = !e.isIntersecting && e.boundingClientRect.top < 0;
      setVer(fuera);
      if (fuera && !mostrado) {
        mostrado = true;
        try { if (sessionStorage.getItem("wa-globo")) return; sessionStorage.setItem("wa-globo", "1"); } catch { /* sin almacenamiento */ }
        setGlobo(true);
        setTimeout(() => setGlobo(false), 7000);
      }
    });
    io.observe(hero);
    return () => io.disconnect();
  }, []);

  return (
    <div className={`waf${ver ? " waf--on" : ""}`} aria-hidden={!ver}>
      <span className={`waf__globo${globo ? " waf__globo--on" : ""}`}>¿Cotizamos tu web? Respondemos por WhatsApp</span>
      <a className="waf__btn" href={waTexto("Hola NEXUSDV, vengo de su web y quiero cotizar un proyecto.", "whatsapp_flotante")}
        target="_blank" rel="noopener" aria-label="Escribir por WhatsApp" tabIndex={ver ? 0 : -1}>
        <Icon id="wa" />
      </a>
    </div>
  );
}
