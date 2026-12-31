import type { Metadata } from "next";
import { IBM_Plex_Sans, Plus_Jakarta_Sans } from "next/font/google";
import { MotionProvider } from "@/components/MotionProvider";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const ibmPlex = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bioagroforestal | Desarrollo agroforestal y soluciones técnicas",
  description:
    "Bioagropecuaria y Forestal SRL. Arquitectura, ingeniería, asesoramiento técnico y desarrollo de iniciativas agroforestales.",
  metadataBase: new URL("https://bioagroforestal.com.ar"),
  openGraph: {
    title: "Bioagroforestal",
    description:
      "Desarrollo agroforestal y soluciones técnicas para proyectos productivos.",
    locale: "es_AR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      className={`${plusJakarta.variable} ${ibmPlex.variable}`}
      lang="es-AR"
    >
      <body>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
