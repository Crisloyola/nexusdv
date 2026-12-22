import { planes } from "@/lib/data";
import { PROMOCION, promoActiva, soles } from "@/lib/servicios";

/**
 * "¿Qué web necesitas?": comparación simple de los planes, armada solo con los datos de lib/servicios.ts
 * (páginas y dominio salen de la lista "incluye" de cada plan; nada se escribe a mano aquí).
 */
const paginas = (incluye: string[]) => {
  const x = incluye.find((i) => /página/i.test(i));
  if (!x) return "—";
  return /una página/i.test(x) ? "1 página" : x.replace(/^Hasta/i, "Hasta");
};
const dominio = (incluye: string[]) => (incluye.some((i) => /dominio \.com/i.test(i)) ? "Incluido 1 año" : "Opcional");

export function CompararPlanes() {
  const promo = promoActiva();
  return (
    <details className="cmp rv">
      <summary>
        <span><b>¿Qué web necesitas?</b> Compara los planes en una tabla</span>
        <i aria-hidden="true" />
      </summary>
      <div className="cmp__scroll" role="region" aria-label="Comparación de planes" tabIndex={0}>
        <table>
          <thead>
            <tr><th scope="col">Plan</th><th scope="col">Ideal para</th><th scope="col">Páginas</th><th scope="col">Dominio .com</th><th scope="col">Plazo</th><th scope="col">Precio</th></tr>
          </thead>
          <tbody>
            {planes.map((p) => {
              const conPromo = promo && p.id === PROMOCION.planId;
              return (
                <tr key={p.id} className={p.destacado ? "cmp__hl" : undefined}>
                  <th scope="row">{p.nombre}{p.destacado && <small>Recomendado</small>}</th>
                  <td>{p.texto}</td>
                  <td>{paginas(p.incluye)}</td>
                  <td>{conPromo ? "Incluido 1 año (promo)" : dominio(p.incluye)}</td>
                  <td>{p.plazo}</td>
                  <td className="cmp__pr" suppressHydrationWarning>
                    {conPromo
                      ? <><s>{soles(p.precio)}</s> <b>{soles(PROMOCION.precio)}</b></>
                      : <b>{p.esDesde ? "Desde " : ""}{soles(p.precio)}</b>}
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
