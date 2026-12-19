import type { Metadata } from "next";
import { Anton, Bangers, Inter_Tight, Kalam, Oswald } from "next/font/google";
import "./globals.css";
import { Loader } from "@/components/loader/loader";

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-inter-tight",
});

const anton = Anton({ subsets: ["latin"], weight: "400", variable: "--font-anton" });

const kalam = Kalam({ subsets: ["latin"], weight: "700", variable: "--font-kalam" });

const oswald = Oswald({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-oswald" });

const bangers = Bangers({ subsets: ["latin"], weight: "400", variable: "--font-bangers" });

const title = "Hermanos de Leche | Ceviches atrevidos";
const description = "Ceviches atrevidos en San Salvador, El Salvador. Frescos por fuera, calientes por dentro.";

export const metadata: Metadata = {
  metadataBase: new URL("https://hrmns.vercel.app"),
  title,
  description,
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Hermanos de Leche",
    locale: "es_SV",
    title,
    description,
    images: [{
      url: "/tigre-social.png",
      type: "image/png",
      width: 1080,
      height: 1080,
      alt: "Tigre rojo de Hermanos de Leche sobre fondo rosado",
    }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${interTight.variable} ${anton.variable} ${kalam.variable} ${oswald.variable} ${bangers.variable}`}
    >
      <head>
        <noscript>
          <style>
            {"#loader{display:none!important}html:not([data-ready]){overflow:auto!important}html:not([data-ready]) #inicio,html:not([data-ready]) #inicio *{animation-play-state:running!important}"}
          </style>
        </noscript>
      </head>
      <body>
        <Loader />
        {children}
      </body>
    </html>
  );
}
