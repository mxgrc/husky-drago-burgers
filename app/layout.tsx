import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Husky Drago Burgers - Pedidos Online",
  description: "Las mejores hamburguesas de Talagante. Pedí online y recibí en Balmaceda 1669.",
  viewport: "width=device-width, initial-scale=1, maximum-scale=1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
