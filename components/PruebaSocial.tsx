import Image from "next/image";
import { proyectos, testimonios, trayectoria, type Testimonio } from "@/lib/data";

/**
 * Prueba social en bento: testimonio principal, cifras y logos de clientes reales.
 * Solo datos del sitio: testimonios y trayectoria de lib/data.ts y los 30 días de soporte de POLITICAS (lib/servicios.ts).
 * Sin calificaciones ni porcentajes inventados.
 */
/** Slug de la ficha del proyecto de este cliente, si existe. */
const ficha = (t: Testimonio) => proyectos.find((p) => p.nombre === t.negocio)?.slug;

function Autor({ t }: { t: Testimonio }) {
  return (
    <footer className="bp__autor">
      {t.logo ? <Image src={t.logo} width={40} height={40} alt="" /> : <span className="bp__ini" aria-hidden="true">{t.negocio[0]}</span>}
      <span><b>{t.negocio}</b>{t.proyecto && <small>Cliente · {t.proyecto}</small>}{ficha(t) && <a className="bp__ficha" href={`/proyectos/${ficha(t)}`}>Ver el proyecto<span className="sr-only"> de {t.negocio}</span> →</a>}</span>
    </footer>
  );
}

export function PruebaSocial() {
  const [principal, ...resto] = testimonios;
  if (!principal) return null;
  const logos = testimonios.filter((t) => t.logo);
  return (
    <section className="sec" id="testimonios" aria-labelledby="prueba-t">
      <div className="wrap">
        <div className="sec__head rv">
          <p className="eyebrow">Testimonios</p>
          <h2 id="prueba-t" className="tit"><b>Lo que dicen nuestros clientes.</b></h2>
        </div>

        <div className="bp">
          <blockquote className="bp__t bp__q bp__q--main rv">
            <span className="bp__marca" aria-hidden="true">“</span>
            <p>{principal.texto}</p>
            <Autor t={principal} />
          </blockquote>

          <div className="bp__t bp__n rv">
            <b>+{trayectoria.proyectos}</b>
            <span>proyectos realizados</span>
          </div>
          <div className="bp__t bp__n rv">
            <b>{trayectoria.anios}</b>
            <span>años de experiencia</span>
          </div>
          <div className="bp__t bp__n bp__n--lima rv">
            <b>30</b>
            <span>días de soporte sin costo después de publicar</span>
          </div>
          <div className="bp__t bp__logos rv">
            <span className="bp__et">Confían en nosotros</span>
            <ul>
              {logos.map((t) => (
                <li key={t.negocio} title={t.negocio}><Image src={t.logo!} width={48} height={48} alt={t.negocio} /></li>
              ))}
            </ul>
          </div>

          {resto.map((t) => (
            <blockquote className="bp__t bp__q bp__q--c rv" key={t.negocio}>
              <p>{t.texto}</p>
              <Autor t={t} />
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
