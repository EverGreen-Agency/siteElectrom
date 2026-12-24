import { Metadata } from 'next';
import { DEFAULT_OG_IMAGE, SITE_URL } from '@/data/site';
import { ORGANIZATION_ID } from '@/data/structuredData';

export const metadata: Metadata = {
  title: 'Contato e orçamento',
  description: 'Solicite um diagnóstico técnico ou proposta personalizada com nossos engenheiros especialistas em Cabines Primárias, Usinas Solares, BESS e Mercado Livre de Energia.',
  alternates: {
    canonical: `${SITE_URL}/contato`,
  },
  keywords: [
    'contato engenharia elétrica',
    'orçamento cabine primária',
    'orçamento usina solar industrial',
    'consultoria mercado livre energia contato',
    'telefone ElectROM engenharia'
  ],
  openGraph: {
    title: 'Fale com a Engenharia | Orçamentos e Consultoria Técnica',
    description: 'Solicite um diagnóstico técnico ou proposta personalizada com nossos engenheiros especialistas em Cabines Primárias, Usinas Solares, BESS e Mercado Livre de Energia.',
    url: `${SITE_URL}/contato`,
    siteName: 'ElectROM Engenharia',
    locale: 'pt_BR',
    type: 'website',
    images: [DEFAULT_OG_IMAGE],
  },
};

const contactJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  '@id': `${SITE_URL}/contato#contactpage`,
  url: `${SITE_URL}/contato`,
  name: 'Fale com a Engenharia | ElectROM Engenharia',
  description: 'Canal oficial para orçamentos técnicos, projetos elétricos industriais e consultoria energética com engenheiros credenciados pelo CREA.',
  mainEntity: { '@id': ORGANIZATION_ID },
};

export default function ContatoLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />
      {children}
    </>
  );
}
