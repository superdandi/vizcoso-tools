import type { Metadata } from "next";
import "./globals.css";
import { Exo_2, Rajdhani, VT323 } from "next/font/google";
import { cn } from "@/lib/utils";
import DigitalRain from "@/components/DigitalRain";
import ProximityGlow from "@/components/ProximityGlow";

const exo2 = Exo_2({ subsets: ["latin"], variable: "--font-sans" });
const rajdhani = Rajdhani({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-heading",
});
const vt323 = VT323({ subsets: ["latin"], weight: "400", variable: "--font-mono" });

export const metadata: Metadata = {
  title: "Vizcoso Tools — Herramientas para estudio musical",
  description:
    "Herramientas para estudio musical, nacidas en Vizcoso. Desarrolladas en un estudio real en Talca, Chile, y compartidas para músicos y productores.",
  icons: { icon: "/vizcoso-tools/favicon.png" },
  other: { "theme-color": "#0a0a0f" },
  openGraph: {
    title: "Vizcoso Tools",
    description:
      "Herramientas para estudio musical, nacidas en Vizcoso. Hechas en el estudio, para el estudio.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="es"
      className={cn(
        "scroll-smooth dark",
        exo2.variable,
        rajdhani.variable,
        vt323.variable
      )}
    >
      <body className="scanline-overlay antialiased">
        <DigitalRain />
        <ProximityGlow />
        {children}
      </body>
    </html>
  );
}
