import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Sitio estático para Cloudflare Pages: genera la carpeta out/.
  // Cache Components no es compatible con output: "export"; no lo actives.
  output: "export",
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
