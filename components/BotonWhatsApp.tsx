import { enlaceWhatsApp } from "@/lib/clinica";
import { textos } from "@/lib/textos";
import { IconoFlecha } from "@/components/Iconos";

type Props = {
  /** Mensaje prellenado. Por defecto, pedir una cita. */
  mensaje?: string;
  etiqueta?: string;
  variante?: "principal" | "compacto";
  /** "claro": botón crema para la banda oscura. */
  tono?: "bronce" | "claro";
  className?: string;
};

/** Enlace wa.me con texto prellenado, con aspecto de botón en píldora y flecha. */
export function BotonWhatsApp({
  mensaje = textos.mensajeWhatsApp,
  etiqueta = textos.botonAgendar,
  variante = "principal",
  tono = "bronce",
  className = "",
}: Props) {
  return (
    <a
      href={enlaceWhatsApp(mensaje)}
      className={`boton ${variante === "principal" ? "boton-grande" : ""} ${tono === "claro" ? "boton-claro" : ""} ${className}`}
    >
      {etiqueta}
      <span className="boton-flecha">
        <IconoFlecha tamano={20} />
      </span>
    </a>
  );
}

/** Barra fija inferior en móvil y tableta (menos de 1024 px); el layout reserva su alto. */
export function BarraWhatsAppMovil() {
  return (
    <div className="barra-movil fixed inset-x-0 bottom-0 z-40 px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] lg:hidden">
      <BotonWhatsApp variante="compacto" className="w-full" />
    </div>
  );
}
