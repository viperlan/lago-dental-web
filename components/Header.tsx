import Image from "next/image";
import Link from "next/link";
import { clinica } from "@/lib/clinica";
import { BotonWhatsApp } from "@/components/BotonWhatsApp";
import { NavEnlaces } from "@/components/NavEnlaces";

/** Barra flotante: ícono y nombre en texto, navegación y botón de WhatsApp (desde 1024 px). */
export function Header() {
  return (
    <header className="pt-3 md:sticky md:top-0 md:z-30 md:pt-4">
      <div className="contenedor">
        <div className="etiqueta flex flex-wrap items-center justify-between gap-x-6 gap-y-1 px-3 py-2 md:flex-nowrap lg:pr-2">
          <Link
            href="/"
            className="inline-flex min-h-12 items-center gap-3 rounded-input pr-2 font-display text-xl font-bold tracking-tight whitespace-nowrap text-ink no-underline"
          >
            {clinica.icono && (
              <Image
                src={clinica.icono.src}
                alt=""
                width={clinica.icono.ancho}
                height={clinica.icono.alto}
                className="size-11 mix-blend-multiply"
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
  );
}
