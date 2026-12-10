import Image from "next/image";
import Link from "next/link";
import { clinica } from "@/lib/clinica";
import { BotonWhatsApp } from "@/components/BotonWhatsApp";
import { NavEnlaces } from "@/components/NavEnlaces";

/**
 * Barra opaca blanca: ícono y nombre, navegación y WhatsApp (desde 1024 px).
 * Fija arriba desde 768 px; en móvil se queda arriba y WhatsApp va en la barra inferior.
 */
export function Header() {
  return (
    <header className="barra-encabezado md:sticky md:top-0 md:z-30">
      <div className="contenedor flex flex-wrap items-center justify-between gap-x-8 gap-y-1 py-2 md:min-h-[var(--header-alto)] md:flex-nowrap">
        <Link
          href="/"
          className="inline-flex min-h-12 items-center gap-3 font-display text-[1.375rem] whitespace-nowrap text-ink no-underline"
        >
          {/* El ícono va sobre la barra blanca, igual que en su archivo. */}
          {clinica.icono && (
            <Image
              src={clinica.icono.src}
              alt=""
              width={clinica.icono.ancho}
              height={clinica.icono.alto}
              className="size-11"
              priority
            />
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
  );
}
