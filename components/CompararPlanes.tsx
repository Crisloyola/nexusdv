import { planes } from "@/lib/data";
import { PROMOCION, promoActiva, soles } from "@/lib/servicios";

/** "¿Qué web necesitas?": comparación de los planes, armada solo con los datos de lib/servicios.ts. */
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
            {planes.map((p) => {
              const conPromo = promo && p.id === PROMOCION.planId;
              return (
                <tr key={p.id} className={p.destacado ? "cmp__hl" : undefined}>
                  <th scope="row">{p.nombre}{p.destacado && <small>Recomendado</small>}</th>
                  <td>{p.texto}</td>
                  <td>{p.paginas}</td>
                  <td>{conPromo ? <><span data-promo="">.com incluido 1 año (promo)</span><span data-sin-promo="">{p.dominio}</span></> : p.dominio}</td>
                  <td>{p.hosting}</td>
                  <td>{p.plazo}</td>
                  <td className="cmp__pr">
                    {conPromo && <span data-promo=""><s>{soles(p.precio)}</s> <b>{soles(PROMOCION.precio)}</b></span>}
                    <b {...(conPromo ? { "data-sin-promo": "" } : {})}>{p.esDesde ? "Desde " : ""}{soles(p.precio)}</b>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </details>
  );
}
