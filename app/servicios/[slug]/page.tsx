import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { obtenerServicio, servicios } from "@/lib/servicios";
import { profesionalesDeServicio } from "@/lib/profesionales";
import { textos } from "@/lib/textos";
import { BotonWhatsApp } from "@/components/BotonWhatsApp";
import { AvisoBorrador, EnlaceTexto, NotaEvaluacion } from "@/components/Piezas";

// Solo existen las páginas generadas en el build (exportación estática).
export const dynamicParams = false;

export function generateStaticParams() {
  return servicios.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/servicios/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const servicio = obtenerServicio(slug);
  if (!servicio) return {};
  return {
    title: servicio.nombre,
    description: servicio.resumen,
    alternates: { canonical: `/servicios/${servicio.slug}` },
  };
}

export default async function PaginaServicio({ params }: PageProps<"/servicios/[slug]">) {
  const { slug } = await params;
  const servicio = obtenerServicio(slug);
  if (!servicio) notFound();

  const profesionales = profesionalesDeServicio(servicio.slug);
  const e = servicio.explicacion;
  const apartados = e
    ? [
        { titulo: textos.servicio.queEs, texto: e.queEs },
        { titulo: textos.servicio.paraQueSirve, texto: e.paraQueSirve },
        { titulo: textos.servicio.procedimiento, texto: e.procedimiento },
        { titulo: textos.servicio.cuandoConsultar, texto: e.cuandoConsultar },
      ]
    : [];

  return (
    <article className="contenedor pt-14 pb-seccion md:pt-20">
      <header className="max-w-[48rem]">
        <h1>{servicio.nombre}</h1>
        <p className="mt-5">
          <span className="pastilla pastilla-fija">{servicio.especialidad}</span>
        </p>
        <p className="mt-5 max-w-[44ch] text-lead text-ink-2">{servicio.resumen}</p>
        {servicio.requiereValoracion && (
          <p className="mt-4 font-semibold text-accent-deep">{textos.servicio.valoracionPrevia}</p>
        )}
      </header>

      <div className="mt-12 grid grid-cols-[minmax(0,1fr)] items-start gap-x-[var(--gap-columns)] gap-y-12 lg:grid-cols-[minmax(0,40rem)_minmax(0,1fr)]">
        <div>
          {!servicio.revisado && <AvisoBorrador />}

          {apartados.length > 0 ? (
            <div className="mt-4">
              {apartados.map((a) => (
                <section key={a.titulo} className="border-b border-rule py-8">
                  <h2 className="text-2xl">{a.titulo}</h2>
                  <p className="mt-3">{a.texto}</p>
                </section>
              ))}
            </div>
          ) : (
            <p className="mt-10 text-muted">{textos.explicacionPendiente}</p>
          )}

          <div className="mt-10">
            <NotaEvaluacion />
          </div>

          <div className="mt-8">
            <EnlaceTexto href="/servicios">{textos.servicio.volver}</EnlaceTexto>
          </div>
        </div>

        <aside className="bandeja px-5 py-8 sm:px-8 lg:sticky lg:top-32">
          <section>
            <h2 className="text-2xl">{textos.servicio.profesionales}</h2>
            {profesionales.length > 0 ? (
              <ul className="mt-3">
                {profesionales.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/equipo#${p.slug}`} className="enlace">
                      {p.nombre}, {p.especialidad}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-muted">{textos.servicio.sinProfesionales}</p>
            )}
          </section>

          <BotonWhatsApp
            className="mt-8 w-full sm:w-auto"
            variante="compacto"
            mensaje={textos.mensajeWhatsAppServicio(servicio.nombre)}
          />
        </aside>
      </div>
    </article>
  );
}
