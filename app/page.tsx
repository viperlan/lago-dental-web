import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import { clinica } from "@/lib/clinica";
import { fotosMuestra } from "@/lib/muestras";
import { profesionales } from "@/lib/profesionales";
import { serviciosDestacados, serviciosPorEspecialidad } from "@/lib/servicios";
import { textos } from "@/lib/textos";
import { BotonWhatsApp } from "@/components/BotonWhatsApp";
import { Dato, esMarcador } from "@/components/Marcador";
import { IconoFlecha } from "@/components/Iconos";
import {
  BotonLlamar,
  EnlaceTexto,
  EtiquetasProfesional,
  FilaServicio,
  LogoCompleto,
  MarcoFotoMuestra,
  MotivoDiente,
  paso,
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
      {/* 1 · Primera pantalla: titular a gran escala a la izquierda, la foto de muestra a la derecha. */}
      <div className="contenedor grid items-start gap-x-[var(--gap-columns)] gap-y-10 pt-10 pb-seccion md:pt-16 lg:grid-cols-12 lg:pt-14">
        <div className="lg:col-span-7 lg:pt-6">
          <h1 className="entrar max-w-[15ch] text-hero" style={paso(0)}>
            {clinica.titularInicio}
          </h1>
          {!esMarcador(clinica.eslogan) && (
            <p className="entrar mt-6 font-display text-2xl" style={paso(1)}>
              {clinica.eslogan}
            </p>
          )}
          <p className="entrar mt-7 max-w-[40ch] text-lead text-ink-2" style={paso(2)}>
            {textos.inicio.descripcion(especialidades)}
          </p>
          <div className="entrar mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap" style={paso(3)}>
            <BotonWhatsApp />
            <Link href="/servicios" className="boton boton-secundario boton-grande">
              {textos.botonVerServicios}
            </Link>
          </div>
        </div>

        <div className="entrar relative lg:col-span-5" style={paso(4)}>
          <MarcoFotoMuestra
            foto={fotosMuestra.lampara}
            revela
            prioridad
            className="aspect-[4/3] sm:aspect-[16/11] lg:aspect-[5/6] lg:max-h-[calc(100svh-var(--header-alto)-6rem)] lg:w-full"
          />
          {/* El logo completo va sobre blanco, en una placa sobre la esquina de la foto. */}
          <div className="absolute bottom-4 left-4 z-[2] w-[min(48%,17rem)] rounded-[var(--radius-card)] bg-surface px-3 py-2.5 sm:px-5 sm:py-4 sm:bottom-6 sm:left-6">
            <LogoCompleto />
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
