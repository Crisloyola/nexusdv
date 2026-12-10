import Image from "next/image";
import { contacto, proyectos, sobreMi, testimonios, waTexto } from "@/lib/data";
import { SERVICIOS } from "@/lib/servicios";
import { Icon } from "./Icons";

/**
 * Quién soy: panel oscuro de tres tarjetas (cifras · retrato · presentación).
 * Solo muestra datos reales del sitio (proyectos, servicios, clientes con reseña) y lo escrito en lib/data.ts (sobreMi).
 * Nada de fechas, años ni cifras inventadas.
 */
export function SobreMi() {
  const { nombre, rol, foto, nacimiento, fundacion, historia } = sobreMi;
  const primero = nombre.split(" ")[0];
  const ciudad = contacto.ciudad.split(",")[0];
  const cifras = [
    { n: proyectos.length, t: "Proyectos en línea" },
    { n: SERVICIOS.length, t: "Servicios" },
    { n: testimonios.length, t: "Clientes que opinan" },
  ];
  const extra = [
    ...(nacimiento ? [`Nací: ${nacimiento}`] : []),
    ...(fundacion ? [`NEXUSDV desde ${fundacion}`] : []),
  ];
  return (
    <section className="sec" id="sobre-mi" aria-labelledby="sobre-t">
      <div className="wrap">
        <div className="yo rv">
          <header className="yo__top">
            <div>
              <p className="yo__tag">[ Quién soy ]</p>
              <h2 id="sobre-t" className="yo__h">Una persona. Tu proyecto completo<i>.</i></h2>
            </div>
            <p className="yo__tag yo__loc">{ciudad} / Perú</p>
          </header>

          <div className="yo__grid">
            <ul className="yo__card yo__cifras" aria-label="Cifras">
              {cifras.map((c) => (
                <li key={c.t}><b>{c.n}</b><span>{c.t}</span></li>
              ))}
            </ul>

            <figure className="yo__card yo__retrato">
              <div className="yo__polaroid">
                <div className="yo__foto">
                  {foto
                    ? <Image src={foto} width={640} height={720} alt={`Foto de ${nombre}`} />
                    : <span aria-hidden="true">{primero[0]}</span>}
                </div>
                <figcaption>{nombre}</figcaption>
              </div>
            </figure>

            <div className="yo__card yo__txt">
              <h3>Desarrollador web en {ciudad}</h3>
              <p className="yo__chip"><i aria-hidden="true" />Cotización sin costo</p>
              <p>Soy {nombre}, fundador de NEXUSDV. Diseño y desarrollo páginas web, apps y sistemas para negocios. Hablas directo conmigo, sin intermediarios.</p>
              {historia.map((p) => <p key={p}>{p}</p>)}
              {extra.length > 0 && <p className="yo__extra">{extra.join(" · ")}</p>}
              <div className="yo__pie">
                <div><b>{nombre}</b><small>{rol}</small></div>
                <a className="btn btn--lime" href={waTexto(`Hola ${primero}, vengo de la web de NEXUSDV y quiero cotizar un proyecto.`)} target="_blank" rel="noopener">
                  <Icon id="wa" />Escríbeme
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
