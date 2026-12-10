import Link from "next/link";
import { clinica } from "@/lib/clinica";
import { navegacion, textos } from "@/lib/textos";
import { LogoCompleto } from "@/components/Piezas";
import { Direccion, EnlaceComoLlegar, ListaHorarios, Telefono } from "@/components/Ubicacion";

/** Pie de página sobre el tinte cálido: el logo completo (con multiply) encima y los datos debajo. */
export function Footer() {
  return (
    <footer className="bg-tint">
      <div className="contenedor pt-14 pb-10 md:pt-20">
        <h2 className="max-w-[26rem]">
          <LogoCompleto sobreCrema />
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
              {textos.contacto.telefono}: <Telefono />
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
