// Profesionales del consultorio.
// Nombres, áreas, horarios y servicios: datos CANDIDATOS entregados por el
// consultorio, pendientes de confirmación. Títulos y biografías siguen por definir.
// Las fotos solo se publican con autorización de cada profesional
// (public/fotos/, máximo 1920 px de ancho y menos de 500 KB).

import type { Horario } from "@/lib/clinica";
import { obtenerServicio, type Servicio } from "@/lib/servicios";

export type Foto = {
  src: string;
  alt: string;
  ancho: number;
  alto: number;
};

export type Profesional = {
  slug: string;
  nombre: string;
  titulo: string;
  especialidad: string;
  bio: string;
  foto?: Foto;
  /** Horario de atención propio. Vacío si atiende solo con cita previa. */
  horario: Horario[];
  /** true si atiende solo con cita previa (sin horario fijo publicado). */
  soloConCitaPrevia: boolean;
  /** Slugs de lib/servicios.ts */
  servicios: string[];
};

/** Servicios de odontología general que comparten Calvopiña y Valverde. */
const odontologiaGeneral = [
  "consulta-y-diagnostico",
  "profilaxis",
  "restauraciones",
  "sellantes",
  "blanqueamiento",
  "extracciones-simples",
];

/** Horario candidato de Valverde y Calvopiña (el sábado está por confirmar). */
const horarioGeneral: Horario[] = [
  { dias: "Lunes a viernes", horas: "8:30–13:00 y 14:00–18:00" },
  { dias: "Sábado", horas: "10:00–13:00" },
];

export const profesionales: Profesional[] = [
  {
    slug: "arturo-valverde",
    nombre: "Arturo Valverde",
    titulo: "Título por confirmar",
    especialidad: "Odontología general, ortodoncia, endodoncia e implantología",
    bio: "Biografía breve por definir.",
    horario: horarioGeneral,
    soloConCitaPrevia: false,
    servicios: ["ortodoncia", "endodoncia", "implantes", ...odontologiaGeneral],
  },
  {
    slug: "carolina-calvopina",
    nombre: "Carolina Calvopiña",
    titulo: "Título por confirmar",
    especialidad: "Odontología general",
    bio: "Biografía breve por definir.",
    horario: horarioGeneral,
    soloConCitaPrevia: false,
    servicios: odontologiaGeneral,
  },
  {
    slug: "orlando-marquez",
    nombre: "Orlando Márquez",
    titulo: "Título por confirmar",
    especialidad: "Cirugía oral",
    bio: "Biografía breve por definir.",
    horario: [],
    soloConCitaPrevia: true,
    servicios: ["extraccion-de-terceros-molares"],
  },
  {
    slug: "miguel-quelal",
    nombre: "Miguel Quelal",
    titulo: "Título por confirmar",
    especialidad: "Rehabilitación oral",
    bio: "Biografía breve por definir.",
    horario: [],
    soloConCitaPrevia: true,
    servicios: ["protesis-dentales", "coronas", "puentes", "implantes"],
  },
];

/** Servicios que ofrece un profesional (ignora slugs inexistentes). */
export function serviciosDeProfesional(profesional: Profesional): Servicio[] {
  return profesional.servicios
    .map((slug) => obtenerServicio(slug))
    .filter((s): s is Servicio => s !== undefined);
}

/** Profesionales que ofrecen un servicio. */
export function profesionalesDeServicio(slug: string): Profesional[] {
  return profesionales.filter((p) => p.servicios.includes(slug));
}
