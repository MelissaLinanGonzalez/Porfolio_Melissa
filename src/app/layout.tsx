import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Melissa Liñán González | Desarrolladora de Aplicaciones",
  description:
    "Portfolio de Melissa Liñán González. Desarrolladora Full Stack con experiencia en Spring Boot, React y Next.js. Apasionada por crear soluciones digitales modernas y eficientes.",
  keywords: [
    "Melissa Liñán González",
    "desarrolladora",
    "portfolio",
    "Spring Boot",
    "React",
    "Next.js",
    "DAM",
    "Córdoba",
    "Málaga",
  ],
  authors: [{ name: "Melissa Liñán González" }],
  openGraph: {
    title: "Melissa Liñán González | Desarrolladora de Aplicaciones",
    description:
      "Portfolio personal de Melissa Liñán González. Proyectos, experiencia y contacto.",
    type: "website",
    locale: "es_ES",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={inter.variable}>
      <body className="antialiased">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
