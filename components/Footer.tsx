import Link from "next/link";
import { clinica, enlaceTelefono } from "@/lib/clinica";
import { navegacion, textos } from "@/lib/textos";
import { LogoCompleto } from "@/components/Piezas";
import { Direccion, EnlaceComoLlegar, ListaHorarios } from "@/components/Ubicacion";

/** Pie de página sobre blanco (el logo tiene fondo blanco opaco): el logo grande encima y los datos debajo. */
export function Footer() {
  return (
    <footer className="border-t-2 border-gold bg-surface">
      <div className="contenedor pt-12 pb-10 md:pt-16">
        <h2 className="max-w-[28rem]">
          <LogoCompleto />
        </h2>

        <div className="mt-12 grid gap-10 border-t border-rule pt-10 sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,0.8fr)]">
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
              {textos.contacto.telefono}:{" "}
              <a
                href={enlaceTelefono()}
                className="dato inline-flex min-h-12 items-center text-accent underline underline-offset-4 hover:text-accent-deep active:text-ink"
              >
                {clinica.telefonoVisible}
              </a>
            </p>
          </div>

          <div>
            <h3 className="text-xl">{textos.pie.enlaces}</h3>
            <ul className="mt-2">
              {navegacion.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="enlace font-medium">
                    {item.etiqueta}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 space-y-2 border-t border-rule pt-6 text-muted">
          <p>{textos.avisoInformativo}</p>
          {!clinica.datosConfirmados && <p>{textos.datosProvisionales}</p>}
        </div>
      </div>
    </footer>
  );
}
