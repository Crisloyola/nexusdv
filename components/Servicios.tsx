import { waTexto } from "@/lib/data";
import { SERVICIOS, type Servicio } from "@/lib/servicios";
import { Icon, type IconId } from "./Icons";
import { AbrirNexo } from "./AbrirNexo";

const ICONO: Record<Servicio["id"], IconId> = { web: "web", app: "phone", sys: "sys", api: "api", ia: "bot" };

/**
 * Servicios en tarjetas: ícono, título, descripción, qué hacemos, beneficios y botón de cotización.
 * Todo sale de SERVICIOS (lib/servicios.ts); aquí no se escribe ningún servicio ni precio.
 */
export function Servicios() {
  return (
    <section className="sec" id="servicios" aria-labelledby="servicios-t">
      <div className="wrap">
        <div className="sec__head rv">
          <p className="eyebrow">Servicios</p>
          <h2 id="servicios-t" className="tit"><b>Soluciones digitales a tu medida.</b> <span>Todo se cotiza sin costo.</span></h2>
        </div>
        <div className="srv">
          {SERVICIOS.map((s, i) => (
            <article key={s.id} className={`srv__c srv__c--${s.id} rv`} aria-labelledby={`srv-${s.id}`}>
              <div className="srv__top">
                <span className="srv__ico"><Icon id={ICONO[s.id]} /></span>
                <span className="srv__n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h3 id={`srv-${s.id}`}>{s.titulo}</h3>
              <p className="srv__d">{s.texto}</p>
              <ul className="srv__tipos" aria-label={`Qué desarrollamos en ${s.titulo.toLowerCase()}`}>
                {s.tipos.map((t) => <li key={t}>{t}</li>)}
              </ul>
              <ul className="ticks srv__ben" aria-label="Beneficios">
                {s.puntos.map((x) => <li key={x}>{x}</li>)}
              </ul>
              <div className="srv__pie">
                <span className="srv__precio">{s.precio}</span>
                <div className="srv__btns">
                  {s.id === "ia" && <AbrirNexo className="btn btn--ghost">Probar a Nexo</AbrirNexo>}
                  <a className="btn btn--lime" data-ubicacion={`servicio_${s.id}`}
                    href={waTexto(`Hola, NEXUS. Vengo de su web y quiero cotizar: ${s.titulo.toLowerCase()}.`, `servicio_${s.id}`)}
                    target="_blank" rel="noopener">
                    Cotizar<span className="sr-only"> {s.titulo.toLowerCase()}</span><Icon id="arr" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
