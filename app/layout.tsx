import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/layout/SmoothScrollProvider";
import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";
import CustomCursor from "@/components/CustomCursor";

// Display-Schrift: edel, charakterstark – für Headlines & Zitate
const cormorant = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

// Body-Schrift: clean & zeitlos – für Fließtext
const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: {
    default: "Bildung Erfolg Freiheit – Jörg Kammermann",
    template: "%s – Jörg Kammermann",
  },
  description:
    "Jörg Kammermann – Trainer und Berater mit über 20 Jahren Erfahrung. Veränderungsprozesse, Führungskräfte- & Team-Entwicklung, Verhandlungsführung und Coaching in Memmingen.",
  keywords: [
    "Coaching",
    "Beratung",
    "Jörg Kammermann",
    "Memmingen",
    "Führungskräfteentwicklung",
    "Verhandlungsführung",
    "Start-Up-Coaching",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="bg-background text-foreground font-body antialiased selection:bg-gold/30 selection:text-foreground">
        <CustomCursor />
        <SmoothScrollProvider>
          <Navigation />
          {children}
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
