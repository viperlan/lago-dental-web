import type { Metadata } from "next";
import Link from "next/link";
import { clinica } from "@/lib/clinica";
import { profesionales } from "@/lib/profesionales";
import { serviciosDestacados } from "@/lib/servicios";
import { textos } from "@/lib/textos";
import { BotonWhatsApp } from "@/components/BotonWhatsApp";
import { Seccion } from "@/components/Seccion";
import {
  BotonLlamar,
  EnlaceTexto,
  FilaServicio,
  FotoProfesional,
  LogoCompleto,
} from "@/components/Piezas";
import { Direccion, EnlaceComoLlegar, ListaHorarios } from "@/components/Ubicacion";
import { LuzVentana } from "@/components/LuzVentana";

export const metadata: Metadata = {
  title: { absolute: textos.meta.inicio },
  description: textos.meta.descripcion,
  alternates: { canonical: "/" },
};

export default function Inicio() {
  const destacados = serviciosDestacados();

  return (
    <>
      {/* Primera pantalla: el logo como h1 y el índice de servicios destacados, bajo la luz de ventana. */}
      <div className="relative isolate overflow-clip">
      <LuzVentana />
      <div className="contenedor relative z-10 grid grid-cols-[minmax(0,1fr)] items-center gap-x-[var(--gap-columns)] gap-y-10 pt-8 pb-seccion md:pt-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <div>
          {/* El PNG tiene fondo blanco: va sobre una etiqueta blanca. En móvil ocupa todo el ancho. */}
          <h1 className="etiqueta -mx-4 max-w-none rounded-none px-3 py-5 sm:mx-0 sm:max-w-[36rem] sm:rounded-card sm:px-8 sm:py-7">
            <LogoCompleto prioridad />
          </h1>
          <p className="mt-8 font-display text-2xl leading-tight font-bold tracking-tight">
            {clinica.eslogan}
          </p>
          <p className="mt-3 max-w-[44ch] text-lg text-ink-2">{clinica.descripcion}</p>
          <BotonWhatsApp className="mt-8" />
        </div>

        <div className="bandeja px-5 py-6 sm:px-8 sm:py-8">
          <p className="text-muted">{textos.inicio.serviciosIntro}</p>
          <ul className="mt-4">
            {destacados.map((servicio) => (
              <li key={servicio.slug} className="border-t border-rule first:border-t-0">
                <Link
                  href={`/servicios/${servicio.slug}`}
                  className="indice-enlace flex min-h-14 items-center py-3 font-display text-title font-bold tracking-tight no-underline"
                >
                  <span className="enlace-titulo">{servicio.nombre}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-3 border-t border-rule pt-2">
            <EnlaceTexto href="/servicios">{textos.verTodosServicios}</EnlaceTexto>
          </div>
        </div>
      </div>
      </div>

      <Seccion
        id="servicios"
        titulo={textos.inicio.serviciosTitulo}
        aparte={<EnlaceTexto href="/servicios">{textos.verTodosServicios}</EnlaceTexto>}
      >
        <ul className="border-b border-rule">
          {destacados.map((servicio) => (
            <li key={servicio.slug}>
              <FilaServicio servicio={servicio} />
            </li>
          ))}
        </ul>
      </Seccion>

      <Seccion
        id="equipo"
        titulo={textos.inicio.equipoTitulo}
        aparte={<EnlaceTexto href="/equipo">{textos.verEquipo}</EnlaceTexto>}
      >
        <ul className="grid gap-x-[var(--gap-columns)] gap-y-10 md:grid-cols-2">
          {profesionales.map((p) => (
            <li
              key={p.slug}
              className="grid grid-cols-[minmax(0,7rem)_minmax(0,1fr)] items-center gap-5 sm:grid-cols-[minmax(0,10rem)_minmax(0,1fr)] sm:gap-8"
            >
              <FotoProfesional profesional={p} />
              <div>
                <h3>{p.nombre}</h3>
                <p className="mt-2 text-lg">{p.titulo}</p>
                <p className="text-muted">{p.especialidad}</p>
              </div>
            </li>
          ))}
        </ul>
      </Seccion>

      {/* Cierre: ubicación y horarios, y agendar otra vez. */}
      <div className="contenedor grid grid-cols-[minmax(0,1fr)] gap-6 pb-seccion lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <section
          id="ubicacion"
          aria-labelledby="ubicacion-titulo"
          className="bandeja px-5 py-8 sm:px-10 sm:py-10"
        >
          <h2 id="ubicacion-titulo">{textos.inicio.ubicacionTitulo}</h2>
          <div className="mt-8 grid gap-8 sm:grid-cols-2">
            <div>
              <h3>{textos.contacto.direccion}</h3>
              <div className="mt-3">
                <Direccion />
              </div>
              <div className="mt-2">
                <EnlaceComoLlegar />
              </div>
            </div>
            <div>
              <h3>{textos.contacto.horarios}</h3>
              <div className="mt-3">
                <ListaHorarios />
              </div>
            </div>
          </div>
          <div className="mt-6">
            <EnlaceTexto href="/contacto">{textos.verContacto}</EnlaceTexto>
          </div>
        </section>

        <section
          id="agendar"
          aria-labelledby="agendar-titulo"
          className="etiqueta flex flex-col items-start px-5 py-8 sm:px-10 sm:py-10"
        >
          <h2 id="agendar-titulo">{textos.inicio.cierreTitulo}</h2>
          <p className="mt-4 max-w-[40ch] text-lg text-ink-2">{textos.inicio.cierreTexto}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <BotonWhatsApp />
            <BotonLlamar />
          </div>
        </section>
      </div>
    </>
  );
}
