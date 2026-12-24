import { Metadata } from 'next';
import { DEFAULT_OG_IMAGE, SITE_URL } from '@/data/site';

export const metadata: Metadata = {
  title: { absolute: 'Sustentabilidade e descarbonização na indústria | ElectROM' },
  description: 'Descarbonização industrial, alinhamento aos ODS 7, 9 e 12 da ONU, mais de 38.000 toneladas de CO₂ neutralizadas e transição energética com retorno econômico comprovado.',
  alternates: {
    canonical: `${SITE_URL}/sustentabilidade`,
  },
  keywords: [
    'sustentabilidade industrial ESG',
    'descarbonização empresas',
    'créditos de carbono energia renovável',
    'ODS 7 energia limpa acessível',
    'relatório sustentabilidade ElectROM'
  ],
  openGraph: {
    title: 'Sustentabilidade Corporativa, ESG & Descarbonização | ElectROM Engenharia',
    description: 'Descarbonização industrial, alinhamento aos ODS 7, 9 e 12 da ONU, mais de 38.000 toneladas de CO₂ neutralizadas e transição energética com retorno econômico comprovado.',
    url: `${SITE_URL}/sustentabilidade`,
    siteName: 'ElectROM Engenharia',
    locale: 'pt_BR',
    type: 'website',
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function SustentabilidadeLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
