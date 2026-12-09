import type { MetadataRoute } from "next";
import { clinica } from "@/lib/clinica";

// Necesario para generarlo como archivo estático (output: "export").
export const dynamic = "force-static";

// Se permite rastrear siempre: así los buscadores pueden leer la etiqueta
// noindex que llevan las páginas mientras datosConfirmados sea false.
// El sitemap solo se anuncia cuando los datos están confirmados.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(clinica.datosConfirmados && {
      sitemap: new URL("/sitemap.xml", clinica.sitioUrl).toString(),
    }),
  };
}
