import { contacto, sobreMi, trayectoria } from "@/lib/data";
import { Icon } from "./Icons";

/** Bloques de "Nosotros". Solo hechos confirmados (PRODUCT.md, POLITICAS y trayectoria): nada de cifras o premios inventados. */
const BLOQUES = [
  {
    t: "Qué hacemos",
    p: "Páginas web, aplicaciones, sistemas, integraciones y asistentes con IA. Todo lo que entregamos termina en tu WhatsApp, donde ya conversas con tus clientes.",
  },
  {
    t: "Qué problemas resolvemos",
    p: "Negocios que venden por WhatsApp e Instagram y necesitan verse más serios, y empresas que quieren ordenar sus ventas, inventario, reservas o clientes.",
  },
  {
    t: "Cómo trabajamos",
    p: "Diseño propio, sin plantillas. Primero ves el diseño y lo apruebas; recién entonces programamos. Precios claros desde la cotización.",
  },
  {
    t: "Nuestro compromiso",
    p: "El dominio va a tu nombre siempre que sea posible, mantenemos tu web en línea y te acompañamos 30 días sin costo después de publicar.",
  },
];

export function Nosotros() {
  return (
    <section className="sec" id="nosotros" aria-labelledby="nosotros-t">
      <div className="wrap nos">
        <div className="nos__txt">
          <div className="sec__head rv">
            <p className="eyebrow">Nosotros</p>
            <h2 id="nosotros-t" className="tit"><b>Un estudio de desarrollo en Lima.</b> <span>Cerca de cada proyecto.</span></h2>
          </div>
          <p className="nos__lead rv">
            NEXUSDV es un estudio de desarrollo digital en {contacto.ciudad}, fundado por {sobreMi.nombre.split(" ")[0]}.
            En {trayectoria.anios} años hemos realizado más de {trayectoria.proyectos} proyectos para emprendedores y empresas
            que querían transformar sus ideas en soluciones digitales.
          </p>
          {sobreMi.historia.map((h) => <p key={h} className="nos__p rv">{h}</p>)}
          <ul className="nos__grid">
            {BLOQUES.map((b) => (
              <li key={b.t} className="rv">
                <h3><Icon id="chk" />{b.t}</h3>
                <p>{b.p}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
