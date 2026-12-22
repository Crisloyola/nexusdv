import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { SEO, SITIO_URL } from "@/lib/seo";
import { PROMOCION, promoActiva, soles } from "@/lib/servicios";
import { AvisoCookies } from "@/components/AvisoCookies";
import "./globals.css";

// Tipografía del diseño: Proxima Nova (Adobe Fonts, kit eus5hqq) para todo. Se carga con el <link> del <head>; globals.css la usa en --font.
/** Google Tag Manager del proyecto. Las etiquetas (Analytics, Ads, clics a WhatsApp) se configuran en tagmanager.google.com. */
const GTM_ID = "GTM-M8V6J96W";

const BASE: Metadata = {
  metadataBase: new URL(SITIO_URL),
  title: SEO.titulo,
  description: SEO.descripcion,
  keywords: [
    "desarrollo web Perú",
    "diseño de páginas web en Lima",
    "landing pages para empresas",
    "tiendas virtuales",
    "desarrollo de aplicaciones",
    "sistemas personalizados para negocios",
  ],
  applicationName: "NEXUSDV",
  authors: [{ name: "NEXUSDV", url: SITIO_URL }],
  creator: "NEXUSDV",
  category: "technology",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  icons: { icon: "/favicon.svg" },
  openGraph: {
    type: "website",
    locale: "es_PE",
    url: SITIO_URL,
    siteName: "NEXUSDV",
    title: SEO.titulo,
    description: SEO.descripcion,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "NEXUSDV: desarrollamos tecnología que impulsa tu negocio. Páginas web, apps y sistemas en Lima, Perú" }],
  },
  twitter: { card: "summary_large_image", title: SEO.titulo, description: SEO.descripcion, images: ["/og.png"] },
  // Verificación de Google Search Console: pega aquí tu código cuando lo tengas (ver instrucciones).
  ...(process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION ? { verification: { google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION } } : {}),
};

/** Mientras hay promo, el link compartido muestra la imagen de la promo (app/og-promo.png); si no, app/og.png. */
export function generateMetadata(): Metadata {
  if (!promoActiva()) return BASE;
  const alt = `${PROMOCION.nombre}: ${PROMOCION.producto} a ${soles(PROMOCION.precio)} · NEXUSDV`;
  const img = { url: "/og-promo.png", width: 1200, height: 630, alt };
  return { ...BASE, openGraph: { ...BASE.openGraph, images: [img] }, twitter: { ...BASE.twitter, images: [img.url] } };
}

export const viewport: Viewport = { themeColor: "#08090B", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-PE" suppressHydrationWarning>
      <head>
        {/* Fuente: Proxima Nova desde Adobe Fonts */}
        <link rel="preconnect" href="https://use.typekit.net" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://p.typekit.net" crossOrigin="anonymous" />
        {/* Adobe Fonts sin bloquear: se descarga la hoja del kit (incluido su @import de licencia), se cambia solo
            font-display:auto por swap (el kit oculta el texto hasta 3 s con "auto") y se inserta. Mientras llega se usa
            "pn-respaldo" (globals.css), ajustada a las medidas de Proxima Nova. Si algo falla, se carga la hoja normal.
            Si en fonts.adobe.com pones "Font display: swap" en el proyecto web, este ajuste deja de ser necesario. */}
        <script dangerouslySetInnerHTML={{ __html: "(function(){var u='https://use.typekit.net/eus5hqq.css';function l(){var e=document.createElement('link');e.rel='stylesheet';e.href=u;document.head.appendChild(e)}try{fetch(u).then(function(r){if(!r.ok)throw 0;return r.text()}).then(function(c){var e=document.createElement('style');e.id='fuente-kit';e.textContent=c.split('font-display:auto').join('font-display:swap');document.head.appendChild(e)}).catch(l)}catch(e){l()}})()" }} />
        <noscript><link rel="stylesheet" href="https://use.typekit.net/eus5hqq.css" /></noscript>
        {/* Marca que hay JavaScript para activar las animaciones de entrada sin parpadeo */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        {/* Promo: si la fecha actual está fuera de PROMOCION (inicio–fin), oculta todo lo marcado con data-promo y muestra
            la versión normal (data-sin-promo). Así una página en caché nunca muestra una promo vencida. También actualiza "Quedan N días". */}
        <script dangerouslySetInnerHTML={{ __html: `(function(){var i=${Date.parse(PROMOCION.inicio)},f=${Date.parse(PROMOCION.fin)},n=Date.now(),h=document.documentElement;if(n<i||n>f){h.classList.add("promo-fin");return}var d=Math.max(0,Math.ceil((f-n)/864e5)),t=d<=1?"¡Último día!":"Quedan "+d+" días";document.addEventListener("DOMContentLoaded",function(){document.querySelectorAll("[data-quedan]").forEach(function(e){e.textContent=t})})})()` }} />
        {/* Modo de consentimiento de Google: todo denegado hasta que la persona acepte (components/AvisoCookies.tsx).
            Si ya aceptó antes, se reactiva aquí mismo, antes de que cargue Google Tag Manager. */}
        <script dangerouslySetInnerHTML={{ __html: "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500});try{if(localStorage.getItem('nx-cookies')==='si')gtag('consent','update',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted',analytics_storage:'granted'});}catch(e){}" }} />
        {/* Google Tag Manager */}
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
      </head>
      <body>
        {/* Google Tag Manager (sin JavaScript) */}
        <noscript><iframe src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`} height="0" width="0" style={{ display: "none", visibility: "hidden" }} title="Google Tag Manager" /></noscript>
        {children}
        <AvisoCookies />
        <Analytics />
      </body>
    </html>
  );
}
