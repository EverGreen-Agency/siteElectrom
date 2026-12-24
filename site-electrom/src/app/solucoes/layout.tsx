import { Metadata } from 'next';
import { DEFAULT_OG_IMAGE, SITE_URL } from '@/data/site';

export const metadata: Metadata = {
  title: { absolute: 'Serviços de engenharia elétrica para empresas | ElectROM' },
  description: 'Projetos e montagem de Cabines Primárias, Usinas Solares Industriais, Migração para Mercado Livre de Energia (ACL), BESS e Eficiência Energética Industrial.',
  alternates: {
    canonical: `${SITE_URL}/solucoes`,
  },
  keywords: [
    'cabine primária média tensão',
    'usina solar industrial',
    'mercado livre de energia ACL',
    'baterias BESS indústria',
    'eficiência energética industrial',
    'laudo SPDA NBR 5419',
    'engenharia elétrica São Paulo'
  ],
  openGraph: {
    title: 'Soluções em Engenharia de Energias & Média Tensão | ElectROM Engenharia',
    description: 'Projetos e montagem de Cabines Primárias, Usinas Solares Industriais, Migração para Mercado Livre de Energia (ACL), BESS e Eficiência Energética Industrial.',
    url: `${SITE_URL}/solucoes`,
    siteName: 'ElectROM Engenharia',
    locale: 'pt_BR',
    type: 'website',
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function SolucoesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
