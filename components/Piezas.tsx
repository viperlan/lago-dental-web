import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Servicio } from "@/lib/servicios";
import type { Profesional } from "@/lib/profesionales";
import { textos } from "@/lib/textos";

/** Encabezado de página con el único h1. */
export function EncabezadoPagina({ titulo, intro }: { titulo: string; intro?: string }) {
  return (
    <div className="mx-auto max-w-contenido px-5 pt-12 pb-4 md:pt-16">
      <h1 className="text-4xl font-semibold md:text-5xl">{titulo}</h1>
      {intro && <p className="mt-4 max-w-lectura text-lg text-texto-suave">{intro}</p>}
    </div>
  );
}

/** Aviso visible cuando un texto de salud aún no fue revisado por un odontólogo. */
export function AvisoBorrador() {
  return (
    <p className="rounded-control border border-aviso-texto/30 bg-aviso-fondo px-4 py-3 text-base text-aviso-texto">
      {textos.borrador}
    </p>
  );
}

/** Recuadro con la nota de que el odontólogo evalúa cada caso. */
export function NotaEvaluacion() {
  return (
    <p className="rounded-tarjeta border-l-4 border-acento bg-superficie-suave px-5 py-4">
      {textos.notaEvaluacion}
    </p>
  );
}

export function Tarjeta({ children }: { children: ReactNode }) {
  return (
    <div className="h-full rounded-tarjeta border border-borde bg-superficie p-6">{children}</div>
  );
}

/** Tarjeta de servicio; el título es el enlace a su página. */
export function TarjetaServicio({
  servicio,
  nivel = "h3",
}: {
  servicio: Servicio;
  nivel?: "h2" | "h3";
}) {
  const Titulo = nivel;
  return (
    <Tarjeta>
      <Titulo className="text-2xl font-semibold">
        <Link
          href={`/servicios/${servicio.slug}`}
          className="underline decoration-borde decoration-2 underline-offset-4 hover:decoration-texto"
        >
          {servicio.nombre}
        </Link>
      </Titulo>
      <p className="mt-3 text-texto-suave">{servicio.resumen}</p>
    </Tarjeta>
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
        className="aspect-[4/5] w-full rounded-tarjeta object-cover"
      />
    );
  }
  return (
    <div className="flex aspect-[4/5] w-full items-center justify-center rounded-tarjeta border border-dashed border-borde bg-superficie-suave p-4 text-center text-texto-suave">
      {textos.fotoPendiente}
    </div>
  );
}

/** Enlace de texto con objetivo táctil amplio. */
export function EnlaceTexto({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-12 items-center font-semibold underline underline-offset-4"
    >
      {children}
    </Link>
  );
}
