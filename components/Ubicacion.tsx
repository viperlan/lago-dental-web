import { clinica, type Horario } from "@/lib/clinica";
import { textos } from "@/lib/textos";
import { Dato } from "@/components/Marcador";

/** Lista de horarios (por defecto, los del consultorio). Las horas reales van en DM Mono. */
export function ListaHorarios({ horarios = clinica.horarios }: { horarios?: Horario[] }) {
  return (
    <dl className="space-y-1">
      {horarios.map((h) => (
        <div key={h.dias} className="flex flex-wrap items-baseline gap-x-3">
          <dt className="font-semibold">
            <Dato valor={h.dias} />
          </dt>
          <dd>
            <Dato valor={h.horas} mono />
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** Dirección completa en texto. */
export function Direccion() {
  return (
    <address className="not-italic">
      <Dato valor={clinica.direccion} />
      <br />
      {clinica.ciudad}, {clinica.provincia}, {clinica.pais}
    </address>
  );
}

/** Enlace "Cómo llegar" a Google Maps, o el marcador si aún no existe. */
export function EnlaceComoLlegar() {
  if (!clinica.googleMapsUrl) {
    return <Dato valor={textos.comoLlegarPendiente} />;
  }
  return (
    <a href={clinica.googleMapsUrl} className="enlace">
      {textos.comoLlegar}
    </a>
  );
}

/** Teléfono: enlace tel: en DM Mono cuando es real; marcador si no. */
export function Telefono() {
  return (
    <Dato valor={clinica.telefonoVisible}>
      <a href={`tel:${clinica.telefonoEnlace}`} className="enlace dato">
        {clinica.telefonoVisible}
      </a>
    </Dato>
  );
}
