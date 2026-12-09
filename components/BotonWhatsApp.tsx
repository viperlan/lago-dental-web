import { enlaceWhatsApp } from "@/lib/clinica";
import { textos } from "@/lib/textos";

type Props = {
  /** Mensaje prellenado. Por defecto, pedir una cita. */
  mensaje?: string;
  etiqueta?: string;
  variante?: "principal" | "compacto";
  className?: string;
};

/** Enlace wa.me con texto prellenado, con aspecto de botón. */
export function BotonWhatsApp({
  mensaje = textos.mensajeWhatsApp,
  etiqueta = textos.botonAgendar,
  variante = "principal",
  className = "",
}: Props) {
  return (
    <a
      href={enlaceWhatsApp(mensaje)}
      className={`boton ${variante === "principal" ? "boton-grande" : ""} ${className}`}
    >
      {etiqueta}
    </a>
  );
}

/** Barra fija inferior en móvil y tableta (menos de 1024 px); el layout reserva su alto para no tapar contenido. */
export function BarraWhatsAppMovil() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-rule bg-paper px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] lg:hidden">
      <BotonWhatsApp variante="compacto" className="w-full" />
    </div>
  );
}
