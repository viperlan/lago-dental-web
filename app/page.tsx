import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { clinica } from "@/lib/clinica";
import { profesionales } from "@/lib/profesionales";
import { serviciosDestacados, serviciosPorEspecialidad } from "@/lib/servicios";
import { textos } from "@/lib/textos";
import { BotonWhatsApp } from "@/components/BotonWhatsApp";
import { Seccion } from "@/components/Seccion";
import { Dato, esMarcador } from "@/components/Marcador";
import { IconoCalendario, IconoMensaje, IconoUbicacion } from "@/components/Iconos";
import {
  BotonLlamar,
  EnlaceTexto,
  EtiquetasProfesional,
  RetratoProfesional,
  TarjetaServicio,
} from "@/components/Piezas";
import { Direccion, EnlaceComoLlegar, ListaHorarios } from "@/components/Ubicacion";

export const metadata: Metadata = {
  title: { absolute: textos.meta.inicio },
  description: textos.meta.descripcion,
  alternates: { canonical: "/" },
};

/** Retraso de la entrada escalonada (n × 70 ms; el total queda bajo 700 ms). */
const paso = (n: number) => ({ "--i": n }) as CSSProperties;

const iconosPasos = [IconoMensaje, IconoCalendario, IconoUbicacion];

export default function Inicio() {
  const destacados = serviciosDestacados();
  const especialidades = serviciosPorEspecialidad().map((g) => g.especialidad);

  return (
    <>
      {/* Primera pantalla: titular, descripción, acciones y el espacio para la foto. */}
      <div className="contenedor grid grid-cols-[minmax(0,1fr)] items-center gap-x-[var(--gap-columns)] gap-y-10 pt-10 pb-seccion md:pt-16 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-x-16">
        <div>
          <h1 className="entrar max-w-[17ch] text-hero" style={paso(0)}>
            {clinica.titularInicio}
          </h1>
          {!esMarcador(clinica.eslogan) && (
            <p className="entrar mt-5 font-display text-2xl font-semibold" style={paso(1)}>
              {clinica.eslogan}
            </p>
          )}
          <p className="entrar mt-5 max-w-[42ch] text-lead text-ink-2" style={paso(1)}>
            {textos.inicio.descripcion(especialidades)}
          </p>
          <div className="entrar mt-9 flex flex-wrap gap-3" style={paso(2)}>
            <BotonWhatsApp />
            <Link href="/servicios" className="boton boton-secundario boton-grande">
              {textos.botonVerServicios}
            </Link>
          </div>
        </div>

        {/* Espacio para la foto del consultorio: mientras no haya, una forma suave con el ícono. */}
        <div
          className="entrar marco-foto aspect-[4/3] sm:aspect-[16/11] lg:aspect-[5/6]"
          style={paso(3)}
          aria-hidden="true"
        >
          <span className="marco-foto-anillo" />
          <span className="marco-foto-forma" />
          {clinica.icono && (
            <Image
              src={clinica.icono.src}
              alt=""
              width={clinica.icono.ancho}
              height={clinica.icono.alto}
              className="relative w-[34%] mix-blend-multiply"
              priority
            />
          )}
        </div>
      </div>

      <Seccion
        id="servicios"
        titulo={textos.inicio.serviciosTitulo}
        intro={textos.inicio.serviciosIntro}
        fondo="tinte"
        aparte={<EnlaceTexto href="/servicios">{textos.verTodosServicios}</EnlaceTexto>}
      >
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {destacados.map((servicio) => (
            <li key={servicio.slug}>
              <TarjetaServicio servicio={servicio} />
            </li>
          ))}
        </ul>
      </Seccion>

      <Seccion id="como-agendar" titulo={textos.comoAgendar.titulo}>
        <ol className="grid gap-5 lg:grid-cols-3">
          {textos.comoAgendar.pasos.map((texto, i) => {
            const Icono = iconosPasos[i];
            return (
              <li key={texto} className="tarjeta p-6 sm:p-7">
                <span className="font-display text-3xl leading-none font-semibold text-accent">{i + 1}</span>
                <div className="mt-4 flex items-center gap-4">
                  <span className="chip-icono shrink-0">
                    <Icono />
                  </span>
                  <h3>{texto}</h3>
                </div>
              </li>
            );
          })}
        </ol>
        <BotonWhatsApp className="mt-10" />
      </Seccion>

      <Seccion
        id="equipo"
        titulo={textos.inicio.equipoTitulo}
        fondo="tinte"
        aparte={<EnlaceTexto href="/equipo">{textos.verEquipo}</EnlaceTexto>}
      >
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {profesionales.map((p) => (
            <li key={p.slug}>
              <article className="tarjeta tarjeta-enlace flex h-full flex-col p-4">
                <RetratoProfesional profesional={p} />
                <div className="flex flex-1 flex-col px-2 pt-5 pb-2">
                  <h3>
                    <Link href={`/equipo#${p.slug}`} className="enlace-tarjeta">
                      {p.nombre}
                    </Link>
                  </h3>
                  <p className="mt-1">
                    <Dato valor={p.titulo} />
                  </p>
                  <div className="mt-4">
                    <EtiquetasProfesional profesional={p} />
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </Seccion>

      {/* Cierre: ubicación y horarios, y agendar otra vez. */}
      <div className="bg-surface py-seccion">
        <div className="contenedor revelar grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <section id="ubicacion" aria-labelledby="ubicacion-titulo" className="tarjeta tarjeta-cierre">
            <h2 id="ubicacion-titulo" className="titulo-tarjeta">
              {textos.inicio.ubicacionTitulo}
            </h2>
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
            <div className="acciones-tarjeta">
              <EnlaceTexto href="/contacto">{textos.verContacto}</EnlaceTexto>
            </div>
          </section>

          <section id="agendar" aria-labelledby="agendar-titulo" className="tarjeta tarjeta-cierre">
            <h2 id="agendar-titulo" className="titulo-tarjeta">
              {textos.inicio.cierreTitulo}
            </h2>
            <p className="mt-4 max-w-[40ch] text-lg text-ink-2">{textos.inicio.cierreTexto}</p>
            {/* Los dos botones con el mismo ancho y alto, apilados a todo el ancho. */}
            <div className="acciones-tarjeta grid gap-3">
              <BotonWhatsApp className="w-full" />
              <BotonLlamar className="boton-grande w-full" />
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
