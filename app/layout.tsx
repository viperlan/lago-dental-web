import type { Metadata } from "next";
import { DM_Mono, Instrument_Sans, Schibsted_Grotesk } from "next/font/google";
import { clinica } from "@/lib/clinica";
import { textos } from "@/lib/textos";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BarraWhatsAppMovil } from "@/components/BotonWhatsApp";
import { DatosEstructurados } from "@/components/DatosEstructurados";
import { Revelar } from "@/components/Revelar";
import "./globals.css";

// Títulos.
const schibsted = Schibsted_Grotesk({
  variable: "--font-schibsted",
  subsets: ["latin", "latin-ext"],
  weight: ["700"],
});

// Texto de cuerpo.
const instrument = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
});

// Solo horarios y teléfono.
const dmMono = DM_Mono({
  variable: "--font-dm-mono",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500"],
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
      className={`${schibsted.variable} ${instrument.variable} ${dmMono.variable} antialiased`}
    >
      <body className="flex min-h-dvh flex-col pb-24 lg:pb-0">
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
