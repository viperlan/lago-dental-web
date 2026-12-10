import type { Metadata } from "next";
import { Atkinson_Hyperlegible_Next, Fraunces } from "next/font/google";
import { clinica } from "@/lib/clinica";
import { textos } from "@/lib/textos";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BarraWhatsAppMovil } from "@/components/BotonWhatsApp";
import { DatosEstructurados } from "@/components/DatosEstructurados";
import { Revelar } from "@/components/Revelar";
import "./globals.css";

// Títulos: serif suave y cálida (ejes SOFT y tamaño óptico).
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin", "latin-ext"],
  axes: ["SOFT", "opsz"],
});

// Texto: diseñada para lectores con baja visión.
const atkinson = Atkinson_Hyperlegible_Next({
  variable: "--font-atkinson",
  subsets: ["latin", "latin-ext"],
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
    <html
      lang="es"
      className={`${fraunces.variable} ${atkinson.variable} antialiased`}
    >
      <body className="flex min-h-dvh flex-col pb-[88px] lg:pb-0">
        <a
          href="#contenido"
          className="boton sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50"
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
        <Revelar />
      </body>
    </html>
  );
}
