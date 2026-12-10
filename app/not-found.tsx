import type { Metadata } from "next";
import Link from "next/link";
import { textos } from "@/lib/textos";
import { IconoFlecha } from "@/components/Iconos";
import { Emblema } from "@/components/Emblema";

export const metadata: Metadata = {
  title: textos.noEncontrada.titulo,
  robots: { index: false, follow: false },
};

// Se exporta como out/404.html, que Cloudflare Pages sirve para rutas inexistentes.
// Fondo oscuro con el ícono (sin animación), el texto corto y el botón para volver.
export default function NoEncontrada() {
  return (
    <div data-hero-oscuro className="hero-oscuro md:-mt-[var(--header-alto)]">
      <div className="contenedor flex min-h-[70svh] flex-col items-center justify-center pt-12 pb-20 text-center md:min-h-svh md:pt-[calc(var(--header-alto)+3rem)]">
        <Emblema className="max-w-[12rem] sm:max-w-[15rem]" />
        <h1 className="mt-8 max-w-[16ch] text-[clamp(2.5rem,1.6rem+3vw,4rem)]">{textos.noEncontrada.titulo}</h1>
        <Link href="/" className="boton boton-claro boton-grande mt-10">
          {textos.noEncontrada.volver}
          <span className="boton-flecha">
            <IconoFlecha tamano={20} />
          </span>
        </Link>
      </div>
    </div>
  );
}
