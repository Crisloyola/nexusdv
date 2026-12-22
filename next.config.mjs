/** @type {import('next').NextConfig} */

// Cabeceras de seguridad para todas las páginas. Sin una CSP estricta a propósito: Google Tag Manager,
// Adobe Fonts y los scripts en línea del <head> la romperían; frame-ancestors sí se limita.
const seguridad = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'self'; base-uri 'self'; form-action 'self'; object-src 'none'" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()" },
];

const nextConfig = {
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"] },
  async headers() {
    return [
      { source: "/:path*", headers: seguridad },
      // imágenes en /img: 1 día de caché (si reemplazas una con el mismo nombre, se actualiza al día siguiente)
      { source: "/img/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }] },
    ];
  },
};
export default nextConfig;
