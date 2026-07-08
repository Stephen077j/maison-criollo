import type { Metadata, Viewport } from "next";
import { Fraunces, Jost } from "next/font/google";

import "./globals.css";
import { AppProviders } from "@/providers/app-providers";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Grain } from "@/components/shared/grain";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  variable: "--font-jost",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Maison Criollo — Chocolat grand cru de Madagascar",
    template: "%s — Maison Criollo",
  },
  description:
    "Maison Criollo — chocolatier bean-to-bar. Grands crus single-origin de Madagascar : Sambirano, Andapa, Ambanja. De la fève rare à la tablette d'exception.",
  keywords: ["chocolat", "grand cru", "Madagascar", "bean-to-bar", "cacao", "Sambirano", "luxe"],
  openGraph: {
    title: "Maison Criollo",
    description: "Chocolat grand cru single-origin de Madagascar.",
    type: "website",
    locale: "fr_FR",
  },
};

export const viewport: Viewport = {
  themeColor: "#100C0A",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body className={`${fraunces.variable} ${jost.variable} antialiased`}>
        <AppProviders>
          <Grain />
          <a
            href="#contenu"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-100 focus:bg-or focus:px-5 focus:py-2 focus:text-sm focus:text-noir"
          >
            Aller au contenu
          </a>
          <Navbar />
          <main id="contenu">{children}</main>
          <Footer />
        </AppProviders>
      </body>
    </html>
  );
}
