import type { Metadata } from "next";
import { textos } from "@/lib/textos";
import { EnlaceTexto } from "@/components/Piezas";

export const metadata: Metadata = {
  title: textos.noEncontrada.titulo,
  robots: { index: false, follow: false },
};

// Se exporta como out/404.html, que Cloudflare Pages sirve para rutas inexistentes.
export default function NoEncontrada() {
  return (
    <div className="contenedor pt-20 pb-seccion md:pt-28">
      <h1 className="entrar">{textos.noEncontrada.titulo}</h1>
      <p className="mt-5 max-w-[44ch] text-lead text-ink-2">{textos.noEncontrada.texto}</p>
      <div className="mt-6">
        <EnlaceTexto href="/">{textos.noEncontrada.volver}</EnlaceTexto>
      </div>
    </div>
  );
}
