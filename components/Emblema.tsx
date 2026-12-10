import Image from "next/image";
import { clinica } from "@/lib/clinica";

/**
 * El ícono transparente grande sobre fondo oscuro, con halo suave y dos anillos finos
 * concéntricos. Por sí solo es estático; el movimiento ambiental lo activa EmblemaHero
 * (data-animar en un contenedor), así que sin JavaScript se ve completo y quieto.
 */
export function Emblema({ className = "" }: { className?: string }) {
  const icono = clinica.iconoTransparente;
  if (!icono) return null;
  return (
    <div className={`emblema ${className}`} aria-hidden="true">
      <span className="emblema-anillo" />
      <span className="emblema-anillo emblema-anillo-interior" />
      <span className="emblema-halo" />
      <span className="emblema-icono">
        <Image src={icono.src} alt="" width={icono.ancho} height={icono.alto} priority />
        <span className="emblema-brillo" />
      </span>
    </div>
  );
}
