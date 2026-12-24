import { Metadata } from 'next';
import { DEFAULT_OG_IMAGE, SITE_URL } from '@/data/site';

export const metadata: Metadata = {
  title: 'Cases de Sucesso & Obras Realizadas',
  description: 'Portfólio de projetos executados pela ElectROM: Usina Solar Smart Fit (145 kWp), Cabine de Pintura EMBRAER, Eficiência Térmica Cargill e obras em média tensão.',
  alternates: {
    canonical: `${SITE_URL}/cases`,
  },
  keywords: [
    'cases usina solar comercial',
    'obras cabine primária',
    'projeto elétrico industrial case',
    'Smart Fit solar Embu Guaçu',
    'cabine de pintura EMBRAER',
    'Cargill eficiência energética'
  ],
  openGraph: {
    title: 'Cases de Sucesso & Obras Realizadas | ElectROM Engenharia',
    description: 'Portfólio de projetos executados pela ElectROM: Usina Solar Smart Fit (145 kWp), Cabine de Pintura EMBRAER, Eficiência Térmica Cargill e obras em média tensão.',
    url: `${SITE_URL}/cases`,
    siteName: 'ElectROM Engenharia',
    locale: 'pt_BR',
    type: 'website',
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function CasesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
