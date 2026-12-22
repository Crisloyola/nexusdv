"use client";
import { useEffect } from "react";

type Datos = Record<string, string | number>;

/**
 * Envía un evento al dataLayer de Google Tag Manager. GTM decide qué hacer con él (GA4, Ads) y respeta el
 * Modo de consentimiento: mientras la persona no acepte las cookies, Google no guarda cookies de medición.
 * Eventos: whatsapp_click, select_plan, quote_click, generate_lead (formulario), project_click.
 */
export function medir(evento: string, datos: Datos = {}) {
  const w = window as unknown as { dataLayer?: object[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event: evento, ...datos });
}

/** utm_campaign de un enlace de WhatsApp, o "" si no tiene. */
function campana(href: string) {
  try { return new URL(href).searchParams.get("utm_campaign") ?? ""; } catch { return ""; }
}

/**
 * Escucha los clics de toda la página (un solo listener) y los convierte en eventos:
 * - cualquier enlace a WhatsApp → whatsapp_click (con dónde estaba: data-ubicacion o utm_campaign)
 * - botones de paquetes (data-plan) → select_plan
 * - botones de cotizar un servicio (data-ubicacion="servicio_…") → quote_click
 * - "Ver proyecto" (data-ubicacion="proyecto_…") → project_click
 */
export function Medicion() {
  useEffect(() => {
    const clic = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest<HTMLAnchorElement>("a[href]");
      if (!a) return;
      const href = a.href;
      const ubicacion = a.dataset.ubicacion || "";
      const plan = a.dataset.plan || "";
      const esWa = /(?:wa\.me|wa\.link|api\.whatsapp\.com)/.test(href);
      if (esWa) medir("whatsapp_click", { ubicacion: ubicacion || (plan ? `plan_${plan}` : campana(href) || "sin_dato") });
      if (plan) medir("select_plan", { plan });
      if (ubicacion.startsWith("servicio_")) medir("quote_click", { servicio: ubicacion.slice(9) });
      if (ubicacion.startsWith("proyecto_")) medir("project_click", { proyecto: ubicacion.slice(9) });
    };
    document.addEventListener("click", clic, { capture: true });
    return () => document.removeEventListener("click", clic, { capture: true });
  }, []);
  return null;
}
