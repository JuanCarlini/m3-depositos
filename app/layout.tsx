import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import { preload } from "react-dom";
import { KitScripts } from "@/components/KitScripts";
import { Metricas } from "@/components/Metricas";
import "./globals.css";

const plexSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500"],
});

// Respaldo de Supply Mono mientras no estén los archivos con licencia.
const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const titulo = "M3 Depósitos: naves, locales y oficinas en Fisherton, Rosario";
const descripcion =
  "11.600 m² de naves en 15 unidades de 200 a 1.300 m², locales comerciales y oficinas en Wilde y Mendoza, Fisherton, Rosario.";

export const metadata: Metadata = {
  metadataBase: new URL("https://m3depositos.com.ar"),
  title: titulo,
  description: descripcion,
  icons: { icon: { url: "/favicon.svg", type: "image/svg+xml" } },
  openGraph: {
    type: "website",
    title: titulo,
    description: "Naves, locales comerciales y oficinas en Wilde y Mendoza, Fisherton, Rosario.",
    images: ["/share.jpg"],
  },
  twitter: { card: "summary_large_image" },
  other: {
    "site-kind": "other",
    "page-type": "product",
  },
  alternates: { canonical: "./" }, // cada página apunta a su propia dirección
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#203b32", // el header es Verde Bosque
};

/*
  Sistema visual base en public/assets (grilla, botones, formularios, movimiento y la historia de
  fotos); m3.css aplica la marca encima. Esos scripts corren sobre el HTML estático; React solo
  hidrata el formulario.
*/
export default function RootLayout({ children }: LayoutProps<"/">) {
  // Las dos variantes de Supply Mono que se ven en el hero, antes que el resto.
  for (const peso of ["Regular", "Medium"]) {
    preload(`/fonts/SupplyMono-${peso}.otf`, { as: "font", type: "font/otf", crossOrigin: "anonymous" });
  }
  return (
    <html
      lang="es"
      data-type="product"
      data-radius="sharp"
      data-buttons="block"
      data-motion=""
      className={`${plexSans.variable} ${plexMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="stylesheet" href="/assets/system.css" />
        <link rel="stylesheet" href="/assets/motion/motion.css" />
        <link rel="stylesheet" href="/assets/moments/photo-chapters/moment.css" />
        <link rel="stylesheet" href="/m3.css" />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)",
          }}
        />
        <link rel="modulepreload" href="/assets/moments/moments.js" />
        <link rel="modulepreload" href="/assets/moments/lib.js" />
        <link rel="modulepreload" href="/assets/moments/photo-chapters/moment.js" />
      </head>
      <body suppressHydrationWarning>
        {children}
        <KitScripts />
        <Metricas />
      </body>
    </html>
  );
}
