import type { Metadata } from "next";
import { Atkinson_Hyperlegible_Next, Fraunces } from "next/font/google";
import { clinica } from "@/lib/clinica";
import { textos } from "@/lib/textos";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BarraWhatsAppMovil } from "@/components/BotonWhatsApp";
import { DatosEstructurados } from "@/components/DatosEstructurados";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin", "latin-ext"],
});

const atkinson = Atkinson_Hyperlegible_Next({
  variable: "--font-atkinson",
  subsets: ["latin", "latin-ext"],
  // Next no tiene métricas de respaldo para esta fuente; se declara a mano.
  adjustFontFallback: false,
  fallback: ["system-ui", "Arial", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(clinica.sitioUrl),
  title: {
    default: textos.meta.inicio,
    template: `%s | ${clinica.nombre}`,
  },
  description: textos.meta.descripcion,
  // Con datos de relleno, nadie debe indexar el sitio.
  ...(!clinica.datosConfirmados && { robots: { index: false, follow: false } }),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${fraunces.variable} ${atkinson.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col bg-fondo pb-24 text-texto md:pb-0">
        <a
          href="#contenido"
          className="sr-only rounded-control bg-acento px-4 py-3 text-acento-texto focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50"
        >
          {textos.saltarAlContenido}
        </a>
        <Header />
        <main id="contenido" className="flex-1">
          {children}
        </main>
        <Footer />
        <BarraWhatsAppMovil />
        <DatosEstructurados />
      </body>
    </html>
  );
}
