import { clinica } from "@/lib/clinica";
import { textos } from "@/lib/textos";

/** Lista de horarios del consultorio. */
export function ListaHorarios() {
  return (
    <dl className="space-y-1">
      {clinica.horarios.map((h) => (
        <div key={h.dias} className="flex flex-wrap gap-x-2">
          <dt className="font-semibold">{h.dias}:</dt>
          <dd>{h.horas}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Dirección completa en texto. */
export function Direccion() {
  return (
    <address className="not-italic">
      {clinica.direccion}
      <br />
      {clinica.ciudad}, {clinica.pais}
    </address>
  );
}

/** Enlace "Cómo llegar" a Google Maps, o aviso si aún no existe. */
export function EnlaceComoLlegar() {
  if (!clinica.googleMapsUrl) {
    return <p className="text-texto-suave">{textos.comoLlegarPendiente}</p>;
  }
  return (
    <a
      href={clinica.googleMapsUrl}
      className="inline-flex min-h-12 items-center font-semibold underline underline-offset-4"
    >
      {textos.comoLlegar}
    </a>
  );
}
