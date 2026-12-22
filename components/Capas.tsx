import { CAPAS, type Capa, type Tecnologias } from "@/lib/data";

/**
 * Tecnologías agrupadas por capa (Frontend, Backend, Bases de datos, Inteligencia artificial, Herramientas de trabajo).
 * Solo muestra las capas que tienen datos: si no se conoce el backend de un proyecto, no se escribe nada.
 */
export function Capas({ t, compacto = false }: { t: Tecnologias; compacto?: boolean }) {
  const capas = (Object.keys(CAPAS) as Capa[]).filter((c) => t[c]?.length);
  if (!capas.length) return null;
  return (
    <dl className={`capas${compacto ? " capas--compacto" : ""}`}>
      {capas.map((c) => (
        <div key={c}>
          <dt>{CAPAS[c]}</dt>
          <dd><ul>{t[c]!.map((x) => <li key={x}>{x}</li>)}</ul></dd>
        </div>
      ))}
    </dl>
  );
}
