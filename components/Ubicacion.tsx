import { clinica, type Horario } from "@/lib/clinica";
import { textos } from "@/lib/textos";

/** Lista de horarios (por defecto, los del consultorio); las horas van en DM Mono. */
export function ListaHorarios({ horarios = clinica.horarios }: { horarios?: Horario[] }) {
  return (
    <dl className="space-y-1">
      {horarios.map((h) => (
        <div key={h.dias} className="flex flex-wrap gap-x-3">
          <dt className="font-semibold">{h.dias}:</dt>
          <dd className="dato">{h.horas}</dd>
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
      {clinica.ciudad}, {clinica.provincia}, {clinica.pais}
    </address>
  );
}

/** Enlace "Cómo llegar" a Google Maps, o aviso si aún no existe. */
export function EnlaceComoLlegar() {
  if (!clinica.googleMapsUrl) {
    return <p className="text-muted">{textos.comoLlegarPendiente}</p>;
  }
  return (
    <a href={clinica.googleMapsUrl} className="enlace">
      {textos.comoLlegar}
    </a>
  );
}
