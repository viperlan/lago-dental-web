import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { obtenerServicio, servicios } from "@/lib/servicios";
import { profesionalesDeServicio } from "@/lib/profesionales";
import { textos } from "@/lib/textos";
import { BotonWhatsApp } from "@/components/BotonWhatsApp";
import { IconoReloj } from "@/components/Iconos";
import { Dato } from "@/components/Marcador";
import { CierreAgendar, EncabezadoPagina, EnlaceTexto, iniciales, NotaEvaluacion } from "@/components/Piezas";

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
    <>
      <article>
        <EncabezadoPagina titulo={servicio.nombre} intro={servicio.resumen} rotulo={servicio.especialidad}>
          {servicio.requiereValoracion && (
            <span className="etiqueta-tag etiqueta-tag-borde gap-2">
              <IconoReloj tamano={18} />
              {textos.servicio.valoracionPrevia}
            </span>
          )}
        </EncabezadoPagina>

        <div className="bg-surface pt-14 pb-seccion md:pt-20">
          <div className="contenedor grid items-start gap-x-[var(--gap-columns)] gap-y-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              {apartados.length > 0 ? (
                <ol>
                  {apartados.map((a, i) => (
                    <li
                      key={a.titulo}
                      className="grid gap-x-6 border-t border-rule-strong py-9 first:border-t-0 first:pt-0 sm:grid-cols-[3rem_minmax(0,1fr)]"
                    >
                      <span aria-hidden="true" className="font-display text-xl text-accent sm:pt-2">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <section>
                        <h2 className="text-[clamp(1.75rem,1.4rem+1vw,2.375rem)]">{a.titulo}</h2>
                        <p className="mt-4 max-w-[62ch]">{a.texto}</p>
                      </section>
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="text-muted">{textos.explicacionPendiente}</p>
              )}

              <div className="mt-6 sm:ml-[calc(3rem+1.5rem)]">
                <NotaEvaluacion />
                <div className="mt-8">
                  <EnlaceTexto href="/servicios">{textos.servicio.volver}</EnlaceTexto>
                </div>
              </div>
            </div>

            <aside className="tarjeta px-6 py-8 sm:px-8 lg:sticky lg:top-[calc(var(--header-alto)+2rem)] lg:col-span-4 lg:col-start-9">
              <section>
                <h2 className="text-2xl">{textos.servicio.profesionales}</h2>
                {profesionales.length > 0 ? (
                  <ul className="mt-4 space-y-2">
                    {profesionales.map((p) => (
                      <li key={p.slug}>
                        <Link
                          href={`/equipo#${p.slug}`}
                          className="group flex min-h-14 items-center gap-4 rounded-[var(--radius-chip)] no-underline"
                        >
                          <span
                            aria-hidden="true"
                            className="grid size-12 flex-none place-items-center rounded-full bg-slot font-display text-lg text-accent"
                          >
                            {iniciales(p.nombre)}
                          </span>
                          <span>
                            <span className="block font-semibold text-accent underline decoration-[1.5px] underline-offset-[0.22em] group-hover:text-accent-deep group-hover:decoration-[3px]">
                              {p.nombre}
                            </span>
                            <span className="block text-sm text-muted">{p.especialidad}</span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-3">
                    <Dato valor={textos.servicio.sinProfesionales} />
                  </p>
                )}
              </section>

              <BotonWhatsApp
                className="mt-8 w-full"
                variante="compacto"
                mensaje={textos.mensajeWhatsAppServicio(servicio.nombre)}
              />
            </aside>
          </div>
        </div>
      </article>

      <CierreAgendar />
    </>
  );
}
