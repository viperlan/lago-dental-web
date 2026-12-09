import type { Metadata } from "next";
import Link from "next/link";
import { profesionales, serviciosDeProfesional } from "@/lib/profesionales";
import { textos } from "@/lib/textos";
import { EncabezadoPagina, FotoProfesional } from "@/components/Piezas";
import { ListaHorarios } from "@/components/Ubicacion";

export const metadata: Metadata = {
  title: textos.equipo.titulo,
  description: textos.meta.equipo,
  alternates: { canonical: "/equipo" },
};

export default function PaginaEquipo() {
  return (
    <>
      <EncabezadoPagina titulo={textos.equipo.titulo} intro={textos.equipo.intro} />
      <ul className="contenedor pt-6 pb-seccion">
        {profesionales.map((p) => (
          <li key={p.slug} className="border-t border-rule py-10 last:border-b md:py-14">
            <article
              id={p.slug}
              aria-labelledby={`${p.slug}-nombre`}
              className="grid scroll-mt-32 gap-x-[var(--gap-columns)] gap-y-6 sm:grid-cols-[minmax(0,13rem)_minmax(0,1fr)] lg:grid-cols-[minmax(0,16rem)_minmax(0,1fr)]"
            >
              <div className="max-w-56 sm:max-w-none">
                <FotoProfesional profesional={p} />
              </div>
              <div className="max-w-[40rem]">
                <h2 id={`${p.slug}-nombre`}>{p.nombre}</h2>
                <p className="mt-3 text-lg">{p.titulo}</p>
                <p className="text-muted">{p.especialidad}</p>
                <p className="mt-5">{p.bio}</p>
                <h3 className="mt-8">{textos.equipo.horario}</h3>
                <div className="mt-3">
                  {p.soloConCitaPrevia ? (
                    <p>{textos.equipo.soloConCitaPrevia}</p>
                  ) : (
                    <ListaHorarios horarios={p.horario} />
                  )}
                </div>
                <h3 className="mt-8">{textos.equipo.serviciosQueOfrece}</h3>
                <ul className="mt-4 flex flex-wrap gap-3">
                  {serviciosDeProfesional(p).map((s) => (
                    <li key={s.slug}>
                      <Link href={`/servicios/${s.slug}`} className="pastilla">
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
