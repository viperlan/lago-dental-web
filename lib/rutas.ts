// Subcarpeta en la que se publica el sitio. Vacía cuando se sirve desde la raíz de un
// dominio; "/lago-dental-web" en GitHub Pages (https://usuario.github.io/lago-dental-web/).
// Se fija al compilar con la variable NEXT_PUBLIC_BASE_PATH (ver next.config.ts).
export const subcarpeta = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Ruta de un archivo de public/ con la subcarpeta delante: next/image no la agrega sola. */
export function rutaPublica(ruta: string): string {
  return `${subcarpeta}${ruta}`;
}
