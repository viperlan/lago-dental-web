// Datos generales del consultorio.
// IMPORTANTE: todo lo marcado "por definir" es relleno. Reemplácelo con los
// datos que entregue el consultorio y cambie datosConfirmados a true solo
// cuando todo esté verificado (activa la indexación y los datos estructurados).

export type Horario = {
  dias: string;
  horas: string;
};

export type RedSocial = {
  nombre: string;
  url: string;
};

export type Logo = {
  /** Ruta dentro de public/, por ejemplo "/logo/logo.png". */
  src: string;
  ancho: number;
  alto: number;
};

export type Clinica = {
  nombre: string;
  /** null mientras no se entregue el logo: se muestra el nombre en texto. */
  logo: Logo | null;
  /** Solo el símbolo (sin texto), para el encabezado junto al nombre. */
  icono: Logo | null;
  /**
   * El símbolo con fondo transparente, para fondos oscuros (primera pantalla y 404).
   * Sobre fondo oscuro va el ícono más el nombre en texto; nunca el logo completo transparente.
   */
  iconoTransparente: Logo | null;
  /** Titular de la primera pantalla (texto del logo más la ciudad). */
  titularInicio: string;
  /** Mientras sea marcador ("por definir") no se muestra. */
  eslogan: string;
  descripcion: string;
  direccion: string;
  ciudad: string;
  provincia: string;
  pais: string;
  /** Enlace "Cómo llegar" de Google Maps. null mientras no se entregue. */
  googleMapsUrl: string | null;
  horarios: Horario[];
  /**
   * Horarios en formato schema.org para los datos estructurados,
   * por ejemplo ["Mo-Fr 09:00-18:00", "Sa 09:00-13:00"]. Vacío si no se conocen.
   */
  horariosSchema: string[];
  /** Teléfono tal como se muestra al paciente. */
  telefonoVisible: string;
  /** Teléfono en formato internacional para el enlace tel: (solo + y dígitos). */
  telefonoEnlace: string;
  /** Número de WhatsApp en formato internacional, solo dígitos, para wa.me. */
  whatsapp: string;
  correo: string;
  redes: RedSocial[];
  /** URL pública del sitio (sitemap, robots y metadatos). */
  sitioUrl: string;
  /** false mientras haya datos de relleno: el sitio sale con noindex y sin JSON-LD. */
  datosConfirmados: boolean;
};

export const clinica: Clinica = {
  nombre: "Lago Dental",
  // Logo entregado por el consultorio, con fondo blanco: sobre blanco se usa tal cual;
  // sobre superficies crema, con mix-blend-mode: multiply.
  logo: { src: "/logo/logo.png", ancho: 1200, alto: 413 },
  icono: { src: "/logo/icono.png", ancho: 512, alto: 512 },
  iconoTransparente: { src: "/logo/icono-transparente.png", ancho: 512, alto: 512 },
  titularInicio: "Consultorio odontológico y rehabilitación oral en Lago Agrio",
  eslogan: "Eslogan por definir",
  descripcion: "Descripción breve del consultorio por definir.",
  direccion: "Dirección por definir",
  // Ciudad candidata, entregada por el consultorio; pendiente de confirmar.
  ciudad: "Lago Agrio (Nueva Loja)",
  provincia: "Sucumbíos",
  pais: "Ecuador",
  googleMapsUrl: null,
  horarios: [{ dias: "Días por definir", horas: "Horario por definir" }],
  horariosSchema: [],
  telefonoVisible: "Teléfono por definir",
  telefonoEnlace: "+593900000000",
  whatsapp: "593900000000",
  correo: "correo-por-definir@example.com",
  // Ejemplo de formato: { nombre: "Facebook", url: "https://..." }
  redes: [],
  // Dominio reservado (.example) hasta tener el dominio real.
  sitioUrl: "https://lago-dental.example",
  datosConfirmados: false,
};

/** Enlace wa.me con un mensaje prellenado. */
export function enlaceWhatsApp(mensaje: string): string {
  return `https://wa.me/${clinica.whatsapp}?text=${encodeURIComponent(mensaje)}`;
}

/** Enlace tel: para llamar al consultorio. */
export function enlaceTelefono(): string {
  return `tel:${clinica.telefonoEnlace}`;
}
