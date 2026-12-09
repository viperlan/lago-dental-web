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
    <article className="mx-auto max-w-contenido px-5 pt-12 pb-seccion md:pt-16">
      <div className="max-w-lectura">
        <p className="text-texto-suave">{servicio.especialidad}</p>
        <h1 className="mt-1 text-4xl font-semibold md:text-5xl">{servicio.nombre}</h1>
        <p className="mt-4 text-lg">{servicio.resumen}</p>

        {!servicio.revisado && (
          <div className="mt-6">
            <AvisoBorrador />
          </div>
        )}

        {apartados.length > 0 ? (
          <div className="mt-10 space-y-8">
            {apartados.map((a) => (
              <section key={a.titulo}>
                <h2 className="text-2xl font-semibold">{a.titulo}</h2>
                <p className="mt-2">{a.texto}</p>
              </section>
            ))}
          </div>
        ) : (
          <p className="mt-10 text-texto-suave">{textos.explicacionPendiente}</p>
        )}

        <div className="mt-10">
          <NotaEvaluacion />
        </div>

        <section className="mt-10">
          <h2 className="text-2xl font-semibold">{textos.servicio.profesionales}</h2>
          {profesionales.length > 0 ? (
            <ul className="mt-2">
              {profesionales.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/equipo#${p.slug}`}
                    className="inline-flex min-h-12 items-center underline underline-offset-4"
                  >
                    {p.nombre}, {p.especialidad}
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-texto-suave">{textos.servicio.sinProfesionales}</p>
          )}
        </section>

        <BotonWhatsApp
          className="mt-10"
          mensaje={textos.mensajeWhatsAppServicio(servicio.nombre)}
        />

        <div className="mt-8">
          <EnlaceTexto href="/servicios">{textos.servicio.volver}</EnlaceTexto>
        </div>
      </div>
    </article>
  );
}
