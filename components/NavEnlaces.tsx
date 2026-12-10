"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { navegacion, textos } from "@/lib/textos";

function estaActivo(ruta: string, href: string) {
  if (href === "/") return ruta === "/";
  return ruta === href || ruta.startsWith(`${href}/`);
}

/**
 * Navegación principal. Una barra bajo el enlace activo se desliza al cambiar
 * de página (solo transform). Sin JavaScript, el enlace activo se ve en negrita.
 */
export function NavEnlaces() {
  const ruta = usePathname();
  const lista = useRef<HTMLDivElement>(null);
  const indicador = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const ul = lista.current;
    const barra = indicador.current;
    if (!ul || !barra) return;

    const colocar = () => {
      const activo = ul.querySelector<HTMLElement>('[aria-current="page"] > span');
      if (!activo) {
        barra.removeAttribute("data-listo");
        return;
      }
      const base = ul.getBoundingClientRect();
      const caja = activo.getBoundingClientRect();
      barra.style.top = `${caja.bottom - base.top + 4}px`;
      barra.style.transform = `translateX(${caja.left - base.left}px) scaleX(${caja.width / 100})`;
      barra.setAttribute("data-listo", "");
    };

    colocar();
    const observador = new ResizeObserver(colocar);
    observador.observe(ul);
    return () => observador.disconnect();
  }, [ruta]);

  return (
    <nav aria-label={textos.navegacionPrincipal} className="w-full md:w-auto">
      <div ref={lista} className="nav-lista">
      <ul className="flex flex-wrap justify-between sm:justify-start sm:gap-x-1">
        {navegacion.map((item) => {
          const activo = estaActivo(ruta, item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={activo ? "page" : undefined}
                className={`inline-flex min-h-12 items-center rounded-full px-1.5 whitespace-nowrap hover:text-ink active:text-accent-deep sm:px-3 ${
                  activo ? "font-semibold text-ink" : "text-muted"
                }`}
              >
                <span>{item.etiqueta}</span>
              </Link>
            </li>
          );
        })}
      </ul>
      <span ref={indicador} aria-hidden="true" className="nav-indicador" />
      </div>
    </nav>
  );
}
