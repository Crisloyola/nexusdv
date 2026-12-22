import type { ReactNode } from "react";
import { Logo } from "./Icons";
import { TECNOLOGIAS_ESTUDIO } from "@/lib/data";
import { Capas } from "./Capas";

/**
 * Tecnologías: NEXUSDV al centro y cada tecnología conectada con una línea curva (solo CSS/SVG).
 * Coordenadas en un lienzo de 1000 × 440; los nodos se colocan con porcentajes del mismo lienzo.
 */
const W = 1000, H = 440, CX = 500, CY = 205;

const txt = (t: string) => <span className="tec__t" aria-hidden="true">{t}</span>;
const svg = (d: ReactNode) => <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{d}</svg>;

type Nodo = { n: string; x: number; y: number; g: ReactNode; lado: "i" | "d" | "a" };
const NODOS: Nodo[] = [
  { n: "TypeScript", x: 70, y: 60, g: txt("TS"), lado: "i" },
  { n: "React", x: 190, y: 160, g: svg(<><circle cx="12" cy="12" r="1.8" fill="currentColor" /><ellipse cx="12" cy="12" rx="10" ry="4" /><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" /><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" /></>), lado: "i" },
  { n: "Next.js", x: 85, y: 255, g: txt("N"), lado: "i" },
  { n: "MySQL", x: 930, y: 60, g: svg(<><ellipse cx="12" cy="6" rx="7" ry="3" /><path d="M5 6v6c0 1.700 3.100 3 7 3s7-1.300 7-3V6M5 12v6c0 1.700 3.100 3 7 3s7-1.300 7-3v-6" /></>), lado: "d" },
  { n: ".NET", x: 810, y: 160, g: txt("C#"), lado: "d" },
  { n: "Claude", x: 915, y: 255, g: svg(<path d="M12 3v18M3 12h18M5.600 5.600l12.800 12.800M18.400 5.600 5.600 18.400" />), lado: "d" },
  { n: "Microsoft Teams", x: 360, y: 325, g: svg(<><rect x="3" y="5" width="13" height="14" rx="3" /><path d="M7 9.500h5M9.500 9.500V15" /><circle cx="19" cy="8" r="2" /><path d="M17 12.500h4v3.500a2 2 0 0 1-2 2" /></>), lado: "a" },
  { n: "Spring Boot", x: 500, y: 365, g: svg(<path d="M19 4c-8 0-13 3-13 9 0 2 .6 3.600 1.800 5C9 19.500 11 20 13 20c4 0 6.500-3.500 6-9-.2-2-.3-4.500 0-7ZM5 21c3-2 5-5 7-9" />), lado: "a" },
  { n: "Supabase", x: 640, y: 325, g: svg(<path d="M13.500 2 4 13.500h7L10.500 22 20 10.500h-7L13.500 2Z" />), lado: "a" },
];

function curva(n: Nodo) {
  if (n.lado === "a") return `M${n.x} ${n.y} C${n.x} ${n.y - 90} ${CX} ${CY + 110} ${CX} ${CY}`;
  const m = (n.x + CX) / 2;
  return `M${n.x} ${n.y} C${m} ${n.y} ${m} ${CY} ${CX} ${CY}`;
}

export function Tecnologias() {
  return (
    <section className="sec tec" id="tecnologias" aria-labelledby="tec-t">
      <div className="wrap">
        <div className="sec__head rv">
          <p className="eyebrow">Tecnologías</p>
          <h2 id="tec-t" className="tit"><b>Tecnología moderna.</b> <span>Para que tu proyecto dure.</span></h2>
        </div>


        <div className="tec__hub rv" aria-hidden="true" style={{ aspectRatio: `${W} / ${H}` }}>
          <i className="tec__aro tec__aro--1" /><i className="tec__aro tec__aro--2" />
          <svg className="tec__lineas" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none">
            {NODOS.map((n) => <path key={n.n} d={curva(n)} className="tec__l" vectorEffect="non-scaling-stroke" />)}
            {NODOS.map((n, i) => <path key={`p${n.n}`} d={curva(n)} className="tec__p" pathLength={100} style={{ animationDelay: `${(i * 0.7).toFixed(1)}s` }} vectorEffect="non-scaling-stroke" />)}
          </svg>
          <span className="tec__centro" style={{ left: `${CX / 10}%`, top: `${(CY / H) * 100}%` }}><Logo /></span>
          {NODOS.map((n) => (
            <span key={n.n} className="tec__nodo" title={n.n} style={{ left: `${n.x / 10}%`, top: `${(n.y / H) * 100}%` }}>
              {n.g}<em>{n.n}</em>
            </span>
          ))}
        </div>
        <div className="tec__capas rv"><Capas t={TECNOLOGIAS_ESTUDIO} /></div>
      </div>
    </section>
  );
}
