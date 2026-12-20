import { Cursor } from "@/components/animations/Cursor";
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Manrope } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/animations/SmoothScroll";
import { NovusWatermark } from "@/components/animations/NovusWatermark";
import { PageTransition } from "@/components/animations/PageTransition";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Novus",
    template: "%s · Novus",
  },
  description:
    "Novus est une société numérique gabonaise fondée en 2025. Nous conçouvons, développons et déployons des solutions numériques et des outils d'automatisation pour moderniser les entreprises, au Gabon et ailleurs.",
  applicationName: "Novus",
  openGraph: {
    type: "website",
    siteName: "Novus",
    locale: "fr_GA",
    title: "Novus",
    description:
      "Novus est une société numérique gabonaise fondée en 2025. Nous conçouvons, développons et déployons des solutions numériques et des outils d'automatisation pour moderniser les entreprises, au Gabon et ailleurs.",
  },
  twitter: {
    card: "summary",
    title: "Novus",
    description:
      "Novus est une société numérique gabonaise fondée en 2025. Nous conçouvons, développons et déployons des solutions numériques et des outils d'automatisation pour moderniser les entreprises, au Gabon et ailleurs.",
  },
};

export const viewport: Viewport = {
  themeColor: "#090b0e",
  colorScheme: "dark light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} ${manrope.variable}`}
    >
      <body>
        <SmoothScroll />
        <NovusWatermark />
        <PageTransition />
        <Header />
        {children}<Cursor />
        <Footer />
      </body>
    </html>
  );
}