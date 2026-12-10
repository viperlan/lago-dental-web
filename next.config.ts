import type { NextConfig } from "next";

// Subcarpeta para GitHub Pages (https://usuario.github.io/lago-dental-web/): se compila con
// NEXT_PUBLIC_BASE_PATH=/lago-dental-web. Sin la variable, el sitio se sirve desde la raíz.
const subcarpeta = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  // Sitio estático (Cloudflare Pages o GitHub Pages): genera la carpeta out/.
  // Cache Components no es compatible con output: "export"; no lo actives.
  output: "export",
  basePath: subcarpeta,
  // En una subcarpeta, cada página sale como carpeta/index.html (servicios/index.html),
  // que GitHub Pages sirve aunque exista otra carpeta con el mismo nombre.
  trailingSlash: subcarpeta !== "",
  images: {
    unoptimized: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
