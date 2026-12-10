import type { Metadata } from "next";
import Link from "next/link";
import { profesionales, serviciosDeProfesional } from "@/lib/profesionales";
import { textos } from "@/lib/textos";
import { Dato } from "@/components/Marcador";
import { EncabezadoPagina, EtiquetasProfesional, RetratoProfesional } from "@/components/Piezas";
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
      <div className="banda-interior bg-tint">
        <ul className="contenedor grid gap-6 lg:grid-cols-2">
          {profesionales.map((p) => (
            <li key={p.slug} className="revelar">
              <article
                id={p.slug}
                aria-labelledby={`${p.slug}-nombre`}
                className="tarjeta grid h-full scroll-mt-32 gap-6 p-5 sm:grid-cols-[minmax(0,11rem)_minmax(0,1fr)] sm:p-6"
              >
                <div className="max-w-52 sm:max-w-none">
                  <RetratoProfesional profesional={p} />
                </div>
                <div className="min-w-0 sm:py-2">
                  <h2 id={`${p.slug}-nombre`} className="text-2xl">
                    {p.nombre}
                  </h2>
                  <p className="mt-1">
                    <Dato valor={p.titulo} />
                  </p>
                  <div className="mt-4">
                    <EtiquetasProfesional profesional={p} />
                  </div>
                  <p className="mt-4">
                    <Dato valor={p.bio} />
                  </p>

                  {!p.soloConCitaPrevia && (
                    <>
                      <h3 className="mt-6 text-lg">{textos.equipo.horario}</h3>
                      <div className="mt-2">
                        <ListaHorarios horarios={p.horario} />
                      </div>
                    </>
                  )}

                  <h3 className="mt-6 text-lg">{textos.equipo.serviciosQueOfrece}</h3>
                  <ul className="mt-1 flex flex-wrap gap-x-5">
                    {serviciosDeProfesional(p).map((s) => (
                      <li key={s.slug}>
                        <Link href={`/servicios/${s.slug}`} className="enlace font-medium">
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
      </div>
    </>
  );
}
