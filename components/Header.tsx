"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { clinica } from "@/lib/clinica";
import { BotonWhatsApp } from "@/components/BotonWhatsApp";
import { NavEnlaces } from "@/components/NavEnlaces";

/**
 * Cápsula translúcida con ícono, nombre, navegación y WhatsApp (desde 1024 px).
 * Se compacta al hacer scroll: un centinela al inicio de la página marca
 * data-compacto en el encabezado cuando sale de la pantalla.
 */
export function Header() {
  const centinela = useRef<HTMLDivElement>(null);
  const cabecera = useRef<HTMLElement>(null);

  useEffect(() => {
    const marca = centinela.current;
    const header = cabecera.current;
    if (!marca || !header || !("IntersectionObserver" in window)) return;
    const observador = new IntersectionObserver(([entrada]) => {
      header.toggleAttribute("data-compacto", !entrada.isIntersecting);
    });
    observador.observe(marca);
    return () => observador.disconnect();
  }, []);

  return (
    <>
      <div ref={centinela} aria-hidden="true" className="absolute top-0 h-16 w-px" />
      <header ref={cabecera} className="pt-3 md:sticky md:top-0 md:z-30 md:pt-4">
        <div className="contenedor">
          <div className="capsula flex flex-wrap items-center justify-between gap-x-6 gap-y-1 px-3 py-2 md:flex-nowrap lg:pr-2 lg:pl-3">
            <Link
              href="/"
              className="inline-flex min-h-12 items-center gap-3 rounded-full pr-2 font-display text-xl font-bold tracking-tight whitespace-nowrap text-ink no-underline"
            >
              {clinica.icono && (
                <Image
                  src={clinica.icono.src}
                  alt=""
                  width={clinica.icono.ancho}
                  height={clinica.icono.alto}
                  className="size-10 mix-blend-multiply"
                  priority
                />
              )}
              {clinica.nombre}
            </Link>
            <div className="flex w-full items-center gap-4 md:w-auto">
              <NavEnlaces />
              {/* En móvil y tableta se usa la barra fija inferior. */}
              <div className="hidden shrink-0 lg:block">
                <BotonWhatsApp variante="compacto" />
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
