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
    <div className="mx-auto max-w-contenido px-5 py-seccion-lg">
      <h1 className="text-4xl font-semibold md:text-5xl">{textos.noEncontrada.titulo}</h1>
      <p className="mt-4 max-w-lectura text-lg">{textos.noEncontrada.texto}</p>
      <div className="mt-6">
        <EnlaceTexto href="/">{textos.noEncontrada.volver}</EnlaceTexto>
      </div>
    </div>
  );
}
