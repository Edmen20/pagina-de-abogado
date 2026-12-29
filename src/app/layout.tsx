import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { despacho } from "@/lib/data";
import "./globals.css";

const titulo = localFont({ src: "../fonts/andada.woff2", weight: "400 840", variable: "--fuente-titulo", display: "swap" });
const texto = localFont({ src: "../fonts/archivo.woff2", weight: "100 900", variable: "--fuente-texto", display: "swap", declarations: [{ prop: "font-stretch", value: "62% 125%" }] });

export const metadata: Metadata = {
  title: { default: "CIDEM, abogados y mediación en Caracas", template: "%s | CIDEM Caracas" },
  description: "Despacho jurídico en Caracas, Venezuela. Asesoría legal, representación ante tribunales y mediación en familia, empresa, trabajo, inmuebles y defensa.",
  // Mientras los datos de contacto sean de ejemplo, la web no debe aparecer en buscadores.
  robots: { index: !despacho.ejemplo },
};
export const viewport: Viewport = { themeColor: "#1a5632" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-VE" data-scroll-behavior="smooth" className={`${titulo.variable} ${texto.variable}`}>
      <body>
        <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-blanco focus:p-3">Ir al contenido</a>
        <Header />
        <main id="contenido">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
