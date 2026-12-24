import { Metadata } from 'next';
import { SITE_URL } from '@/data/site';

export const metadata: Metadata = {
  title: 'Termos de Uso & Políticas de Privacidade',
  description: 'Conformidade legal e diretrizes de LGPD. Conheça as políticas de tratamento de dados e proteção à privacidade da ElectROM Engenharia.',
  alternates: {
    canonical: `${SITE_URL}/legal`,
  },
};

export default function LegalLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
