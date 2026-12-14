import type { Metadata } from "next";
import { Anton, Baloo_2, Bangers, Inter_Tight, Kalam, Libre_Baskerville, Montserrat, Oswald } from "next/font/google";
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

const libreBaskerville = Libre_Baskerville({
  subsets: ["latin"],
  weight: "700",
  style: "italic",
  variable: "--font-libre-baskerville",
});

const montserrat = Montserrat({ subsets: ["latin"], weight: "700", variable: "--font-montserrat" });

const baloo = Baloo_2({ subsets: ["latin"], weight: "800", variable: "--font-baloo" });

export const metadata: Metadata = {
  title: "Hermanos de Leche | Ceviches atrevidos",
  description: "Ceviches atrevidos en San Salvador, El Salvador. Frescos por fuera, calientes por dentro.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${interTight.variable} ${anton.variable} ${kalam.variable} ${oswald.variable} ${bangers.variable} ${libreBaskerville.variable} ${montserrat.variable} ${baloo.variable}`}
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
