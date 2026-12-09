"use client";

import { useEffect, useRef } from "react";

/**
 * Luz de ventana decorativa detrás de la primera pantalla del inicio.
 * Sin JavaScript la luz igual se ve (y deriva); con JavaScript se pausa
 * cuando sale de la pantalla para no gastar batería.
 */
export function LuzVentana() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const observador = new IntersectionObserver(([entrada]) => {
      el.toggleAttribute("data-pausada", !entrada.isIntersecting);
    });
    observador.observe(el);
    return () => observador.disconnect();
  }, []);

  return (
    <div ref={ref} className="luz-ventana" aria-hidden="true">
      <span />
      <span />
      <span />
      <span />
    </div>
  );
}
