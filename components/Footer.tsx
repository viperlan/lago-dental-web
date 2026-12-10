import Link from "next/link";
import { clinica } from "@/lib/clinica";
import { fotosMuestra } from "@/lib/muestras";
import { navegacion, textos } from "@/lib/textos";
import { LogoCompleto } from "@/components/Piezas";
import { Direccion, EnlaceComoLlegar, ListaHorarios, Telefono } from "@/components/Ubicacion";

/** Pie de página sobre blanco: el logo completo tal cual, los datos en columnas y los créditos. */
export function Footer() {
  return (
    <footer className="bg-surface">
      <div className="contenedor pt-16 pb-10 md:pt-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-x-[var(--gap-columns)]">
          <h2 className="max-w-[24rem] lg:col-span-4">
            <LogoCompleto />
          </h2>

          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,0.7fr)]">
            <div>
              <h3 className="text-xl">{textos.contacto.direccion}</h3>
              <div className="mt-3">
                <Direccion />
              </div>
              <div className="mt-1">
                <EnlaceComoLlegar />
              </div>
            </div>

            <div>
              <h3 className="text-xl">{textos.contacto.horarios}</h3>
              <div className="mt-3">
                <ListaHorarios />
              </div>
              <p className="mt-3">
                {textos.contacto.telefono}: <Telefono />
              </p>
            </div>

            <div>
              <h3 className="text-xl">{textos.pie.enlaces}</h3>
              <ul className="mt-2">
                {navegacion.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="enlace">
                      {item.etiqueta}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 space-y-2 border-t border-rule pt-6 text-sm text-muted">
          <p>{textos.avisoInformativo}</p>
          {!clinica.datosConfirmados && <p>{textos.datosProvisionales}</p>}
          {Object.values(fotosMuestra).map(({ credito }) => (
            <p key={credito.url}>
              {textos.creditoMuestra(credito.titulo, credito.autor, credito.licencia)}{" "}
              <a href={credito.url} className="underline underline-offset-[0.2em] hover:text-ink">
                {textos.creditoMuestraFuente}
              </a>
              .
            </p>
          ))}
        </div>
      </div>
    </footer>
  );
}
