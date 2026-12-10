import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { clinica, enlaceTelefono } from "@/lib/clinica";
import type { FotoMuestra } from "@/lib/muestras";
import type { Servicio } from "@/lib/servicios";
import { profesionalesDeServicio, type Profesional } from "@/lib/profesionales";
import { textos } from "@/lib/textos";
import { BotonWhatsApp } from "@/components/BotonWhatsApp";
import { IconoFlecha } from "@/components/Iconos";
import { Dato, esMarcador } from "@/components/Marcador";

/** Retraso de la entrada escalonada (n × 50 ms; el total queda bajo 700 ms). */
export const paso = (n: number) => ({ "--i": n }) as CSSProperties;

/**
 * Encabezado de página con el único h1, a gran escala. A la derecha, desde 1024 px,
 * el ícono del diente como motivo grande (multiply sobre el papel, sin deformarlo).
 */
export function EncabezadoPagina({
  titulo,
  intro,
  rotulo,
  children,
}: {
  titulo: string;
  intro?: string;
  rotulo?: string;
  children?: ReactNode;
}) {
  return (
    <div className="contenedor relative grid items-end gap-x-[var(--gap-columns)] pt-16 pb-14 md:pt-24 md:pb-20 lg:grid-cols-12">
      <div className="lg:col-span-9">
        {rotulo && (
          <span className="rotulo entrar" style={paso(0)}>
            {rotulo}
          </span>
        )}
        <h1 className={`entrar ${rotulo ? "mt-4" : ""}`} style={paso(1)}>
          {titulo}
        </h1>
        {intro && (
          <p className="entrar mt-6 max-w-[44ch] text-lead text-ink-2" style={paso(2)}>
            {intro}
          </p>
        )}
        {children && (
          <div className="entrar mt-6" style={paso(3)}>
            {children}
          </div>
        )}
      </div>
      <MotivoDiente className="hidden w-full max-w-[13rem] justify-self-end lg:col-span-3 lg:block" />
    </div>
  );
}

/** El ícono del diente como motivo decorativo grande. Solo sobre fondos claros. */
export function MotivoDiente({ className = "" }: { className?: string }) {
  if (!clinica.icono) return null;
  return (
    <Image
      src={clinica.icono.src}
      alt=""
      aria-hidden="true"
      width={clinica.icono.ancho}
      height={clinica.icono.alto}
      className={`motivo-diente h-auto ${className}`}
    />
  );
}

/**
 * Logo completo. Su PNG tiene fondo blanco: sobre blanco se usa tal cual y
 * sobre superficies crema con `sobreCrema` (mix-blend-mode: multiply).
 * Nunca sobre la banda oscura.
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

/** Nota de que el odontólogo evalúa cada caso: filete bronce a la izquierda. */
export function NotaEvaluacion() {
  return (
    <p className="border-l-[3px] border-accent py-1 pl-6 font-display text-[1.375rem] leading-snug text-ink">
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

/**
 * Fila de servicio tipo índice: número, nombre grande, resumen y profesionales.
 * Toda la fila es el enlace a su página; al pasar el mouse se aclara y la flecha avanza.
 */
export function FilaServicio({
  servicio,
  numero,
  nivel = "h3",
}: {
  servicio: Servicio;
  numero?: number;
  nivel?: "h2" | "h3";
}) {
  const Titulo = nivel;
  const quienes = nombresDeProfesionales(servicio.slug);
  return (
    <li className="fila">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-6 gap-y-2 py-7 sm:grid-cols-[3rem_minmax(0,1fr)_minmax(0,1fr)_auto] sm:px-2 md:py-8">
        {numero !== undefined && (
          <span aria-hidden="true" className="hidden pt-1 font-display text-xl text-accent sm:block">
            {String(numero).padStart(2, "0")}
          </span>
        )}
        <Titulo className={`fila-titulo ${numero === undefined ? "sm:col-span-2" : ""}`}>
          <Link href={`/servicios/${servicio.slug}`} className="enlace-tarjeta">
            {servicio.nombre}
          </Link>
        </Titulo>
        <div className="col-span-2 row-start-2 sm:col-span-1 sm:col-start-3 sm:row-start-1">
          <p className="text-ink-2">{servicio.resumen}</p>
          <p className="mt-2 text-sm text-muted">
            <span className="sr-only">{textos.servicio.profesionales}: </span>
            {quienes || <Dato valor={textos.servicio.sinProfesionales} />}
          </p>
        </div>
        <span className="flecha col-start-2 row-start-1 pt-1 sm:col-start-4">
          <IconoFlecha tamano={28} />
        </span>
      </div>
    </li>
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
        className={`aspect-[4/5] w-full rounded-[var(--radius-slot)] object-cover ${className}`}
      />
    );
  }
  return (
    <div className={`retrato text-[clamp(3rem,6vw,5rem)] ${className}`} aria-hidden="true">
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

/** Enlace tel: con aspecto de botón secundario ("claro" para la banda oscura). */
export function BotonLlamar({ className = "", tono = "bronce" }: { className?: string; tono?: "bronce" | "claro" }) {
  return (
    <a
      href={enlaceTelefono()}
      className={`boton ${tono === "claro" ? "boton-contorno-claro" : "boton-secundario"} ${className}`}
    >
      {textos.botonLlamar}
      {!esMarcador(clinica.telefonoVisible) && (
        <span className="dato">{clinica.telefonoVisible}</span>
      )}
    </a>
  );
}

/**
 * Foto de muestra (relleno temporal de public/muestra/) con su etiqueta visible.
 * `revela`: momento de la primera pantalla (de gris a color, una vez, solo opacity y transform).
 */
export function MarcoFotoMuestra({
  foto,
  className = "",
  sizes = "(max-width: 1023px) 100vw, 50vw",
  revela = false,
  prioridad = false,
}: {
  foto: FotoMuestra;
  className?: string;
  sizes?: string;
  revela?: boolean;
  prioridad?: boolean;
}) {
  return (
    <figure className={`foto-muestra ${revela ? "foto-revela" : ""} ${className}`}>
      <Image
        src={foto.src}
        alt={foto.alt}
        width={foto.ancho}
        height={foto.alto}
        sizes={sizes}
        priority={prioridad}
        data-source="library-057"
        data-subject="detail"
      />
      {revela && (
        <Image
          src={foto.src}
          alt=""
          aria-hidden="true"
          width={foto.ancho}
          height={foto.alto}
          sizes={sizes}
          className="foto-gris"
          priority={prioridad}
        />
      )}
      <span className="foto-muestra-etiqueta">{textos.fotoMuestra}</span>
    </figure>
  );
}

/** Cierre de las páginas interiores: la banda oscura con las dos formas de pedir cita. */
export function CierreAgendar() {
  return (
    <section aria-labelledby="cierre-titulo" className="banda-oscura py-seccion">
      <div className="contenedor grid items-end gap-x-[var(--gap-columns)] gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 id="cierre-titulo" className="text-[clamp(2.5rem,1.4rem+3.4vw,4.5rem)] leading-[1.02]">
            {textos.inicio.cierreTitulo}
          </h2>
          <p className="mt-6 max-w-[40ch] text-lead">{textos.inicio.cierreTexto}</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
          <BotonWhatsApp tono="claro" className="w-full" />
          <BotonLlamar tono="claro" className="boton-grande w-full" />
        </div>
      </div>
    </section>
  );
}
