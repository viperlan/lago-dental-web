import type { Metadata } from "next";
import { serviciosPorEspecialidad } from "@/lib/servicios";
import { textos } from "@/lib/textos";
import { EncabezadoPagina, FilaServicio } from "@/components/Piezas";

export const metadata: Metadata = {
  title: textos.servicios.titulo,
  description: textos.meta.servicios,
  alternates: { canonical: "/servicios" },
};

export default function PaginaServicios() {
  return (
    <>
      <EncabezadoPagina titulo={textos.servicios.titulo} intro={textos.servicios.intro} />
      <div className="contenedor space-y-16 pt-6 pb-seccion md:space-y-20">
        {serviciosPorEspecialidad().map((grupo) => (
          <section
            key={grupo.especialidad}
            aria-label={grupo.especialidad}
            className="grid gap-x-[var(--gap-columns)] gap-y-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)]"
          >
            <h2 className="text-2xl lg:pt-6">{grupo.especialidad}</h2>
            <ul className="border-b border-rule">
              {grupo.servicios.map((servicio) => (
                <li key={servicio.slug}>
                  <FilaServicio servicio={servicio} conEspecialidad={false} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
