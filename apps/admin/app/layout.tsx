import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Informar Admin",
  description: "Panel editorial y operativo de Informar Jujuy."
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
