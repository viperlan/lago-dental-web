// Fotos de muestra: relleno TEMPORAL mientras el consultorio no entregue fotos reales.
// Vienen de la biblioteca de la skill design-taste-frontend (Wikimedia Commons) y
// viven en public/muestra/ para poder borrarlas de una vez.
// Reglas: nunca retratan al equipo, el local ni resultados de tratamientos; sin
// pacientes ni "antes y después". Siempre llevan la etiqueta visible "Foto de muestra"
// y su crédito en el pie de página. Pendiente: reemplazarlas por fotos reales (PENDIENTES.md).

export type FotoMuestra = {
  src: string;
  /** Versión pequeña para pantallas angostas. */
  srcPequena: string;
  ancho: number;
  alto: number;
  alt: string;
  credito: {
    titulo: string;
    autor: string;
    licencia: string;
    url: string;
  };
};

export const fotosMuestra = {
  lampara: {
    src: "/muestra/photo-d88-960.jpg",
    srcPequena: "/muestra/photo-d88-500.jpg",
    ancho: 960,
    alto: 1315,
    alt: "Lámpara de cerámica color crema sobre una mesa, con luz de tarde en la pared",
    credito: {
      titulo: "Lamp with a lampshade illuminated by sunlight",
      autor: "LoMit",
      licencia: "CC BY-SA 4.0",
      url: "https://commons.wikimedia.org/wiki/File:Lamp_with_a_lampshade_illuminated_by_sunlight.jpg",
    },
  },
} satisfies Record<string, FotoMuestra>;
