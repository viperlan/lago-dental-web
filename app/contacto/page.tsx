import type { Metadata } from "next";
import type { ReactNode } from "react";
import { clinica } from "@/lib/clinica";
import { textos } from "@/lib/textos";
import { BotonWhatsApp } from "@/components/BotonWhatsApp";
import { Dato } from "@/components/Marcador";
import { BotonLlamar, EncabezadoPagina } from "@/components/Piezas";
import { Direccion, EnlaceComoLlegar, ListaHorarios, Telefono } from "@/components/Ubicacion";

export const metadata: Metadata = {
  title: textos.contacto.titulo,
  description: textos.meta.contacto,
  alternates: { canonical: "/contacto" },
};

/** Un dato de contacto sobre la banda oscura: rótulo dorado y contenido crema. */
function Bloque({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <section className="border-t border-band-rule pt-6">
      <h3 className="rotulo font-body">{titulo}</h3>
      <div className="mt-3 text-lg">{children}</div>
    </section>
  );
}

export default function PaginaContacto() {
  return (
    <>
      <EncabezadoPagina titulo={textos.contacto.titulo} intro={textos.contacto.intro} />

      {/* Las dos formas de pedir cita, grandes y del mismo alto. */}
      <div className="bg-surface py-16 md:py-24">
        <div className="contenedor grid gap-x-[var(--gap-columns)] gap-y-14 md:grid-cols-2">
          <section aria-labelledby="whatsapp-titulo">
            <h2 id="whatsapp-titulo" className="text-[clamp(2rem,1.4rem+1.8vw,3rem)]">
              {textos.contacto.whatsapp}
            </h2>
            <BotonWhatsApp className="mt-6 w-full" />
          </section>
          <section aria-labelledby="telefono-titulo">
            <h2 id="telefono-titulo" className="text-[clamp(2rem,1.4rem+1.8vw,3rem)]">
              {textos.contacto.telefono}
            </h2>
            <BotonLlamar className="boton-grande mt-6 w-full" />
            <p className="mt-3">
              <Telefono />
            </p>
          </section>
        </div>
      </div>

      {/* Dónde y cuándo: la banda oscura (el logo no aparece aquí). */}
      <section aria-labelledby="ubicacion-titulo" className="banda-oscura py-seccion">
        <div className="contenedor grid gap-x-[var(--gap-columns)] gap-y-10 lg:grid-cols-12">
          <h2 id="ubicacion-titulo" className="text-[clamp(2.5rem,1.4rem+3.4vw,4.5rem)] leading-[1.02] lg:col-span-5">
            {textos.inicio.ubicacionTitulo}
          </h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-7">
            <Bloque titulo={textos.contacto.direccion}>
              <Direccion />
              <div className="mt-1">
                <EnlaceComoLlegar />
              </div>
            </Bloque>

            <Bloque titulo={textos.contacto.horarios}>
              <ListaHorarios />
            </Bloque>

            <Bloque titulo={textos.contacto.correo}>
              <Dato valor={clinica.correo}>
                <a href={`mailto:${clinica.correo}`} className="enlace break-all">
                  {clinica.correo}
                </a>
              </Dato>
            </Bloque>

            {clinica.redes.length > 0 && (
              <Bloque titulo={textos.contacto.redes}>
                <ul>
                  {clinica.redes.map((red) => (
                    <li key={red.url}>
                      <a href={red.url} className="enlace">
                        {red.nombre}
                      </a>
                    </li>
                  ))}
                </ul>
              </Bloque>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
