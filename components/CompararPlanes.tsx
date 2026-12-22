import { planes } from "@/lib/data";
import { PROMOCION, promoActiva, soles } from "@/lib/servicios";

/** Dominio de la Landing Page cuando la promo está vigente (tarjeta de la promo y tabla). */
export const DOMINIO_PROMO = ".com incluido 1 año (solo con la promo)";

/**
 * "¿Qué web necesitas?": comparación de los planes, armada solo con los datos de lib/servicios.ts.
 * Una fila por paquete con sus datos regulares. La promo va en su propia fila (data-promo, se oculta sola al vencer),
 * así el precio y el dominio regulares de la Landing Page nunca se mezclan con los de la promoción.
 */
export function CompararPlanes() {
  const promo = promoActiva();
  return (
    <details className="cmp rv">
      <summary>
        <span><b>¿Qué web necesitas?</b> Compara los paquetes en una tabla</span>
        <i aria-hidden="true" />
      </summary>
      <div className="cmp__scroll" role="region" aria-label="Comparación de paquetes" tabIndex={0}>
        <table>
          <thead>
            <tr><th scope="col">Paquete</th><th scope="col">Ideal para</th><th scope="col">Páginas</th><th scope="col">Dominio</th><th scope="col">Hosting</th><th scope="col">Entrega</th><th scope="col">Precio</th></tr>
          </thead>
          <tbody>
            {planes.flatMap((p) => {
              const fila = (
                <tr key={p.id} className={p.destacado ? "cmp__hl" : undefined}>
                  <th scope="row">{p.nombre}{p.destacado && <small>Recomendado</small>}</th>
                  <td>{p.texto}</td>
                  <td>{p.paginas}</td>
                  <td>{p.dominio}</td>
                  <td>{p.hosting}</td>
                  <td>{p.plazo}</td>
                  <td className="cmp__pr"><b>{p.esDesde ? "Desde " : ""}{soles(p.precio)}</b></td>
                </tr>
              );
              if (!(promo && p.id === PROMOCION.planId)) return [fila];
              return [
                <tr key={`${p.id}-promo`} className="cmp__promo" data-promo="">
                  <th scope="row">{p.nombre}<small>{PROMOCION.nombre} · hasta el {PROMOCION.finTexto}</small></th>
                  <td>{p.texto}</td>
                  <td>{p.paginas}</td>
                  <td>{DOMINIO_PROMO}</td>
                  <td>{p.hosting}</td>
                  <td>{p.plazo}</td>
                  <td className="cmp__pr"><b>{soles(PROMOCION.precio)}</b></td>
                </tr>,
                fila,
              ];
            })}
          </tbody>
        </table>
      </div>
    </details>
  );
}
