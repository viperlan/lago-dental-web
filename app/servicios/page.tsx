import type { Metadata } from "next";
import { serviciosPorEspecialidad } from "@/lib/servicios";
import { textos } from "@/lib/textos";
import { CierreAgendar, EncabezadoPagina, FilaServicio } from "@/components/Piezas";

export const metadata: Metadata = {
  title: textos.servicios.titulo,
  description: textos.meta.servicios,
  alternates: { canonical: "/servicios" },
};

export default function PaginaServicios() {
  const grupos = serviciosPorEspecialidad();
  return (
    <>
      <EncabezadoPagina titulo={textos.servicios.titulo} intro={textos.servicios.intro} />

      {/* Cada especialidad: su nombre a la izquierda (fijo al hacer scroll en escritorio) y sus servicios en filas. */}
      <div className="bg-surface pt-16 pb-seccion md:pt-20">
        <div className="contenedor space-y-20 md:space-y-28">
          {grupos.map((grupo) => {
            const id = `esp-${grupo.especialidad.toLowerCase().normalize("NFD").replace(/[^\w]+/g, "-")}`;
            return (
              <section
                key={grupo.especialidad}
                aria-labelledby={id}
                className="grid items-start gap-x-[var(--gap-columns)] gap-y-6 lg:grid-cols-12"
              >
                <div className="lg:sticky lg:top-[calc(var(--header-alto)+2rem)] lg:col-span-4">
                  <h2 id={id} className="text-[clamp(2rem,1.4rem+1.6vw,3rem)]">
                    {grupo.especialidad}
                  </h2>
                  <p className="mt-2 text-sm text-muted">
                    {textos.servicios.cantidad(grupo.servicios.length)}
                  </p>
                </div>
                <ul className="lg:col-span-8">
                  {grupo.servicios.map((servicio) => (
                    <FilaServicio key={servicio.slug} servicio={servicio} />
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </div>

      <CierreAgendar />
    </>
  );
}
