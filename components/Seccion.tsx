import type { ReactNode } from "react";

type Props = {
  id: string;
  titulo: string;
  intro?: string;
  fondo?: "normal" | "suave";
  children: ReactNode;
};

/** Bloque de página con título h2 y espaciado vertical consistente. */
export function Seccion({ id, titulo, intro, fondo = "normal", children }: Props) {
  const idTitulo = `${id}-titulo`;
  return (
    <section
      id={id}
      aria-labelledby={idTitulo}
      className={`py-seccion md:py-seccion-lg ${fondo === "suave" ? "bg-superficie-suave" : ""}`}
    >
      <div className="mx-auto max-w-contenido px-5">
        <h2 id={idTitulo} className="text-3xl font-semibold md:text-4xl">
          {titulo}
        </h2>
        {intro && <p className="mt-3 max-w-lectura text-texto-suave">{intro}</p>}
        <div className="mt-8">{children}</div>
      </div>
    </section>
  );
}
