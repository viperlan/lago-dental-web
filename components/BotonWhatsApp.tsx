import { enlaceWhatsApp } from "@/lib/clinica";
import { textos } from "@/lib/textos";

type Props = {
  /** Mensaje prellenado. Por defecto, pedir una cita. */
  mensaje?: string;
  etiqueta?: string;
  variante?: "principal" | "compacto";
  className?: string;
};

const estilos = {
  principal: "min-h-14 px-7 text-lg",
  compacto: "min-h-12 px-5 text-base",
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
      className={`inline-flex items-center justify-center rounded-control bg-acento font-semibold text-acento-texto no-underline transition-colors hover:bg-acento-hover ${estilos[variante]} ${className}`}
    >
      {etiqueta}
    </a>
  );
}

/** Barra fija inferior solo en móvil; el layout reserva su alto para no tapar contenido. */
export function BarraWhatsAppMovil() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-borde bg-fondo px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] md:hidden">
      <BotonWhatsApp variante="compacto" className="w-full" />
    </div>
  );
}
