import type { Metadata } from "next";
import Link from "next/link";
import { profesionales, serviciosDeProfesional } from "@/lib/profesionales";
import { textos } from "@/lib/textos";
import { EncabezadoPagina, FotoProfesional } from "@/components/Piezas";

export const metadata: Metadata = {
  title: textos.equipo.titulo,
  description: textos.meta.equipo,
  alternates: { canonical: "/equipo" },
};

export default function PaginaEquipo() {
  return (
    <>
      <EncabezadoPagina titulo={textos.equipo.titulo} intro={textos.equipo.intro} />
      <ul className="mx-auto max-w-contenido space-y-14 px-5 pt-8 pb-seccion">
        {profesionales.map((p) => (
          <li key={p.slug}>
            <article
              id={p.slug}
              aria-labelledby={`${p.slug}-nombre`}
              className="grid scroll-mt-28 gap-6 md:grid-cols-[16rem_1fr] md:gap-10"
            >
              <div className="max-w-64">
                <FotoProfesional profesional={p} />
              </div>
              <div className="max-w-lectura">
                <h2 id={`${p.slug}-nombre`} className="text-3xl font-semibold">
                  {p.nombre}
                </h2>
                <p className="mt-2 text-lg">{p.titulo}</p>
                <p className="text-texto-suave">{p.especialidad}</p>
                <p className="mt-4">{p.bio}</p>
                <h3 className="mt-6 text-xl font-semibold">{textos.equipo.serviciosQueOfrece}</h3>
                <ul className="mt-1">
                  {serviciosDeProfesional(p).map((s) => (
                    <li key={s.slug}>
                      <Link
                        href={`/servicios/${s.slug}`}
                        className="inline-flex min-h-12 items-center underline underline-offset-4"
                      >
                        {s.nombre}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </>
  );
}
