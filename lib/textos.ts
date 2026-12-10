// Textos de interfaz y avisos del sitio, en un solo lugar para revisarlos
// con el consultorio. Tono: "usted" (pendiente de confirmar con el consultorio).

import { clinica } from "@/lib/clinica";

/** "a, b y c": la primera con mayúscula, las demás en minúscula. */
function listaEnTexto(items: string[]): string {
  const partes = items.map((t, i) => (i === 0 ? t : t.charAt(0).toLowerCase() + t.slice(1)));
  if (partes.length <= 1) return partes.join("");
  return `${partes.slice(0, -1).join(", ")} y ${partes[partes.length - 1]}`;
}

export const navegacion = [
  { href: "/", etiqueta: "Inicio" },
  { href: "/servicios", etiqueta: "Servicios" },
  { href: "/equipo", etiqueta: "Equipo" },
  { href: "/contacto", etiqueta: "Contacto" },
] as const;

export const textos = {
  saltarAlContenido: "Saltar al contenido",
  navegacionPrincipal: "Navegación principal",
  botonAgendar: "Agendar por WhatsApp",
  botonLlamar: "Llamar",
  botonVerServicios: "Ver servicios",
  comoLlegar: "Cómo llegar",
  comoLlegarPendiente: "Enlace de Google Maps por definir",
  verServicio: "Ver más",
  verTodosServicios: "Ver todos los servicios",
  verEquipo: "Conocer al equipo",
  verContacto: "Ver ubicación y contacto",
  fotoPendiente: "Foto por definir",
  /** Etiqueta visible sobre las fotos de relleno de public/muestra/. */
  fotoMuestra: "Foto de muestra",
  /** Crédito de la foto de muestra; el enlace va en `creditoMuestraFuente`. */
  creditoMuestra: (titulo: string, autor: string, licencia: string) =>
    `Foto de muestra: «${titulo}», ${autor}, ${licencia}, vía`,
  creditoMuestraFuente: "Wikimedia Commons",
  explicacionPendiente:
    "La explicación de este servicio se publicará cuando el consultorio la entregue.",
  datosProvisionales:
    "Sitio en preparación: algunos datos son provisionales y se completarán pronto.",
  avisoInformativo:
    "El contenido de este sitio es informativo y no reemplaza la consulta con un odontólogo.",
  notaEvaluacion:
    "Cada caso es distinto. El odontólogo evalúa su situación en consulta y le explica las opciones adecuadas para usted.",
  mensajeWhatsApp: `Hola, quisiera agendar una cita en ${clinica.nombre}.`,
  mensajeWhatsAppServicio: (servicio: string) =>
    `Hola, quisiera información sobre ${servicio} en ${clinica.nombre}.`,

  // Títulos de secciones
  inicio: {
    /** Descripción corta de la primera pantalla: solo las especialidades de lib/servicios.ts. */
    descripcion: (especialidades: string[]) => `${listaEnTexto(especialidades)}.`,
    serviciosTitulo: "Servicios",
    serviciosIntro: "Algunos de los tratamientos que ofrecemos.",
    equipoTitulo: "Nuestro equipo",
    ubicacionTitulo: "Ubicación y horarios",
    cierreTitulo: "¿Desea agendar una cita?",
    cierreTexto:
      "Escríbanos por WhatsApp y le responderemos para coordinar el día y la hora.",
  },
  comoAgendar: {
    titulo: "Cómo agendar",
    pasos: ["Escríbanos por WhatsApp", "Coordinamos día y hora", "Venga a su consulta"],
  },
  servicios: {
    titulo: "Servicios",
    intro:
      "Conozca los servicios del consultorio, agrupados por especialidad. Cada uno incluye una explicación en lenguaje sencillo.",
    cantidad: (n: number) => `${n} ${n === 1 ? "servicio" : "servicios"}`,
  },
  servicio: {
    queEs: "¿Qué es?",
    paraQueSirve: "¿Para qué sirve?",
    procedimiento: "¿Cómo es el procedimiento?",
    cuandoConsultar: "¿Cuándo conviene consultar?",
    profesionales: "Profesionales que lo ofrecen",
    sinProfesionales: "Profesional por definir.",
    valoracionPrevia: "Este tratamiento requiere una valoración previa con el odontólogo.",
    volver: "Volver a servicios",
  },
  equipo: {
    titulo: "Equipo",
    intro: "Conozca a los profesionales del consultorio y los servicios que ofrece cada uno.",
    serviciosQueOfrece: "Servicios que ofrece",
    horario: "Horario de atención",
    soloConCitaPrevia: "Atiende solo con cita previa.",
    conCitaPrevia: "Con cita previa",
  },
  contacto: {
    titulo: "Contacto",
    intro: "Para agendar una cita o hacer una consulta, escríbanos por WhatsApp o llámenos.",
    direccion: "Dirección",
    horarios: "Horarios",
    telefono: "Teléfono",
    whatsapp: "WhatsApp",
    correo: "Correo",
    redes: "Redes sociales",
  },
  pie: {
    enlaces: "Enlaces",
  },
  noEncontrada: {
    titulo: "Página no encontrada",
    texto: "La página que busca no existe o cambió de dirección.",
    volver: "Volver al inicio",
  },

  // Metadatos por página
  meta: {
    inicio: `${clinica.nombre}: consultorio odontológico en ${clinica.pais}`,
    descripcion: `Información del consultorio odontológico ${clinica.nombre}: profesionales, servicios, ubicación, horarios y contacto.`,
    servicios: "Servicios odontológicos que ofrece el consultorio, con explicaciones en lenguaje sencillo.",
    equipo: "Profesionales del consultorio: títulos, especialidades y servicios que ofrece cada uno.",
    contacto: "Dirección, horarios, teléfono y WhatsApp para agendar una cita.",
  },
};
