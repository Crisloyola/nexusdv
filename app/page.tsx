import { IconSprite } from "@/components/Icons";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Servicios } from "@/components/Servicios";
import { Tecnologias } from "@/components/Tecnologias";
import { Clientes } from "@/components/Clientes";
import { Proyectos } from "@/components/Proyectos";
import { Pasos } from "@/components/Pasos";
import { PruebaSocial } from "@/components/PruebaSocial";
import { CtaBanda } from "@/components/CtaBanda";
import { WhatsAppFlotante } from "@/components/WhatsAppFlotante";
import { Precios } from "@/components/Precios";
import { Preguntas } from "@/components/Preguntas";
import { Contacto } from "@/components/Contacto";
import { Suscripcion } from "@/components/Suscripcion";
import { Asistente } from "@/components/Asistente";
import { RevealInit } from "@/components/RevealInit";
import { Medicion } from "@/components/Medicion";
import { Nosotros } from "@/components/Nosotros";
import { PromoBarra, PromoMovil, type PromoVista } from "@/components/Promo";
import { datosEstructurados } from "@/lib/seo";
import { waTexto } from "@/lib/data";
import { PROMOCION, promoActiva, quedanPromo, soles } from "@/lib/servicios";

// La página se vuelve a generar cada 5 minutos (solo si hay visitas): así la promo aparece, cuenta los días
// y se apaga sola en su fecha con a lo más 5 minutos de diferencia.
export const revalidate = 300;

/** Datos de la promo para la barra y el botón de celular, o null si no hay promo vigente. */
function promoVista(): PromoVista | null {
  if (!promoActiva()) return null;
  return {
    nombre: PROMOCION.nombre, etiqueta: PROMOCION.etiqueta, corto: PROMOCION.corto, producto: PROMOCION.producto,
    precio: soles(PROMOCION.precio), precioNormal: soles(PROMOCION.precioNormal),
    finTexto: PROMOCION.finTexto, quedan: quedanPromo(),
    whatsapp: waTexto(PROMOCION.mensaje, PROMOCION.campana),
  };
}

export default function Home() {
  // Datos estructurados para Google (negocio, servicios, preguntas frecuentes). "<" escapado por seguridad.
  const promo = promoVista();
  const jsonLd = JSON.stringify(datosEstructurados()).replace(/</g, "\\u003c");
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <a className="saltar" href="#contenido">Saltar al contenido</a>
      <IconSprite />
      <Header aviso={promo && <PromoBarra p={promo} />} />
      <main id="contenido">
        <Hero />
        <Clientes />
        <Servicios />
        <Proyectos />
        <PruebaSocial />
        <CtaBanda />
        <Nosotros />
        <Pasos />
        <Tecnologias />
        <Precios />
        <Preguntas />
      </main>
      <Contacto />
      <Suscripcion />
      {promo && <PromoMovil p={promo} />}
      <WhatsAppFlotante />
      <Asistente />
      <RevealInit />
      <Medicion />
    </>
  );
}
