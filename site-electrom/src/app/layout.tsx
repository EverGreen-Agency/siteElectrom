import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "../styles/globals.css";
import "../styles/carousel.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { DEFAULT_OG_IMAGE, SITE_URL } from '@/data/site';
import { siteJsonLd } from '@/data/structuredData';

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#060c0a",
  width: "device-width",
  initialScale: 1,
};

const HOME_TITLE = "ElectROM Engenharia | Engenharia elétrica em São Paulo";
const HOME_DESCRIPTION =
  "Engenharia elétrica para empresas desde 1996: cabine primária, média tensão, energia solar, mercado livre de energia e laudos de SPDA e NR-10. Atendemos todo o Brasil.";

export const metadata: Metadata = {
  title: {
    default: HOME_TITLE,
    template: "%s | ElectROM Engenharia",
  },
  description: HOME_DESCRIPTION,
  metadataBase: new URL(SITE_URL),
  keywords: [
    "engenharia elétrica Brasil",
    "cabine primária de média tensão",
    "subestação de média tensão",
    "projetos elétricos industriais São Paulo Minas Gerais Sul",
    "mercado livre de energia ACL",
    "gerenciamento de obras elétricas",
    "usina solar industrial Brasil",
    "armazenamento BESS indústria",
    "eficiência energética industrial",
    "laudo SPDA NBR 5419",
    "laudo elétrico NR-10",
    "São Paulo",
    "Minas Gerais",
    "Brasil",
    "ElectROM Engenharia"
  ],
  authors: [{ name: "ElectROM Engenharia" }],
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: SITE_URL,
    siteName: "ElectROM Engenharia",
    locale: "pt_BR",
    type: "website",
    images: [DEFAULT_OG_IMAGE],
  },
  // Título, descrição e imagem do X vêm do openGraph de cada página
  twitter: { card: "summary_large_image" },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" className={`${inter.variable}`} suppressHydrationWarning={true}>
      <head>
        <link rel="alternate" type="text/markdown" href="/llms.txt" title="Especificação Técnica LLMs ElectROM" />
      </head>
      <body className="font-sans antialiased text-brand-white bg-brand-petrol" suppressHydrationWarning={true}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }}
        />
        <Navbar />
        <main className="pt-16">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
