"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { clinica } from "@/lib/clinica";
import { rutaPublica } from "@/lib/rutas";
import { BotonWhatsApp } from "@/components/BotonWhatsApp";
import { NavEnlaces } from "@/components/NavEnlaces";

/**
 * Barra opaca blanca: ícono y nombre, navegación y WhatsApp (desde 1024 px).
 * Fija arriba desde 768 px; en móvil se queda arriba y WhatsApp va en la barra inferior.
 * Sobre una primera pantalla oscura ([data-hero-oscuro]) se ve transparente y en crema
 * (globals.css); un centinela al inicio marca data-desplazado al hacer scroll y la
 * barra vuelve a ser clara.
 */
export function Header() {
  const centinela = useRef<HTMLDivElement>(null);
  const cabecera = useRef<HTMLElement>(null);

  useEffect(() => {
    const marca = centinela.current;
    const header = cabecera.current;
    if (!marca || !header || !("IntersectionObserver" in window)) return;
    const observador = new IntersectionObserver(([entrada]) => {
      header.toggleAttribute("data-desplazado", !entrada.isIntersecting);
    });
    observador.observe(marca);
    return () => observador.disconnect();
  }, []);

  // Ícono transparente: se ve igual sobre la barra blanca y sobre el fondo oscuro.
  const icono = clinica.iconoTransparente ?? clinica.icono;

  return (
    <>
      <div ref={centinela} aria-hidden="true" className="pointer-events-none absolute top-0 h-16 w-px" />
      <header ref={cabecera} className="barra-encabezado relative z-30 md:sticky md:top-0">
        <div className="contenedor flex flex-wrap items-center justify-between gap-x-8 gap-y-1 py-2 md:min-h-[var(--header-alto)] md:flex-nowrap">
          <Link
            href="/"
            className="marca-nombre inline-flex min-h-12 items-center gap-3 font-display text-[1.375rem] whitespace-nowrap text-ink no-underline"
          >
            {icono && (
              <Image src={rutaPublica(icono.src)} alt="" width={icono.ancho} height={icono.alto} className="size-11" priority />
            )}
            {clinica.nombre}
          </Link>
          <div className="flex w-full items-center gap-6 md:w-auto">
            <NavEnlaces />
            {/* En móvil y tableta se usa la barra fija inferior. */}
            <div className="hidden shrink-0 lg:block">
              <BotonWhatsApp variante="compacto" />
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
