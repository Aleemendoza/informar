import type { Metadata } from "next";
import { Gelasio, Inter } from "next/font/google";
import { SiteFooter } from "./_components/site-footer";
import { SiteHeader } from "./_components/site-header";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap"
});

const gelasio = Gelasio({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap"
});

export const metadata: Metadata = {
  title: {
    default: "Informar Jujuy",
    template: "%s | Informar Jujuy"
  },
  description: "Cobertura premium de Jujuy con noticias, alertas, video y lectura clara en tiempo real.",
  metadataBase: new URL("https://informar.ar"),
  openGraph: {
    title: "Informar Jujuy",
    description: "Noticias, alertas, video y cobertura editorial moderna de Jujuy en tiempo real."
  }
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" suppressHydrationWarning className={`${inter.variable} ${gelasio.variable}`}>
      <body suppressHydrationWarning>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
