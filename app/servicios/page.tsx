import type { Metadata } from "next";
import { serviciosPorEspecialidad } from "@/lib/servicios";
import { textos } from "@/lib/textos";
import { EncabezadoPagina, TarjetaServicio } from "@/components/Piezas";

export const metadata: Metadata = {
  title: textos.servicios.titulo,
  description: textos.meta.servicios,
  alternates: { canonical: "/servicios" },
};

export default function PaginaServicios() {
  return (
    <>
      <EncabezadoPagina titulo={textos.servicios.titulo} intro={textos.servicios.intro} />
      <div className="mx-auto max-w-contenido space-y-12 px-5 pt-6 pb-seccion">
        {serviciosPorEspecialidad().map((grupo) => (
          <section key={grupo.especialidad} aria-label={grupo.especialidad}>
            <h2 className="text-3xl font-semibold">{grupo.especialidad}</h2>
            <ul className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {grupo.servicios.map((servicio) => (
                <li key={servicio.slug}>
                  <TarjetaServicio servicio={servicio} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
