import type { ReactNode } from "react";

/**
 * Íconos de línea propios: 24 × 24, trazo de 1,75 px en currentColor.
 * Decorativos (aria-hidden): el texto de al lado siempre dice lo mismo.
 */
function Icono({ children, tamano = 26 }: { children: ReactNode; tamano?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={tamano}
      height={tamano}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

const diente =
  "M7.5 3.5c-2.5 0-4 2-4 4.5 0 3 1.2 4.3 1.8 7.2.5 2.6 1 5.3 2.6 5.3 1.7 0 1.6-3.8 2.6-5.6.4-.7 1.6-.7 2 0 1 1.8.9 5.6 2.6 5.6 1.6 0 2.1-2.7 2.6-5.3.6-2.9 1.8-4.2 1.8-7.2 0-2.5-1.5-4.5-4-4.5-1.7 0-2.6 1-4.5 1s-2.8-1-4.5-1Z";

const estrella = "M12 3c.6 4.2 1.8 5.4 6 6-4.2.6-5.4 1.8-6 6-.6-4.2-1.8-5.4-6-6 4.2-.6 5.4-1.8 6-6Z";

/** Un ícono por servicio, por slug. */
const porServicio: Record<string, ReactNode> = {
  "consulta-y-diagnostico": (
    <>
      <rect x="5" y="4" width="14" height="17" rx="2" />
      <path d="M9 2.8h6v2.4H9zM9 11h6M9 15h4" />
    </>
  ),
  profilaxis: (
    <>
      <path d="M12 3c3 4 6 7 6 10.5a6 6 0 0 1-12 0C6 10 9 7 12 3Z" />
      <path d="M9.5 14a2.5 2.5 0 0 0 2.5 2.5" />
    </>
  ),
  restauraciones: (
    <>
      <path d={diente} />
      <circle cx="14.5" cy="8.5" r="1.8" />
    </>
  ),
  sellantes: (
    <>
      <path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  blanqueamiento: (
    <>
      <path d={estrella} />
      <path d="M18.5 15.5c.2 1.4.6 1.8 2 2-1.4.2-1.8.6-2 2-.2-1.4-.6-1.8-2-2 1.4-.2 1.8-.6 2-2Z" />
    </>
  ),
  "extracciones-simples": (
    <path d="M7 3c1 4 2.5 6.5 5 8.5M17 3c-1 4-2.5 6.5-5 8.5M12 11.5 9 21M12 11.5 15 21" />
  ),
  ortodoncia: (
    <>
      <path d="M2.5 12h19" />
      <rect x="3.5" y="9" width="4.5" height="6" rx="1.2" />
      <rect x="9.75" y="9" width="4.5" height="6" rx="1.2" />
      <rect x="16" y="9" width="4.5" height="6" rx="1.2" />
    </>
  ),
  endodoncia: (
    <>
      <path d={diente} />
      <path d="M10.5 8.5v6M13.5 8.5v6" />
    </>
  ),
  implantes: (
    <>
      <rect x="7.5" y="3" width="9" height="4" rx="1.5" />
      <path d="M9.5 7v8.5l2.5 4.5 2.5-4.5V7M9.5 10.5h5M9.5 13.5h5" />
    </>
  ),
  "extraccion-de-terceros-molares": (
    <path d="M4 20l8.5-8.5M12.5 11.5l6-6a2.1 2.1 0 0 1 3 3l-6 6-3-3Z" />
  ),
  "protesis-dentales": (
    <path d="M4 8.5c0 6.3 3.6 9.5 8 9.5s8-3.2 8-9.5M4 8.5h16M8 9v3.5M12 9v4.5M16 9v3.5" />
  ),
  coronas: <path d="M4 8l4 4 4-6 4 6 4-4-2 11H6L4 8Z" />,
  puentes: <path d="M3 17h18M5 17v-6.5M19 17v-6.5M9 17v-5M15 17v-5M3 10.5c3 0 5-3 9-3s6 3 9 3" />,
};

export function IconoServicio({ slug, tamano }: { slug: string; tamano?: number }) {
  return <Icono tamano={tamano}>{porServicio[slug] ?? <path d={estrella} />}</Icono>;
}

export function IconoFlecha({ tamano = 22 }: { tamano?: number }) {
  return (
    <Icono tamano={tamano}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </Icono>
  );
}

export function IconoPersona({ tamano = 20 }: { tamano?: number }) {
  return (
    <Icono tamano={tamano}>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 20c1-3.5 3.6-5 7-5s6 1.5 7 5" />
    </Icono>
  );
}

export function IconoReloj({ tamano = 20 }: { tamano?: number }) {
  return (
    <Icono tamano={tamano}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </Icono>
  );
}

/** Íconos de los pasos de "Cómo agendar". */
export function IconoMensaje({ tamano }: { tamano?: number }) {
  return (
    <Icono tamano={tamano}>
      <path d="M4 5h16v11H9l-5 4V5Z" />
      <path d="M8 9.5h8M8 12.5h5" />
    </Icono>
  );
}

export function IconoCalendario({ tamano }: { tamano?: number }) {
  return (
    <Icono tamano={tamano}>
      <rect x="4" y="5" width="16" height="15" rx="2" />
      <path d="M4 10h16M8.5 3v4M15.5 3v4M8.5 14h2M13.5 14h2" />
    </Icono>
  );
}

export function IconoUbicacion({ tamano }: { tamano?: number }) {
  return (
    <Icono tamano={tamano}>
      <path d="M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </Icono>
  );
}
