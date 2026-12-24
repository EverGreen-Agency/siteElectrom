import { Metadata } from 'next';
import { DEFAULT_OG_IMAGE, SITE_URL } from '@/data/site';

export const metadata: Metadata = {
  title: { absolute: 'Sobre a ElectROM: 30 anos de engenharia elétrica' },
  description: 'Conheça o legado de 30 anos da ElectROM Engenharia (fundada em 1996), equipe técnica credenciada pelo CREA-SP, rigor normativo e mais de 550 projetos entregues.',
  alternates: {
    canonical: `${SITE_URL}/sobre`,
  },
  keywords: [
    'sobre ElectROM engenharia',
    'história ElectROM',
    'empresa de engenharia elétrica São Paulo',
    'engenheiro eletricista CREA SP',
    '30 anos engenharia de energias'
  ],
  openGraph: {
    title: 'Sobre a ElectROM | 30 Anos de Engenharia de Energias',
    description: 'Conheça o legado de 30 anos da ElectROM Engenharia (fundada em 1996), equipe técnica credenciada pelo CREA-SP, rigor normativo e mais de 550 projetos entregues.',
    url: `${SITE_URL}/sobre`,
    siteName: 'ElectROM Engenharia',
    locale: 'pt_BR',
    type: 'website',
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function SobreLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
