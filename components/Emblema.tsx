import Image from "next/image";
import type { CSSProperties } from "react";
import { clinica } from "@/lib/clinica";
import { rutaPublica } from "@/lib/rutas";

/**
 * El ícono transparente grande sobre fondo oscuro, con halo suave y dos anillos finos
 * concéntricos. Por sí solo es estático; el movimiento ambiental lo activa EmblemaHero
 * (data-animar en un contenedor), así que sin JavaScript se ve completo y quieto.
 */
export function Emblema({ className = "" }: { className?: string }) {
  const icono = clinica.iconoTransparente;
  if (!icono) return null;
  const ruta = rutaPublica(icono.src);
  return (
    <div className={`emblema ${className}`} aria-hidden="true">
      <span className="emblema-anillo" />
      <span className="emblema-anillo emblema-anillo-interior" />
      <span className="emblema-halo" />
      <span className="emblema-icono">
        <Image src={ruta} alt="" width={icono.ancho} height={icono.alto} priority />
        {/* La máscara del brillo usa el mismo archivo del ícono (globals.css, --mascara-icono). */}
        <span className="emblema-brillo" style={{ "--mascara-icono": `url("${ruta}")` } as CSSProperties} />
      </span>
    </div>
  );
}
