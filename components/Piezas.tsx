import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { clinica, enlaceTelefono } from "@/lib/clinica";
import type { Servicio } from "@/lib/servicios";
import { profesionalesDeServicio, type Profesional } from "@/lib/profesionales";
import { textos } from "@/lib/textos";
import { IconoFlecha, IconoPersona, IconoServicio } from "@/components/Iconos";
import { Dato, esMarcador } from "@/components/Marcador";

/** Encabezado de página con el único h1. */
export function EncabezadoPagina({ titulo, intro }: { titulo: string; intro?: string }) {
  return (
    <div className="contenedor pt-14 pb-10 md:pt-20 md:pb-14">
      <h1 className="entrar">{titulo}</h1>
      {intro && (
        <p className="entrar mt-5 max-w-[46ch] text-lead text-ink-2" style={{ "--i": 1 } as CSSProperties}>
          {intro}
        </p>
      )}
    </div>
  );
}

/**
 * Logo completo. Su PNG tiene fondo blanco: sobre blanco se usa tal cual y
 * sobre superficies crema con `sobreCrema` (mix-blend-mode: multiply).
 */
export function LogoCompleto({ className = "", sobreCrema = false }: { className?: string; sobreCrema?: boolean }) {
  if (!clinica.logo) return <span className={className}>{clinica.nombre}</span>;
  return (
    <Image
      src={clinica.logo.src}
      alt={clinica.nombre}
      width={clinica.logo.ancho}
      height={clinica.logo.alto}
      className={`h-auto w-full ${sobreCrema ? "mix-blend-multiply" : ""} ${className}`}
    />
  );
}

/** Nota de que el odontólogo evalúa cada caso. */
export function NotaEvaluacion() {
  return (
    <p className="rounded-[var(--radius-card)] bg-tint px-6 py-5 text-lg text-ink-2">
      {textos.notaEvaluacion}
    </p>
  );
}

/** Nombres de quienes ofrecen un servicio, separados por coma. */
export function nombresDeProfesionales(slug: string): string {
  return profesionalesDeServicio(slug)
    .map((p) => p.nombre)
    .join(", ");
}

/** Tarjeta de servicio: toda la tarjeta es el enlace a su página. */
export function TarjetaServicio({
  servicio,
  nivel = "h3",
}: {
  servicio: Servicio;
  nivel?: "h2" | "h3";
}) {
  const Titulo = nivel;
  const quienes = nombresDeProfesionales(servicio.slug);
  return (
    <article className="tarjeta tarjeta-enlace flex h-full flex-col p-6 sm:p-7">
      <div className="flex items-center gap-4">
        <span className="chip-icono">
          <IconoServicio slug={servicio.slug} />
        </span>
        <Titulo className="text-title">
          <Link href={`/servicios/${servicio.slug}`} className="enlace-tarjeta">
            {servicio.nombre}
          </Link>
        </Titulo>
      </div>
      <p className="mt-4 text-ink-2">{servicio.resumen}</p>
      <div className="mt-auto flex items-end justify-between gap-4 pt-5">
        <p className="flex items-start gap-2 text-muted">
          <span className="mt-0.5 flex-none">
            <IconoPersona />
          </span>
          <span>
            <span className="sr-only">{textos.servicio.profesionales}: </span>
            {quienes || <Dato valor={textos.servicio.sinProfesionales} />}
          </span>
        </p>
        <span className="flecha flex-none">
          <IconoFlecha />
        </span>
      </div>
    </article>
  );
}

/** Iniciales de un nombre ("Arturo Valverde" → "AV"). */
export function iniciales(nombre: string): string {
  return nombre
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((parte) => parte.charAt(0).toUpperCase())
    .join("");
}

/** Retrato 4:5 del profesional, o sus iniciales sobre un tinte suave si aún no hay foto autorizada. */
export function RetratoProfesional({
  profesional,
  className = "",
}: {
  profesional: Profesional;
  className?: string;
}) {
  if (profesional.foto) {
    return (
      <Image
        src={profesional.foto.src}
        alt={profesional.foto.alt}
        width={profesional.foto.ancho}
        height={profesional.foto.alto}
        className={`aspect-[4/5] w-full rounded-[20px] object-cover ${className}`}
      />
    );
  }
  return (
    <div className={`retrato text-[clamp(2.5rem,5vw,3.5rem)] ${className}`} aria-hidden="true">
      {iniciales(profesional.nombre)}
    </div>
  );
}

/**
 * Etiquetas del profesional: su especialidad separada en partes
 * ("Odontología general, ortodoncia e implantología" → tres etiquetas)
 * y "Con cita previa" para quienes atienden solo con cita.
 */
export function EtiquetasProfesional({ profesional }: { profesional: Profesional }) {
  const partes = esMarcador(profesional.especialidad)
    ? []
    : profesional.especialidad
        .split(/,\s*|\s+e\s+|\s+y\s+/)
        .filter(Boolean)
        .map((t) => t.charAt(0).toUpperCase() + t.slice(1));
  return (
    <ul className="flex flex-wrap gap-2">
      {esMarcador(profesional.especialidad) && (
        <li>
          <Dato valor={profesional.especialidad} />
        </li>
      )}
      {partes.map((parte) => (
        <li key={parte} className="etiqueta-tag">
          {parte}
        </li>
      ))}
      {profesional.soloConCitaPrevia && (
        <li className="etiqueta-tag etiqueta-tag-borde">{textos.equipo.conCitaPrevia}</li>
      )}
    </ul>
  );
}

/** Título del profesional: discreto mientras sea marcador. */
export function TituloProfesional({ profesional }: { profesional: Profesional }) {
  return <Dato valor={profesional.titulo} className={esMarcador(profesional.titulo) ? "" : "text-lg"} />;
}

/** Enlace de texto con objetivo táctil amplio. */
export function EnlaceTexto({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="enlace">
      {children}
    </Link>
  );
}

/** Enlace tel: con aspecto de botón secundario; el número real va en DM Mono. */
export function BotonLlamar({ className = "" }: { className?: string }) {
  return (
    <a href={enlaceTelefono()} className={`boton boton-secundario ${className}`}>
      {textos.botonLlamar}
      {!esMarcador(clinica.telefonoVisible) && (
        <span className="dato font-medium">{clinica.telefonoVisible}</span>
      )}
    </a>
  );
}
