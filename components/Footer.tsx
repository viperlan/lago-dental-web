import Link from "next/link";
import { clinica, enlaceTelefono } from "@/lib/clinica";
import { navegacion, textos } from "@/lib/textos";
import { Direccion, EnlaceComoLlegar, ListaHorarios } from "@/components/Ubicacion";

export function Footer() {
  return (
    <footer className="border-t border-borde bg-superficie-suave text-base">
      <div className="mx-auto grid max-w-contenido gap-10 px-5 py-12 md:grid-cols-3">
        <div>
          <h2 className="text-xl font-semibold">{clinica.nombre}</h2>
          <div className="mt-3">
            <Direccion />
          </div>
          <div className="mt-2">
            <EnlaceComoLlegar />
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold">{textos.contacto.horarios}</h2>
          <div className="mt-3">
            <ListaHorarios />
          </div>
          <p className="mt-3">
            {textos.contacto.telefono}:{" "}
            <a href={enlaceTelefono()} className="underline underline-offset-4">
              {clinica.telefonoVisible}
            </a>
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold">{textos.pie.enlaces}</h2>
          <ul className="mt-2">
            {navegacion.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-11 items-center underline underline-offset-4"
                >
                  {item.etiqueta}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-borde">
        <div className="mx-auto max-w-contenido space-y-2 px-5 py-6 text-sm text-texto-suave">
          <p>{textos.avisoInformativo}</p>
          {!clinica.datosConfirmados && <p>{textos.datosProvisionales}</p>}
        </div>
      </div>
    </footer>
  );
}
