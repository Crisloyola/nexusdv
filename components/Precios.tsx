import { A_MEDIDA, planes, waTexto } from "@/lib/data";
import { CORREO, FICHA_COMUN, NOTA_PRECIOS, PROMOCION, RENOVACIONES, promoActiva, quedanPromo, soles, type PlanWeb } from "@/lib/servicios";
import { Icon } from "./Icons";
import { CompararPlanes } from "./CompararPlanes";

/** Ficha del paquete: lo que el cliente necesita saber antes de contratar. Sale del plan y de FICHA_COMUN (POLITICAS). */
function Ficha({ p }: { p: PlanWeb }) {
  const filas: [string, string][] = [
    ["Páginas", p.paginas],
    ["Entrega", p.plazo],
    ["Revisiones", FICHA_COMUN.revisiones],
    ["Dominio", p.dominio],
    ["Hosting", p.hosting],
    ["Soporte", FICHA_COMUN.soporte],
    ["Mantenimiento", FICHA_COMUN.mantenimiento],
    ["Renovación", FICHA_COMUN.renovacion],
  ];
  return (
    <dl className="ficha">
      {filas.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
    </dl>
  );
}

/** Lista "Qué incluye": lo propio del plan + lo que tienen todos (responsive, WhatsApp, SEO básico), sin repetir. */
function Incluye({ p, extra }: { p: PlanWeb; extra?: string }) {
  const propios = p.incluye
    .filter((x) => !/responsive|^SEO básico$|^Dominio \.com|^Hasta \d+ páginas$/i.test(x)) // ya están en la ficha o en la lista común
    .map((x) => x.replace(/^WhatsApp y (formularios?)$/i, (_, f: string) => `${f[0].toUpperCase()}${f.slice(1)} de contacto`));
  return (
    <ul className="ticks">
      {extra && <li className="plan__extra">{extra}</li>}
      {propios.map((x) => <li key={x}>{x}</li>)}
      {FICHA_COMUN.incluido.map((x) => <li key={x}>{x}</li>)}
    </ul>
  );
}

/** Tarjeta del plan que tiene la promo vigente: precio rebajado, ahorro, días que quedan y botón directo a WhatsApp. */
function PlanPromo({ p }: { p: PlanWeb }) {
  const correo = CORREO.paraWeb;
  return (
    <article id="promo" className="plan plan--promo rv" aria-labelledby={`plan-${p.id}-promo`} data-promo="">
      <p className="plan__cinta">{PROMOCION.etiqueta} · <span data-quedan="">{quedanPromo()}</span></p>
      <h3 id={`plan-${p.id}-promo`}>{p.nombre}</h3>
      <div className="plan__price">
        <small className="plan__desde">Antes <s>{soles(PROMOCION.precioNormal)}</s></small>
        {soles(PROMOCION.precio)}
      </div>
      <p className="plan__ahorro">Ahorras {soles(PROMOCION.ahorro)}</p>
      <p className="plan__for">{p.texto}</p>
      <a className="btn btn--lg btn--lime" href={waTexto(PROMOCION.mensaje, PROMOCION.campana)} target="_blank" rel="noopener" data-plan={`${p.id}_promo`}>
        <Icon id="wa" />Contratar este paquete
      </a>
      <p className="plan__inc">Qué incluye</p>
      <Incluye p={p} extra={PROMOCION.extra} />
      <Ficha p={{ ...p, dominio: ".com incluido 1 año (promo)" }} />
      <p className="plan__promo">Válida hasta el {PROMOCION.finTexto}. {PROMOCION.condiciones}</p>
      <a className="plan__mas" href="#correo">¿Quieres correos con tu dominio? Agrega {correo.nombre.replace(" para tu web", "")} por {soles(correo.precio)} →</a>
    </article>
  );
}

/** Precios: los 4 paquetes web con su ficha completa, la tarjeta de proyectos a medida y el correo corporativo. Datos en lib/servicios.ts. */
export function Precios() {
  const promo = promoActiva();
  return (
    <section className="sec" id="precios" aria-labelledby="precios-t">
      <div className="wrap">
        <div className="sec__head rv">
          <p className="eyebrow">Precios y paquetes</p>
          <h2 id="precios-t" className="tit"><b>Precios claros desde el inicio.</b> <span>Sabes qué incluye antes de contratar.</span></h2>
        </div>
        <div className="plans">
          {planes.map((p) => {
            // Con promo se renderizan las dos tarjetas: la de la promo y la normal (oculta hasta que la promo vence; ver app/layout.tsx).
            const conPromo = promo && p.id === PROMOCION.planId;
            return [
              conPromo ? <PlanPromo key={`${p.id}-promo`} p={p} /> : null,
            <article key={p.id} className={`plan rv${p.destacado ? " plan--hl" : ""}`} aria-labelledby={`plan-${p.id}`} {...(conPromo ? { "data-sin-promo": "" } : {})}>
              {p.destacado && <span className="plan__sello">Recomendado</span>}
              <h3 id={`plan-${p.id}`}>{p.nombre}</h3>
              <p className="plan__for">{p.texto}</p>
              <div className="plan__price">{p.esDesde && <small className="plan__desde">Desde</small>}{soles(p.precio)}</div>
              <a className={`btn btn--lg ${p.destacado ? "btn--lime" : "btn--ghost"}`} href={waTexto(p.mensaje, p.campana)}
                target="_blank" rel="noopener" data-plan={p.id}>
                Contratar este paquete<span className="sr-only">: {p.nombre}</span><Icon id="right" />
              </a>
              <p className="plan__inc">Qué incluye</p>
              <Incluye p={p} />
              <Ficha p={p} />
            </article>,
            ];
          })}
        </div>

        <div className="plan-extra rv">
          <div className="plan-extra__txt">
            <h3>{A_MEDIDA.nombre}</h3>
            <p>{A_MEDIDA.texto}</p>
            <ul className="ticks plan-extra__inc">{A_MEDIDA.incluye.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
          <div className="plan-extra__lado">
            <b className="plan-extra__precio">{A_MEDIDA.precio}</b>
            <small>Plazo y precio según tu proyecto</small>
            <a className="btn btn--lime btn--lg" data-plan="a_medida"
              href={waTexto("Hola NEXUSDV, vengo de su web y quiero cotizar una app, un sistema, una integración o un asistente con IA.", "a_medida")}
              target="_blank" rel="noopener">{A_MEDIDA.boton}<Icon id="right" /></a>
          </div>
        </div>

        <CompararPlanes />
        <ul className="garant rv" aria-label="Lo que siempre incluye trabajar con nosotros">
          <li><Icon id="chk" />Cotización sin costo</li>
          <li><Icon id="chk" />Apruebas el diseño antes de programar</li>
          <li><Icon id="chk" />30 días de soporte sin costo después de publicar</li>
        </ul>

        <div id="correo" className="mail rv">
          <div className="mail__head">
            <span className="mail__ico"><Icon id="mail" /></span>
            <h3>{CORREO.titulo}</h3>
            <p>{CORREO.texto}</p>
            <small className="mail__nota">{CORREO.nota}</small>
          </div>
          <div className="mail__opts">
            {CORREO.planes.map((c) => (
              <a key={c.id} className={`mail__opt${c.destacado ? " mail__opt--hl" : ""}`} href={waTexto(c.mensaje, c.campana)} target="_blank" rel="noopener" data-plan={c.id}>
                <span className="mail__name">{c.nombre}</span>
                <b className="mail__price">{soles(c.precio)}</b>
                <small>{c.detalle}</small>
                <span className="mail__cta">Cotizar<Icon id="right" /></span>
              </a>
            ))}
          </div>
        </div>
        <p className="renov rv"><b>Renovaciones y extras:</b> {RENOVACIONES.join(" · ")}</p>
        <p className="plans__note">{NOTA_PRECIOS}</p>
      </div>
    </section>
  );
}
