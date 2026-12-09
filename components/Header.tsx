import Image from "next/image";
import Link from "next/link";
import { clinica } from "@/lib/clinica";
import { BotonWhatsApp } from "@/components/BotonWhatsApp";
import { NavEnlaces } from "@/components/NavEnlaces";

export function Header() {
  return (
    <header className="border-b border-borde bg-fondo md:sticky md:top-0 md:z-30">
      <div className="mx-auto flex max-w-contenido flex-wrap items-center justify-between gap-x-8 gap-y-1 px-5 py-3 md:flex-nowrap">
        <Link
          href="/"
          className="inline-flex min-h-12 items-center font-titulos text-2xl font-semibold text-texto no-underline"
        >
          {clinica.logo ? (
            <Image
              src={clinica.logo.src}
              alt={clinica.nombre}
              width={clinica.logo.ancho}
              height={clinica.logo.alto}
              className="h-10 w-auto"
              priority
            />
          ) : (
            clinica.nombre
          )}
        </Link>
        <div className="flex w-full items-center gap-6 md:w-auto">
          <NavEnlaces />
          {/* En móvil se usa la barra fija inferior. */}
          <div className="hidden shrink-0 md:block">
            <BotonWhatsApp variante="compacto" />
          </div>
        </div>
      </div>
    </header>
  );
}
