import { A_MEDIDA, planes, waTexto } from "@/lib/data";
import { CORREO, NOTA_PRECIOS, PROMOCION, RENOVACIONES, promoActiva, quedanPromo, soles, type PlanWeb } from "@/lib/servicios";
import { Icon } from "./Icons";
import { CompararPlanes } from "./CompararPlanes";

/** Plan de correos pensado para quien ya tiene (o contrata) su web: se ofrece desde la tarjeta de la promo. */
const CORREO_WEB = CORREO.planes.find((c) => c.id === "correo3web");

/** Tarjeta del plan que tiene la promo vigente: precio rebajado, ahorro, días que quedan y botón directo a WhatsApp. */
function PlanPromo({ p }: { p: PlanWeb }) {
  return (
    <article id="promo" className="plan plan--promo rv">
      <p className="plan__cinta">{PROMOCION.etiqueta} · {quedanPromo()}</p>
      <h3>{p.nombre}</h3>
      <div className="plan__price">
        <small className="plan__desde">Antes <s>{soles(PROMOCION.precioNormal)}</s></small>
        {soles(PROMOCION.precio)}
      </div>
      <p className="plan__ahorro">Ahorras {soles(PROMOCION.ahorro)}</p>
      <p className="plan__for">{p.texto}</p>
      <a className="btn btn--lg btn--lime" href={waTexto(PROMOCION.mensaje, PROMOCION.campana)} target="_blank" rel="noopener">
        <Icon id="wa" />Pedir la promo
      </a>
      <p className="plan__plazo"><Icon id="chk" />Lista en {p.plazo}</p>
      <p className="plan__inc">Qué incluye</p>
      <ul className="ticks">
        <li className="plan__extra">{PROMOCION.extra}</li>
        {p.incluye.map((x) => <li key={x}>{x}</li>)}
      </ul>
      <p className="plan__promo">Válida hasta el {PROMOCION.finTexto}. {PROMOCION.condiciones}</p>
      {CORREO_WEB && (
        <a className="plan__mas" href="#correo">¿Quieres correos con tu dominio? Agrega {CORREO_WEB.nombre.replace(" para tu web", "")} por {soles(CORREO_WEB.precio)} →</a>
      )}
    </article>
  );
}

/** Precios: los 4 planes web, una línea para lo que va a medida y qué incluye. Datos en lib/servicios.ts. */
export function Precios() {
  const promo = promoActiva();
  return (
    <section className="sec" id="precios" aria-labelledby="precios-t">
      <div className="wrap">
        <div className="sec__head rv">
          <p className="eyebrow">Precios</p>
          <h2 id="precios-t" className="tit tit--c"><b>Precios claros desde el inicio.</b> <span>Elige el tipo de web que necesitas.</span></h2>
        </div>
        <div className="plans">
          {planes.map((p) => promo && p.id === PROMOCION.planId ? <PlanPromo key={p.id} p={p} /> : (
            <article key={p.id} className={`plan rv${p.destacado ? " plan--hl" : ""}`}>
              {p.destacado && <span className="plan__sello">Recomendado</span>}
              <h3>{p.nombre}</h3>
              <p className="plan__for">{p.texto}</p>
              <div className="plan__price">{p.esDesde && <small className="plan__desde">Desde</small>}{soles(p.precio)}</div>
              <a className={`btn btn--lg ${p.destacado ? "btn--lime" : "btn--ghost"}`} href={waTexto(p.mensaje, p.campana)}
                target="_blank" rel="noopener">Cotizar {p.nombre.toLowerCase()}<Icon id="right" /></a>
              <p className="plan__plazo"><Icon id="chk" />Lista en {p.plazo}</p>
              <p className="plan__inc">Qué incluye</p>
              <ul className="ticks">{p.incluye.map((x) => <li key={x}>{x}</li>)}</ul>
            </article>
          ))}
        </div>
        <CompararPlanes />
        <ul className="garant rv" aria-label="Lo que siempre incluye trabajar con nosotros">
          <li><Icon id="chk" />Cotización sin costo</li>
          <li><Icon id="chk" />Apruebas el diseño antes de programar</li>
          <li><Icon id="chk" />30 días de soporte sin costo después de publicar</li>
        </ul>
        <div className="plan-extra rv">
          <div>
            <h3>{A_MEDIDA.nombre}</h3>
            <p>{A_MEDIDA.texto}</p>
          </div>
          <b className="plan-extra__precio">{A_MEDIDA.precio}</b>
          <a className="btn btn--ghost" href={waTexto("Hola NEXUSDV, vengo de su web y quiero cotizar una app, un sistema o un asistente con IA.")} target="_blank" rel="noopener">{A_MEDIDA.boton}<Icon id="right" /></a>
        </div>
        <div id="correo" className="mail rv">
          <div className="mail__head">
            <span className="mail__ico"><Icon id="mail" /></span>
            <h3>{CORREO.titulo}</h3>
            <small className="mail__nota">{CORREO.nota}</small>
          </div>
          <div className="mail__opts">
            {CORREO.planes.map((c) => (
              <a key={c.id} className={`mail__opt${c.destacado ? " mail__opt--hl" : ""}`} href={waTexto(c.mensaje, c.campana)} target="_blank" rel="noopener">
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
