"use client";
import { useEffect, useRef } from "react";

/**
 * Capa de movimiento de la web (un solo lugar):
 * - aparición escalonada al hacer scroll (.rv y [data-draw])
 * - barra de progreso de lectura
 * - cabecera que se esconde al bajar y vuelve al subir
 * - enlace activo del menú según la sección (scrollspy)
 * - luz que sigue al cursor en las tarjetas y botones "magnéticos" (solo con mouse)
 * Con "reducir movimiento" solo queda lo funcional: todo aparece en su lugar, sin efectos.
 */
export function RevealInit() {
  const barra = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mouse = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const limpiar: Array<() => void> = [];

    /* 1. aparición al hacer scroll, con retraso según el lugar entre hermanos */
    const els = Array.from(document.querySelectorAll<HTMLElement>(".rv, [data-draw]"));
    if (reduce || !("IntersectionObserver" in window)) {
      els.forEach((e) => e.classList.add("in"));
    } else {
      const hermanos = new Map<Element, number>();
      els.forEach((e) => {
        if (!e.classList.contains("rv") || !e.parentElement) return;
        const n = hermanos.get(e.parentElement) ?? 0;
        e.style.transitionDelay = `${Math.min(n, 4) * 90}ms`;
        hermanos.set(e.parentElement, n + 1);
      });
      const io = new IntersectionObserver((es) => es.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target as HTMLElement;
        el.classList.add("in");
        io.unobserve(el);
        setTimeout(() => { el.style.transitionDelay = ""; }, 1500); // que el retraso no afecte al hover
      }), { rootMargin: "0px 0px -8% 0px" });
      els.forEach((e) => io.observe(e));
      limpiar.push(() => io.disconnect());
    }

    /* 2. scroll: barra de progreso + cabecera que se esconde */
    const top = document.querySelector<HTMLElement>(".top");
    let ultimo = window.scrollY;
    let pendiente = false;
    const alScroll = () => {
      if (pendiente) return;
      pendiente = true;
      requestAnimationFrame(() => {
        pendiente = false;
        const y = window.scrollY;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        if (barra.current) barra.current.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
        if (top) top.classList.toggle("top--mini", y > 80);
        if (top && !reduce) {
          const dy = y - ultimo;
          const menu = document.documentElement.classList.contains("menu-open");
          if (y < 160 || menu || dy < -6) top.classList.remove("top--hide");
          else if (dy > 6 && !top.contains(document.activeElement)) top.classList.add("top--hide");
        }
        ultimo = y;
      });
    };
    alScroll();
    window.addEventListener("scroll", alScroll, { passive: true });
    window.addEventListener("resize", alScroll);
    limpiar.push(() => { window.removeEventListener("scroll", alScroll); window.removeEventListener("resize", alScroll); });

    /* 3. enlace activo del menú */
    if ("IntersectionObserver" in window) {
      const enlaces = Array.from(document.querySelectorAll<HTMLAnchorElement>('.top__bar nav a[href^="#"]'));
      const mapa = new Map<Element, HTMLAnchorElement>();
      enlaces.forEach((a) => { const s = document.querySelector(a.getAttribute("href") ?? ""); if (s) mapa.set(s, a); });
      const spy = new IntersectionObserver((es) => es.forEach((e) => {
        const a = mapa.get(e.target);
        if (!a) return;
        if (e.isIntersecting) { enlaces.forEach((l) => l.removeAttribute("aria-current")); a.setAttribute("aria-current", "true"); }
        else a.removeAttribute("aria-current");
      }), { rootMargin: "-40% 0px -55% 0px" });
      mapa.forEach((_, s) => spy.observe(s));
      limpiar.push(() => spy.disconnect());
    }

    /* 4. luz en tarjetas y botones magnéticos (solo con mouse y sin "reducir movimiento") */
    if (mouse && !reduce) {
      const mover = (e: PointerEvent) => {
        const t = e.target as Element | null;
        const tarjeta = t?.closest<HTMLElement>(".case, .plan, .mail__opt, .bento__t, .acc__i.is-on");
        if (tarjeta) {
          const r = tarjeta.getBoundingClientRect();
          tarjeta.style.setProperty("--mx", `${e.clientX - r.left}px`);
          tarjeta.style.setProperty("--my", `${e.clientY - r.top}px`);
        }
        const boton = t?.closest<HTMLElement>(".btn--lg.btn--lime");
        if (boton) {
          const r = boton.getBoundingClientRect();
          const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
          const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
          boton.style.translate = `${(dx * 6).toFixed(1)}px ${(dy * 4).toFixed(1)}px`;
        }
      };
      const salir = (e: PointerEvent) => {
        const boton = (e.target as Element | null)?.closest<HTMLElement>(".btn--lg.btn--lime");
        if (boton && !boton.contains(e.relatedTarget as Node | null)) boton.style.translate = "";
      };
      document.addEventListener("pointermove", mover, { passive: true });
      document.addEventListener("pointerout", salir);
      limpiar.push(() => { document.removeEventListener("pointermove", mover); document.removeEventListener("pointerout", salir); });
    }

    return () => limpiar.forEach((f) => f());
  }, []);

  return <div ref={barra} className="progreso" aria-hidden="true" />;
}
