"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { textos } from "@/lib/textos";
import { Emblema } from "@/components/Emblema";

const CLAVE = "lago-dental:animacion-pausada";
const EVENTO = "lago-dental:pausa";

/** La elección de pausa vive en sessionStorage (dura la sesión) y avisa con un evento. */
function suscribirPausa(aviso: () => void) {
  window.addEventListener(EVENTO, aviso);
  window.addEventListener("storage", aviso);
  return () => {
    window.removeEventListener(EVENTO, aviso);
    window.removeEventListener("storage", aviso);
  };
}
function leerPausa(): boolean {
  try {
    return sessionStorage.getItem(CLAVE) === "1";
  } catch {
    return false;
  }
}
function guardarPausa(valor: boolean) {
  try {
    sessionStorage.setItem(CLAVE, valor ? "1" : "0");
  } catch {
    // Sin almacenamiento: la elección vale solo mientras la página esté abierta.
  }
  window.dispatchEvent(new Event(EVENTO));
}
const sinSuscripcion = () => () => {};

/**
 * Emblema de la primera pantalla con movimiento ambiental (globals.css):
 * el ícono flota y, en un mismo ciclo de 7 s, primero lo recorre un brillo y luego
 * pulsan los anillos, para que nunca haya más de 2 animaciones a la vez (CLAUDE.md).
 *
 * - Solo se anima después de hidratar (data-animar): sin JavaScript queda quieto y completo.
 * - "Pausar animación" congela todo y se recuerda durante la sesión (sessionStorage).
 * - Se pausa sola cuando el emblema sale de pantalla o la pestaña no está visible.
 * - Con prefers-reduced-motion no se anima nada y el botón no se muestra (CSS).
 */
export function EmblemaHero({ etiqueta }: { etiqueta: string }) {
  const contenedor = useRef<HTMLDivElement>(null);
  // false en el servidor y en la hidratación; true ya en el navegador.
  const hidratado = useSyncExternalStore(sinSuscripcion, () => true, () => false);
  const pausado = useSyncExternalStore(suscribirPausa, leerPausa, () => false);

  useEffect(() => {
    const el = contenedor.current;
    if (!el) return;
    const observador =
      "IntersectionObserver" in window
        ? new IntersectionObserver(([entrada]) => el.toggleAttribute("data-fuera", !entrada.isIntersecting))
        : null;
    observador?.observe(el);

    const alCambiarVisibilidad = () => el.toggleAttribute("data-oculta", document.hidden);
    alCambiarVisibilidad();
    document.addEventListener("visibilitychange", alCambiarVisibilidad);

    return () => {
      observador?.disconnect();
      document.removeEventListener("visibilitychange", alCambiarVisibilidad);
    };
  }, []);

  return (
    <div
      ref={contenedor}
      className="emblema-control flex w-full flex-col items-center"
      data-animar={hidratado ? "" : undefined}
      data-pausado={pausado ? "" : undefined}
    >
      <Emblema className="max-w-[18rem] sm:max-w-[22rem] lg:max-w-[30rem]" />
      <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
        <p className="etiqueta-hero text-center">{etiqueta}</p>
        {/* Sin JavaScript no hay animación, así que el botón tampoco se muestra. */}
        <button type="button" className="boton-pausa" onClick={() => guardarPausa(!pausado)} hidden={!hidratado}>
          <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false" fill="currentColor">
            {pausado ? <path d="M4 2.5v11l9-5.5z" /> : <path d="M3.5 2.5h3v11h-3zM9.5 2.5h3v11h-3z" />}
          </svg>
          {pausado ? textos.inicio.reanudarAnimacion : textos.inicio.pausarAnimacion}
        </button>
      </div>
    </div>
  );
}
