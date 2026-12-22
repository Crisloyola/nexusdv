import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { proyectoPorSlug, proyectos, testimonios, waTexto } from "@/lib/data";
import { SITIO_URL } from "@/lib/seo";
import { Icon, IconSprite, Logo } from "@/components/Icons";
import { Medicion } from "@/components/Medicion";
import { Capas } from "@/components/Capas";

type Props = { params: Promise<{ slug: string }> };

/** Una ficha por proyecto, generada al compilar desde lib/data.ts. Solo hechos de lo entregado: sin métricas ni datos inventados. */
export function generateStaticParams() {
  return proyectos.map((p) => ({ slug: p.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = proyectoPorSlug((await params).slug);
  if (!p) return {};
  const titulo = `${p.nombre}: ${p.etiqueta.split(" · ")[1] ?? "proyecto"} · NEXUSDV`;
  return {
    title: titulo,
    description: p.descripcion,
    alternates: { canonical: `/proyectos/${p.slug}` },
    openGraph: { type: "article", title: titulo, description: p.descripcion, url: `${SITIO_URL}/proyectos/${p.slug}`, images: [{ url: p.imgDesktop.src, width: p.imgDesktop.w, height: p.imgDesktop.h, alt: p.imgDesktop.alt }] },
    twitter: { card: "summary_large_image", title: titulo, description: p.descripcion, images: [p.imgDesktop.src] },
  };
}

export default async function FichaProyecto({ params }: Props) {
  const p = proyectoPorSlug((await params).slug);
  if (!p) notFound();
  const i = proyectos.indexOf(p);
  const anterior = proyectos[(i - 1 + proyectos.length) % proyectos.length];
  const siguiente = proyectos[(i + 1) % proyectos.length];
  const [categoria, tipo] = p.etiqueta.split(" · ");
  const testimonio = testimonios.find((t) => t.negocio === p.nombre);
  const wa = waTexto(`Hola NEXUSDV, vi el proyecto ${p.nombre} en su web y quiero algo similar para mi negocio.`, `ficha_${p.slug}`);

  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        name: p.nombre,
        description: p.descripcion,
        url: `${SITIO_URL}/proyectos/${p.slug}`,
        image: `${SITIO_URL}${p.imgDesktop.src}`,
        genre: tipo ?? categoria,
        creator: { "@id": `${SITIO_URL}/#negocio` },
        sameAs: p.url,
        ...(p.tecnologias ? { keywords: Object.values(p.tecnologias).flat().join(", ") } : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: SITIO_URL },
          { "@type": "ListItem", position: 2, name: "Proyectos", item: `${SITIO_URL}/#proyectos` },
          { "@type": "ListItem", position: 3, name: p.nombre, item: `${SITIO_URL}/proyectos/${p.slug}` },
        ],
      },
    ],
  }).replace(/</g, "\\u003c");

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <IconSprite />
      <header className="fh">
        <div className="wrap fh__in">
          <a className="logo" href="/" aria-label="NEXUSDV, ir al inicio"><i><Logo /></i>NEXUSDV</a>
          <a className="btn btn--lime top__cta" aria-label="Solicitar cotización por WhatsApp" href={wa} target="_blank" rel="noopener" data-ubicacion={`ficha_cabecera_${p.slug}`}>
            <Icon id="wa" /><span>Solicitar cotización</span>
          </a>
        </div>
      </header>

      <main className="ficha-p">
        <div className="wrap">
          <nav className="migas" aria-label="Ruta">
            <ol>
              <li><a href="/">Inicio</a></li>
              <li><a href="/#proyectos">Proyectos</a></li>
              <li aria-current="page">{p.nombre}</li>
            </ol>
          </nav>

          <div className="ficha-p__head">
            <p className="cs__cat">{categoria}{tipo && <span>{tipo}</span>}</p>
            <h1>{p.nombre}</h1>
            <p className="ficha-p__lead">{p.descripcion}</p>
            <div className="ficha-p__btns">
              <a className="btn btn--lime btn--lg" href={p.url} target="_blank" rel="noopener" data-ubicacion={`proyecto_${p.dominio}`}>
                {p.urlTexto}<span className="sr-only"> (se abre en otra pestaña)</span><Icon id="arr" />
              </a>
              <a className="btn btn--ghost btn--lg" href={wa} target="_blank" rel="noopener" data-ubicacion={`ficha_${p.slug}`}>
                <Icon id="wa" />Quiero un proyecto así
              </a>
            </div>
          </div>

          <div className="ficha-p__vista">
            <figure className="ficha-p__win">
              <span className="case__bar"><i /><i /><i /><span>{p.dominio}</span></span>
              <Image src={p.imgDesktop.src} width={p.imgDesktop.w} height={p.imgDesktop.h} alt={p.imgDesktop.alt} priority quality={80} sizes="(max-width: 960px) 92vw, 860px" />
              <figcaption className="sr-only">Vista en computadora</figcaption>
            </figure>
            <figure className="ficha-p__ph">
              <Image src={p.imgMovil.src} width={p.imgMovil.w} height={p.imgMovil.h} alt={p.imgMovil.alt} quality={80} sizes="(max-width: 960px) 40vw, 260px" />
              <figcaption>Vista en celular</figcaption>
            </figure>
          </div>

          <div className="ficha-p__grid">
            <section aria-labelledby="f-caso">
              <h2 id="f-caso">El proyecto</h2>
              <dl className="ficha-p__caso">
                <div><dt>El reto</dt><dd>{p.caso.problema}</dd></div>
                <div><dt>La solución</dt><dd>{p.caso.solucion}</dd></div>
                <div><dt>Lo que logró</dt><dd>{p.caso.resultado}</dd></div>
              </dl>
            </section>
            <aside className="ficha-p__lado">
              <section aria-labelledby="f-func">
                <h2 id="f-func">Funcionalidades</h2>
                <ul className="ficha-p__func">{p.datos.map((d) => <li key={d.t}><b>{d.t}</b><span>{d.v}</span></li>)}</ul>
              </section>
              {p.tecnologias && (
                <section aria-labelledby="f-tec">
                  <h2 id="f-tec">Tecnologías</h2>
                  <Capas t={p.tecnologias} />
                  <p className="ficha-p__nota">Detectadas en el código público del sitio.</p>
                </section>
              )}
              <section aria-labelledby="f-link">
                <h2 id="f-link">En línea</h2>
                <a className="ficha-p__url" href={p.url} target="_blank" rel="noopener" data-ubicacion={`proyecto_${p.dominio}`}>{p.dominio}<Icon id="arr" /></a>
              </section>
            </aside>
          </div>

          {testimonio && (
            <blockquote className="ficha-p__testi">
              <p>{testimonio.texto}</p>
              <footer>
                {testimonio.logo && <Image src={testimonio.logo} width={40} height={40} alt="" />}
                <span><b>{testimonio.negocio}</b>{testimonio.proyecto && <small>Cliente · {testimonio.proyecto}</small>}</span>
              </footer>
            </blockquote>
          )}

          <div className="banda__in ficha-p__cta">
            <div className="banda__txt">
              <h2>¿Quieres algo así para tu negocio?</h2>
              <p>Cuéntanos tu idea y te enviamos la cotización sin costo.</p>
            </div>
            <div className="banda__btns">
              <a className="btn btn--lime btn--lg" href={wa} target="_blank" rel="noopener" data-ubicacion={`ficha_cierre_${p.slug}`}><Icon id="wa" />Cotizar por WhatsApp</a>
              <a className="btn btn--ghost btn--lg" href="/#cotizar">Llenar el formulario</a>
            </div>
          </div>

          <nav className="ficha-p__nav" aria-label="Otros proyectos">
            <a href={`/proyectos/${anterior.slug}`}><small>← Anterior</small>{anterior.nombre}</a>
            <a href="/#proyectos" className="ficha-p__todos">Ver todos los proyectos</a>
            <a href={`/proyectos/${siguiente.slug}`}><small>Siguiente →</small>{siguiente.nombre}</a>
          </nav>
        </div>
      </main>

      <footer className="ficha-p__pie">
        <div className="wrap foot">
          <span>© {new Date().getFullYear()} NEXUSDV · Todos los derechos reservados.</span>
          <span className="foot__legal"><a href="/privacidad">Política de privacidad</a><a href="/terminos">Términos y condiciones</a></span>
        </div>
      </footer>
      <Medicion />
    </>
  );
}
