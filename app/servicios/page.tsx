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
      <div className="banda-interior bg-tint">
        <div className="contenedor space-y-16 md:space-y-20">
          {serviciosPorEspecialidad().map((grupo) => (
            <section key={grupo.especialidad} aria-label={grupo.especialidad} className="revelar">
              <h2 className="text-2xl">{grupo.especialidad}</h2>
              <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {grupo.servicios.map((servicio) => (
                  <li key={servicio.slug}>
                    <TarjetaServicio servicio={servicio} />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
