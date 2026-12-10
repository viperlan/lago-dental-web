import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import { clinica } from "@/lib/clinica";
import { profesionales } from "@/lib/profesionales";
import { serviciosDestacados, serviciosPorEspecialidad } from "@/lib/servicios";
import { textos } from "@/lib/textos";
import { BotonWhatsApp } from "@/components/BotonWhatsApp";
import { Dato, esMarcador } from "@/components/Marcador";
import { IconoFlecha } from "@/components/Iconos";
import {
  BotonLlamar,
  Emblema,
  EnlaceTexto,
  EtiquetasProfesional,
  FilaServicio,
  MotivoDiente,
  RetratoProfesional,
} from "@/components/Piezas";
import { Direccion, EnlaceComoLlegar, ListaHorarios } from "@/components/Ubicacion";

export const metadata: Metadata = {
  title: { absolute: textos.meta.inicio },
  description: textos.meta.descripcion,
  alternates: { canonical: "/" },
};

export default function Inicio() {
  const destacados = serviciosDestacados();
  const especialidades = serviciosPorEspecialidad().map((g) => g.especialidad);

  return (
    <>
      {/* 1 · Primera pantalla oscura: titular grande en crema a la izquierda; el ícono con halo y
          anillos a la derecha. Desde 768 px sube bajo el encabezado, que se ve transparente encima.
          Única animación: el ícono entra con fundido y un brillo recorre el dorado una vez. */}
      <div data-hero-oscuro className="hero-oscuro md:-mt-[var(--header-alto)]">
        <div className="contenedor grid items-center gap-x-[var(--gap-columns)] gap-y-12 pt-10 pb-20 md:pt-[calc(var(--header-alto)+4rem)] md:pb-24 lg:min-h-svh lg:grid-cols-12 lg:pt-[calc(var(--header-alto)+3rem)] lg:pb-16">
          <div className="lg:col-span-7">
            <h1 className="max-w-[15ch] text-hero">{clinica.titularInicio}</h1>
            {!esMarcador(clinica.eslogan) && (
              <p className="mt-6 font-display text-2xl text-band-ink">{clinica.eslogan}</p>
            )}
            <p className="mt-7 max-w-[40ch] text-lead">{textos.inicio.descripcion(especialidades)}</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <BotonWhatsApp tono="claro" />
              <Link href="/servicios" className="boton boton-contorno-dorado boton-grande">
                {textos.botonVerServicios}
              </Link>
            </div>
          </div>

          <div className="flex flex-col items-center lg:col-span-5">
            <Emblema entra className="max-w-[18rem] sm:max-w-[22rem] lg:max-w-[30rem]" />
            <p className="etiqueta-hero mt-6 text-center">{textos.inicio.etiquetaHero}</p>
          </div>
        </div>
      </div>

      {/* 2 · Servicios: índice editorial de los destacados, con el ícono como motivo grande. */}
      <section id="servicios" aria-labelledby="servicios-titulo" className="bg-surface py-seccion">
        <div className="contenedor grid gap-x-[var(--gap-columns)] gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="servicios-titulo">{textos.inicio.serviciosTitulo}</h2>
            <p className="mt-5 max-w-[30ch] text-lead text-ink-2">{textos.inicio.serviciosIntro}</p>
            <div className="mt-4">
              <EnlaceTexto href="/servicios">{textos.verTodosServicios}</EnlaceTexto>
            </div>
            <MotivoDiente className="mt-12 hidden w-40 lg:block" />
          </div>
          <ul className="lg:col-span-8">
            {destacados.map((servicio, i) => (
              <FilaServicio key={servicio.slug} servicio={servicio} numero={i + 1} />
            ))}
          </ul>
        </div>
      </section>

      {/* 3 · Banda oscura: cómo agendar. La línea se dibuja y los pasos suben, una vez. */}
      <section id="como-agendar" aria-labelledby="como-agendar-titulo" className="banda-oscura py-seccion">
        <div className="contenedor revelar">
          <div className="grid items-end gap-x-[var(--gap-columns)] gap-y-8 lg:grid-cols-12">
            <h2 id="como-agendar-titulo" className="text-[clamp(2.25rem,1.2rem+4vw,5rem)] leading-[1] lg:col-span-7">
              {textos.comoAgendar.titulo}
            </h2>
            <div className="lg:col-span-5 lg:justify-self-end">
              <BotonWhatsApp tono="claro" />
            </div>
          </div>

          <div className="relative mt-16 md:mt-20">
            <span
              aria-hidden="true"
              className="pasos-linea absolute top-[calc(var(--text-numero)*0.45)] right-0 left-0 hidden h-px bg-band-rule lg:block"
            />
            <ol className="relative grid gap-12 lg:grid-cols-3 lg:gap-[var(--gap-columns)]">
              {textos.comoAgendar.pasos.map((texto, i) => (
                <li key={texto} className="paso" style={{ "--i": i } as CSSProperties}>
                  <span aria-hidden="true" className="numero-banda inline-block bg-band pr-5">
                    {i + 1}
                  </span>
                  <h3 className="mt-6 text-[1.5rem] lg:text-[1.75rem]">{texto}</h3>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 4 · Equipo: retratos (o iniciales) sin cajas, cada uno enlaza a su ficha. */}
      <section id="equipo" aria-labelledby="equipo-titulo" className="py-seccion">
        <div className="contenedor">
          <div className="grid items-end gap-x-[var(--gap-columns)] gap-y-4 md:grid-cols-[minmax(0,1fr)_auto]">
            <h2 id="equipo-titulo">{textos.inicio.equipoTitulo}</h2>
            <EnlaceTexto href="/equipo">{textos.verEquipo}</EnlaceTexto>
          </div>
          <ul className="mt-12 grid grid-cols-2 gap-x-[var(--gap-columns)] gap-y-12 lg:grid-cols-4">
            {profesionales.map((p) => (
              <li key={p.slug}>
                <article className="tarjeta-enlace flex h-full flex-col">
                  <RetratoProfesional profesional={p} />
                  <h3 className="mt-5 flex items-start justify-between gap-3 text-[1.5rem] lg:text-[1.75rem]">
                    <Link href={`/equipo#${p.slug}`} className="enlace-tarjeta">
                      {p.nombre}
                    </Link>
                    <span className="flecha mt-1.5 flex-none">
                      <IconoFlecha tamano={24} />
                    </span>
                  </h3>
                  <p className="mt-1">
                    <Dato valor={p.titulo} />
                  </p>
                  <div className="mt-4">
                    <EtiquetasProfesional profesional={p} />
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5 · Cierre tipográfico sobre el tinte: la pregunta grande, el botón y dónde estamos. */}
      <section id="agendar" aria-labelledby="agendar-titulo" className="bg-tint py-seccion">
        <div className="contenedor">
          <div className="grid items-start gap-x-[var(--gap-columns)] gap-y-8 lg:grid-cols-12">
            <h2 id="agendar-titulo" className="max-w-[14ch] text-[clamp(2.25rem,1.2rem+3.6vw,4.5rem)] leading-[1] lg:col-span-8">
              {textos.inicio.cierreTitulo}
            </h2>
            <div className="lg:col-span-4">
              <p className="max-w-[34ch] text-lg text-ink-2">{textos.inicio.cierreTexto}</p>
              <div className="mt-6 grid gap-3">
                <BotonWhatsApp className="w-full" />
                <BotonLlamar className="boton-grande w-full" />
              </div>
            </div>
          </div>

          <div id="ubicacion" className="mt-16 grid gap-10 border-t border-rule-strong pt-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-x-[var(--gap-columns)]">
            <h3 className="text-[1.5rem] sm:col-span-2 lg:col-span-4 lg:text-[1.75rem]">{textos.inicio.ubicacionTitulo}</h3>
            <div className="lg:col-span-4">
              <p className="rotulo">{textos.contacto.direccion}</p>
              <div className="mt-2">
                <Direccion />
              </div>
              <div className="mt-1">
                <EnlaceComoLlegar />
              </div>
            </div>
            <div className="lg:col-span-4">
              <p className="rotulo">{textos.contacto.horarios}</p>
              <div className="mt-2">
                <ListaHorarios />
              </div>
              <div className="mt-3">
                <EnlaceTexto href="/contacto">{textos.verContacto}</EnlaceTexto>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
