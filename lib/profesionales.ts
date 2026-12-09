// Profesionales del consultorio.
// Todo es relleno hasta que el consultorio entregue los datos reales.
// Las fotos solo se publican con autorización de cada profesional
// (public/fotos/, máximo 1920 px de ancho y menos de 500 KB).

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
  /** Slugs de lib/servicios.ts */
  servicios: string[];
};

export const profesionales: Profesional[] = [
  {
    slug: "profesional-1",
    nombre: "Profesional 1",
    titulo: "Título por definir",
    especialidad: "Especialidad por definir",
    bio: "Biografía breve por definir.",
    servicios: ["endodoncia", "profilaxis", "servicio-por-definir-1"],
  },
  {
    slug: "profesional-2",
    nombre: "Profesional 2",
    titulo: "Título por definir",
    especialidad: "Especialidad por definir",
    bio: "Biografía breve por definir.",
    servicios: [
      "ortodoncia",
      "profilaxis",
      "servicio-por-definir-2",
      "servicio-por-definir-3",
    ],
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
