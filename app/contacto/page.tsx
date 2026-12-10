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

/** Un dato de contacto: título y contenido, separados por una línea fina. */
function Bloque({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <section className="border-t border-rule py-6 first:border-t-0 first:pt-0 last:pb-0">
      <h2 className="text-xl">{titulo}</h2>
      <div className="mt-2">{children}</div>
    </section>
  );
}

export default function PaginaContacto() {
  return (
    <>
      <EncabezadoPagina titulo={textos.contacto.titulo} intro={textos.contacto.intro} />
      <div className="banda-interior bg-tint">
        <div className="contenedor grid grid-cols-[minmax(0,1fr)] items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          {/* Las dos formas de pedir cita, con botones grandes. */}
          <div className="tarjeta revelar px-6 py-9 sm:px-10 sm:py-10">
            <Bloque titulo={textos.contacto.whatsapp}>
              <BotonWhatsApp className="mt-2" />
            </Bloque>
            <Bloque titulo={textos.contacto.telefono}>
              <p>
                <Telefono />
              </p>
              <BotonLlamar className="boton-grande mt-3" />
            </Bloque>
          </div>

          <div className="tarjeta revelar px-6 py-9 sm:px-10 sm:py-10">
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
      </div>
    </>
  );
}
