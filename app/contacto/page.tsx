import type { Metadata } from "next";
import type { ReactNode } from "react";
import { clinica, enlaceTelefono } from "@/lib/clinica";
import { textos } from "@/lib/textos";
import { BotonWhatsApp } from "@/components/BotonWhatsApp";
import { EncabezadoPagina } from "@/components/Piezas";
import { Direccion, EnlaceComoLlegar, ListaHorarios } from "@/components/Ubicacion";

export const metadata: Metadata = {
  title: textos.contacto.titulo,
  description: textos.meta.contacto,
  alternates: { canonical: "/contacto" },
};

function Bloque({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <section className="rounded-tarjeta border border-borde bg-superficie p-6">
      <h2 className="text-2xl font-semibold">{titulo}</h2>
      <div className="mt-3">{children}</div>
    </section>
  );
}

export default function PaginaContacto() {
  return (
    <>
      <EncabezadoPagina titulo={textos.contacto.titulo} intro={textos.contacto.intro} />
      <div className="mx-auto grid max-w-contenido gap-5 px-5 pt-8 pb-seccion md:grid-cols-2">
        <Bloque titulo={textos.contacto.whatsapp}>
          <BotonWhatsApp />
        </Bloque>

        <Bloque titulo={textos.contacto.telefono}>
          <a
            href={enlaceTelefono()}
            className="inline-flex min-h-12 items-center text-lg font-semibold underline underline-offset-4"
          >
            {textos.botonLlamar}: {clinica.telefonoVisible}
          </a>
        </Bloque>

        <Bloque titulo={textos.contacto.direccion}>
          <Direccion />
          <div className="mt-2">
            <EnlaceComoLlegar />
          </div>
        </Bloque>

        <Bloque titulo={textos.contacto.horarios}>
          <ListaHorarios />
        </Bloque>

        <Bloque titulo={textos.contacto.correo}>
          <a
            href={`mailto:${clinica.correo}`}
            className="inline-flex min-h-12 items-center break-all underline underline-offset-4"
          >
            {clinica.correo}
          </a>
        </Bloque>

        {clinica.redes.length > 0 && (
          <Bloque titulo={textos.contacto.redes}>
            <ul>
              {clinica.redes.map((red) => (
                <li key={red.url}>
                  <a
                    href={red.url}
                    className="inline-flex min-h-12 items-center underline underline-offset-4"
                  >
                    {red.nombre}
                  </a>
                </li>
              ))}
            </ul>
          </Bloque>
        )}
      </div>
    </>
  );
}
