import type { ReactNode } from "react";

/** true si el texto es un marcador de relleno ("por definir", "por confirmar"). */
export function esMarcador(texto: string): boolean {
  return /por[ -](definir|confirmar)/i.test(texto);
}

/**
 * Único componente para los datos de relleno: si el valor es un marcador se
 * muestra pequeño y atenuado; si es real se muestra normal (o en DM Mono con
 * `mono`, para horarios y teléfonos).
 */
export function Dato({
  valor,
  mono = false,
  className = "",
  children,
}: {
  valor: string;
  mono?: boolean;
  className?: string;
  /** Contenido a mostrar cuando el dato es real (por defecto, el valor). */
  children?: ReactNode;
}) {
  if (esMarcador(valor)) {
    return <span className={`por-definir ${className}`}>{valor}</span>;
  }
  return <span className={`${mono ? "dato" : ""} ${className}`}>{children ?? valor}</span>;
}
