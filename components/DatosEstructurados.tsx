import { clinica } from "@/lib/clinica";

/**
 * JSON-LD de tipo Dentist con los datos de lib/clinica.ts.
 * No se incluye mientras clinica.datosConfirmados sea false, para no
 * publicar datos de relleno a los buscadores.
 */
export function DatosEstructurados() {
  if (!clinica.datosConfirmados) return null;

  const datos = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    name: clinica.nombre,
    url: clinica.sitioUrl,
    description: clinica.descripcion,
    telephone: clinica.telefonoEnlace,
    email: clinica.correo,
    address: {
      "@type": "PostalAddress",
      streetAddress: clinica.direccion,
      addressLocality: clinica.ciudad,
      addressRegion: clinica.provincia,
      addressCountry: "EC",
    },
    ...(clinica.logo && { logo: new URL(clinica.logo.src, clinica.sitioUrl).toString() }),
    ...(clinica.googleMapsUrl && { hasMap: clinica.googleMapsUrl }),
    ...(clinica.horariosSchema.length > 0 && { openingHours: clinica.horariosSchema }),
    ...(clinica.redes.length > 0 && { sameAs: clinica.redes.map((r) => r.url) }),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(datos).replace(/</g, "\\u003c"),
      }}
    />
  );
}
