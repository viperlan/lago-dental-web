import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { obtenerServicio, servicios } from "@/lib/servicios";
import { profesionalesDeServicio } from "@/lib/profesionales";
import { textos } from "@/lib/textos";
import { BotonWhatsApp } from "@/components/BotonWhatsApp";
import { IconoReloj, IconoServicio } from "@/components/Iconos";
import { Dato } from "@/components/Marcador";
import { EnlaceTexto, iniciales, NotaEvaluacion } from "@/components/Piezas";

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

const paso = (n: number) => ({ "--i": n }) as CSSProperties;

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
    <article>
      <header className="contenedor pt-14 pb-12 md:pt-20 md:pb-16">
        <span className="entrar chip-icono size-16" style={paso(0)}>
          <IconoServicio slug={servicio.slug} tamano={32} />
        </span>
        <h1 className="entrar mt-6" style={paso(1)}>
          {servicio.nombre}
        </h1>
        <div className="entrar mt-5 flex flex-wrap items-center gap-3" style={paso(2)}>
          <span className="etiqueta-tag">{servicio.especialidad}</span>
          {servicio.requiereValoracion && (
            <span className="etiqueta-tag etiqueta-tag-borde gap-2">
              <IconoReloj tamano={18} />
              {textos.servicio.valoracionPrevia}
            </span>
          )}
        </div>
        <p className="entrar mt-6 max-w-[46ch] text-lead text-ink-2" style={paso(3)}>
          {servicio.resumen}
        </p>
      </header>

      <div className="banda-interior bg-tint">
        <div className="contenedor grid grid-cols-[minmax(0,1fr)] items-start gap-x-[var(--gap-columns)] gap-y-8 lg:grid-cols-[minmax(0,44rem)_minmax(0,1fr)]">
          <div className="revelar">
            {apartados.length > 0 ? (
              <div className="tarjeta px-6 py-4 sm:px-10 sm:py-6">
                {apartados.map((a) => (
                  <section key={a.titulo} className="border-b border-rule py-7 last:border-b-0">
                    <h2 className="text-2xl">{a.titulo}</h2>
                    <p className="mt-3">{a.texto}</p>
                  </section>
                ))}
              </div>
            ) : (
              <p className="tarjeta px-6 py-6 text-muted">{textos.explicacionPendiente}</p>
            )}

            <div className="mt-6">
              <NotaEvaluacion />
            </div>

            <div className="mt-6">
              <EnlaceTexto href="/servicios">{textos.servicio.volver}</EnlaceTexto>
            </div>
          </div>

          <aside className="tarjeta revelar px-6 py-8 sm:px-8 lg:sticky lg:top-32">
            <section>
              <h2 className="text-xl">{textos.servicio.profesionales}</h2>
              {profesionales.length > 0 ? (
                <ul className="mt-4 space-y-2">
                  {profesionales.map((p) => (
                    <li key={p.slug}>
                      <Link
                        href={`/equipo#${p.slug}`}
                        className="group flex min-h-14 items-center gap-3 rounded-[var(--radius-chip)] no-underline"
                      >
                        <span
                          aria-hidden="true"
                          className="grid size-11 flex-none place-items-center rounded-full bg-chip font-display text-base font-semibold text-accent-deep"
                        >
                          {iniciales(p.nombre)}
                        </span>
                        <span>
                          <span className="block font-semibold text-accent underline decoration-[1.5px] underline-offset-[0.22em] group-hover:text-accent-deep">
                            {p.nombre}
                          </span>
                          <span className="block text-muted">{p.especialidad}</span>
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
  );
}
