import type { MetadataRoute } from "next";
import { clinica } from "@/lib/clinica";
import { servicios } from "@/lib/servicios";

// Necesario para generarlo como archivo estático (output: "export").
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const rutas = [
    "/",
    "/servicios",
    "/equipo",
    "/contacto",
    ...servicios.map((s) => `/servicios/${s.slug}`),
  ];
  return rutas.map((ruta) => ({ url: new URL(ruta, clinica.sitioUrl).toString() }));
}
