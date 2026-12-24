import { Metadata } from 'next';
import { DEFAULT_OG_IMAGE, SITE_URL } from '@/data/site';

export const metadata: Metadata = {
  title: 'Blog & Artigos Técnicos',
  description: 'Análises técnicas de engenharia elétrica, regulação ANEEL, transição para o Mercado Livre de Energia, sistemas BESS e projetos solares industriais.',
  alternates: {
    canonical: `${SITE_URL}/blog`,
  },
  openGraph: {
    title: 'Blog & Artigos Técnicos | ElectROM Engenharia',
    description: 'Análises técnicas de engenharia elétrica, regulação ANEEL, transição para o Mercado Livre de Energia, sistemas BESS e projetos solares industriais.',
    url: `${SITE_URL}/blog`,
    siteName: 'ElectROM Engenharia',
    locale: 'pt_BR',
    type: 'website',
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
