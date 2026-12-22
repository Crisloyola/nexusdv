// Imagen para compartir (WhatsApp, Facebook, LinkedIn, X) cuando no hay promo. Reemplaza a public/share.jpg,
// que tenía el color anterior de la marca. Se genera una vez al compilar (estática).
import { ImageResponse } from "next/og";
import { ACENTO, proximaNova } from "@/lib/fuente-og";

export const dynamic = "force-static";

export async function GET() {
  const fonts = await proximaNova();
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 72px", backgroundColor: "#08090B", backgroundImage: "radial-gradient(ellipse 70% 80% at 85% 10%, rgba(200,241,53,.28), transparent 60%)", color: "#F2F4EE", fontFamily: "proxima-nova" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 34, fontWeight: 700 }}>
          <div style={{ width: 52, height: 52, borderRadius: 14, background: ACENTO, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="30" height="30" viewBox="0 0 24 24"><path d="M2.5 21.5V12a9.5 9.5 0 0 1 19 0v9.5h-6V12a3.5 3.5 0 0 0-7 0v9.5z" fill="#0B0F14" /></svg>
          </div>
          NEXUSDV
          <div style={{ marginLeft: "auto", fontSize: 26, fontWeight: 400, color: "#A3AAB1" }}>Desarrollo digital · Lima, Perú</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.04, letterSpacing: -2.5, maxWidth: 900 }}>Desarrollamos tecnología que</div>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.04, letterSpacing: -2.5, color: ACENTO }}>impulsa tu negocio.</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, color: "#A3AAB1" }}>
          <div>Páginas web · Apps · Sistemas · APIs · IA</div>
          <div style={{ color: "#F2F4EE", fontWeight: 700 }}>nexusdv.pe</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630, ...(fonts.length ? { fonts } : {}) },
  );
}
