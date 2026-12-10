"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Aparición de secciones al hacer scroll (una vez por elemento).
 * El HTML llega visible: solo después de hidratar se agrega <html class="js-revelar">
 * y se ocultan los elementos .revelar que están fuera de pantalla. Si JavaScript
 * falla, o el sistema pide reducir movimiento, todo queda visible y quieto.
 */
export function Revelar() {
  const ruta = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const raiz = document.documentElement;
    const elementos = Array.from(
      document.querySelectorAll<HTMLElement>(".revelar:not([data-visible])"),
    );

    // Lo que ya está en pantalla se marca visible antes de ocultar nada (sin parpadeo).
    const alto = window.innerHeight;
    for (const el of elementos) {
      const caja = el.getBoundingClientRect();
      if (caja.top < alto && caja.bottom > 0) el.setAttribute("data-visible", "");
    }
    raiz.classList.add("js-revelar");

    const observador = new IntersectionObserver(
      (entradas) => {
        for (const entrada of entradas) {
          if (!entrada.isIntersecting) continue;
          entrada.target.setAttribute("data-visible", "");
          observador.unobserve(entrada.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    for (const el of elementos) {
      if (!el.hasAttribute("data-visible")) observador.observe(el);
    }
    return () => observador.disconnect();
  }, [ruta]);

  return null;
}
