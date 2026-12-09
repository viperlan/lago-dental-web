import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { clinica, enlaceTelefono } from "@/lib/clinica";
import type { Servicio } from "@/lib/servicios";
import type { Profesional } from "@/lib/profesionales";
import { textos } from "@/lib/textos";

/** Encabezado de página con el único h1. */
export function EncabezadoPagina({ titulo, intro }: { titulo: string; intro?: string }) {
  return (
    <div className="contenedor pt-14 pb-6 md:pt-20 md:pb-10">
      <h1>{titulo}</h1>
      {intro && <p className="mt-5 max-w-[44ch] text-lead text-ink-2">{intro}</p>}
    </div>
  );
}

/**
 * Logo completo del consultorio. Su PNG tiene fondo blanco opaco: quien lo use
 * debe ponerlo sobre una superficie blanca (.etiqueta o bg-surface).
 */
export function LogoCompleto({ className = "", prioridad = false }: { className?: string; prioridad?: boolean }) {
  if (!clinica.logo) return <span className={className}>{clinica.nombre}</span>;
  return (
    <Image
      src={clinica.logo.src}
      alt={clinica.nombre}
      width={clinica.logo.ancho}
      height={clinica.logo.alto}
      className={`h-auto w-full mix-blend-multiply ${className}`}
      priority={prioridad}
    />
  );
}

/** Aviso visible cuando un texto de salud aún no fue revisado por un odontólogo. */
export function AvisoBorrador() {
  return (
    <p className="rounded-card bg-cream px-5 py-4 font-medium text-accent-deep">
      {textos.borrador}
    </p>
  );
}

/** Nota de que el odontólogo evalúa cada caso. */
export function NotaEvaluacion() {
  return <p className="etiqueta px-6 py-5 text-lg text-ink-2">{textos.notaEvaluacion}</p>;
}

/** Fila de servicio: el nombre es el enlace a su página. */
export function FilaServicio({
  servicio,
  nivel = "h3",
  conEspecialidad = true,
}: {
  servicio: Servicio;
  nivel?: "h2" | "h3";
  conEspecialidad?: boolean;
}) {
  const Titulo = nivel;
  return (
    <div className="grid gap-x-[var(--gap-columns)] gap-y-2 border-t border-rule py-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] md:py-8">
      <div>
        <Titulo className="text-title">
          <Link href={`/servicios/${servicio.slug}`} className="enlace-titulo">
            {servicio.nombre}
          </Link>
        </Titulo>
        {conEspecialidad && <p className="mt-2 text-muted">{servicio.especialidad}</p>}
      </div>
      <p className="max-w-[48ch] text-ink-2 md:pt-1">{servicio.resumen}</p>
    </div>
  );
}

/** Foto del profesional o un marcador si aún no hay foto autorizada. */
export function FotoProfesional({ profesional }: { profesional: Profesional }) {
  if (profesional.foto) {
    return (
      <Image
        src={profesional.foto.src}
        alt={profesional.foto.alt}
        width={profesional.foto.ancho}
        height={profesional.foto.alto}
        className="aspect-[4/5] w-full rounded-card object-cover"
      />
    );
  }
  return (
    <div className="flex aspect-[4/5] w-full items-center justify-center rounded-card border-2 border-dashed border-rule bg-surface p-4 text-center text-muted">
      {textos.fotoPendiente}
    </div>
  );
}

/** Enlace de texto con objetivo táctil amplio. */
export function EnlaceTexto({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="enlace">
      {children}
    </Link>
  );
}

/** Enlace tel: con aspecto de botón claro; el número va en DM Mono. */
export function BotonLlamar({ className = "" }: { className?: string }) {
  return (
    <a href={enlaceTelefono()} className={`boton boton-claro px-4 sm:px-6 ${className}`}>
      {/* En pantallas angostas el número baja a 16 px para que la etiqueta no se parta. */}
      {textos.botonLlamar}:{" "}
      <span className="dato text-base font-medium max-sm:text-[length:var(--text-sm)]">
        {clinica.telefonoVisible}
      </span>
    </a>
  );
}
