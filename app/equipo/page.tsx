import type { Metadata } from "next";
import Link from "next/link";
import { profesionales, serviciosDeProfesional } from "@/lib/profesionales";
import { textos } from "@/lib/textos";
import { Dato } from "@/components/Marcador";
import {
  CierreAgendar,
  EncabezadoPagina,
  EtiquetasProfesional,
  RetratoProfesional,
} from "@/components/Piezas";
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

      <div className="bg-surface pt-6 pb-seccion md:pt-10">
        <ul className="contenedor">
          {profesionales.map((p) => (
            <li key={p.slug} className="border-b border-rule-strong last:border-b-0">
              <article
                id={p.slug}
                aria-labelledby={`${p.slug}-nombre`}
                className="grid scroll-mt-28 gap-x-[var(--gap-columns)] gap-y-8 py-12 sm:grid-cols-[minmax(0,13rem)_minmax(0,1fr)] md:py-16 lg:grid-cols-12"
              >
                <div className="max-w-60 sm:max-w-none lg:col-span-3">
                  <RetratoProfesional profesional={p} />
                </div>

                <div className="min-w-0 lg:col-span-4">
                  <h2 id={`${p.slug}-nombre`} className="text-[clamp(2.125rem,1.5rem+1.8vw,3.25rem)]">
                    {p.nombre}
                  </h2>
                  <p className="mt-2">
                    <Dato valor={p.titulo} />
                  </p>
                  <div className="mt-5">
                    <EtiquetasProfesional profesional={p} />
                  </div>
                  <p className="mt-5">
                    <Dato valor={p.bio} />
                  </p>
                </div>

                <div className="grid min-w-0 content-start gap-8 sm:col-start-2 lg:col-span-5 lg:col-start-8">
                  {!p.soloConCitaPrevia && (
                    <section aria-labelledby={`${p.slug}-horario`}>
                      <h3 id={`${p.slug}-horario`} className="rotulo font-body">
                        {textos.equipo.horario}
                      </h3>
                      <div className="mt-2">
                        <ListaHorarios horarios={p.horario} />
                      </div>
                    </section>
                  )}

                  <section aria-labelledby={`${p.slug}-servicios`}>
                    <h3 id={`${p.slug}-servicios`} className="rotulo font-body">
                      {textos.equipo.serviciosQueOfrece}
                    </h3>
                    <ul className="mt-1 grid gap-x-6 sm:grid-cols-2">
                      {serviciosDeProfesional(p).map((s) => (
                        <li key={s.slug}>
                          <Link href={`/servicios/${s.slug}`} className="enlace">
                            {s.nombre}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </section>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>

      <CierreAgendar />
    </>
  );
}
