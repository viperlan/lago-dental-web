import type { ReactNode } from "react";

type Props = {
  id: string;
  titulo: string;
  intro?: string;
  /** Contenido a la derecha del título en escritorio (por ejemplo, un enlace). */
  aparte?: ReactNode;
  children: ReactNode;
};

/** Bloque de página con título h2: cabecera a dos columnas y el contenido debajo. */
export function Seccion({ id, titulo, intro, aparte, children }: Props) {
  const idTitulo = `${id}-titulo`;
  return (
    <section id={id} aria-labelledby={idTitulo} className="pb-seccion">
      <div className="contenedor">
        <div className="grid items-end gap-x-[var(--gap-columns)] gap-y-4 md:grid-cols-[minmax(0,1fr)_auto]">
          <div>
            <h2 id={idTitulo}>{titulo}</h2>
            {intro && <p className="mt-4 max-w-[44ch] text-lead text-ink-2">{intro}</p>}
          </div>
          {aparte && <div>{aparte}</div>}
        </div>
        <div className="mt-10 md:mt-12">{children}</div>
      </div>
    </section>
  );
}
