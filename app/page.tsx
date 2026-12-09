import type { Metadata } from "next";
import { clinica } from "@/lib/clinica";
import { profesionales } from "@/lib/profesionales";
import { serviciosDestacados } from "@/lib/servicios";
import { textos } from "@/lib/textos";
import { BotonWhatsApp } from "@/components/BotonWhatsApp";
import { Seccion } from "@/components/Seccion";
import { EnlaceTexto, Tarjeta, TarjetaServicio } from "@/components/Piezas";
import { Direccion, EnlaceComoLlegar, ListaHorarios } from "@/components/Ubicacion";

export const metadata: Metadata = {
  title: { absolute: textos.meta.inicio },
  description: textos.meta.descripcion,
  alternates: { canonical: "/" },
};

export default function Inicio() {
  return (
    <>
      <div className="mx-auto max-w-contenido px-5 py-14 md:py-24">
        <h1 className="text-5xl font-semibold md:text-6xl">{clinica.nombre}</h1>
        <p className="mt-4 font-titulos text-2xl md:text-3xl">{clinica.eslogan}</p>
        <p className="mt-6 max-w-lectura text-lg text-texto-suave">{clinica.descripcion}</p>
        <BotonWhatsApp className="mt-8" />
      </div>

      <Seccion
        id="servicios"
        titulo={textos.inicio.serviciosTitulo}
        intro={textos.inicio.serviciosIntro}
        fondo="suave"
      >
        <ul className="grid gap-5 md:grid-cols-3">
          {serviciosDestacados().map((servicio) => (
            <li key={servicio.slug}>
              <TarjetaServicio servicio={servicio} />
            </li>
          ))}
        </ul>
        <div className="mt-6">
          <EnlaceTexto href="/servicios">{textos.verTodosServicios}</EnlaceTexto>
        </div>
      </Seccion>

      <Seccion id="equipo" titulo={textos.inicio.equipoTitulo}>
        <ul className="grid gap-5 md:grid-cols-2">
          {profesionales.map((p) => (
            <li key={p.slug}>
              <Tarjeta>
                <h3 className="text-2xl font-semibold">{p.nombre}</h3>
                <p className="mt-2">{p.titulo}</p>
                <p className="text-texto-suave">{p.especialidad}</p>
              </Tarjeta>
            </li>
          ))}
        </ul>
        <div className="mt-6">
          <EnlaceTexto href="/equipo">{textos.verEquipo}</EnlaceTexto>
        </div>
      </Seccion>

      <Seccion id="ubicacion" titulo={textos.inicio.ubicacionTitulo} fondo="suave">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <h3 className="text-xl font-semibold">{textos.contacto.direccion}</h3>
            <div className="mt-2">
              <Direccion />
            </div>
            <div className="mt-2">
              <EnlaceComoLlegar />
            </div>
          </div>
          <div>
            <h3 className="text-xl font-semibold">{textos.contacto.horarios}</h3>
            <div className="mt-2">
              <ListaHorarios />
            </div>
          </div>
        </div>
        <div className="mt-6">
          <EnlaceTexto href="/contacto">{textos.verContacto}</EnlaceTexto>
        </div>
      </Seccion>

      <Seccion id="agendar" titulo={textos.inicio.cierreTitulo}>
        <p className="max-w-lectura">{textos.inicio.cierreTexto}</p>
        <BotonWhatsApp className="mt-6" />
      </Seccion>
    </>
  );
}
