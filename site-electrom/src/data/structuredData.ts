import { companyData } from './company';
import { DEFAULT_OG_IMAGE, SITE_URL, absoluteUrl } from './site';
import { getAllSolutions } from './solutions';

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const LOGO_URL = absoluteUrl('/ElectROM - Horizontal.png');

const estadosAtendidos = [
  'São Paulo',
  'Minas Gerais',
  'Rio de Janeiro',
  'Paraná',
  'Santa Catarina',
  'Rio Grande do Sul',
  'Goiás',
  'Mato Grosso',
  'Bahia',
];

/**
 * A empresa é descrita uma única vez, aqui. As demais páginas apontam para ela por `@id`.
 * Razão social e CNPJ ficam de fora até a empresa confirmar os dados: já houve confusão com
 * uma empresa homônima de outro estado (ver AGENTS.md, seção 3).
 */
const organization = {
  '@type': ['Organization', 'ElectricalContractor'],
  '@id': ORGANIZATION_ID,
  name: companyData.name,
  alternateName: ['ElectROM', 'Electrom Engenharia'],
  description:
    'Empresa de engenharia elétrica de São Paulo (SP), fundada em 1996. Projeta e executa cabines primárias, instalações de média e baixa tensão, usinas solares, laudos de SPDA e NR-10, e presta consultoria em energia para empresas.',
  url: SITE_URL,
  logo: LOGO_URL,
  image: absoluteUrl(DEFAULT_OG_IMAGE.url),
  foundingDate: '1996-03',
  founder: {
    '@type': 'Person',
    name: 'Rubens O. de Mattos',
    jobTitle: 'Engenheiro, fundador e diretor técnico',
  },
  telephone: '+55-11-99962-0930',
  email: 'comercial@electrom.eng.br',
  priceRange: '$$$',
  address: {
    '@type': 'PostalAddress',
    addressLocality: companyData.address.city,
    addressRegion: companyData.address.state,
    addressCountry: 'BR',
  },
  areaServed: [
    { '@type': 'Country', name: 'Brasil' },
    ...estadosAtendidos.map((name) => ({ '@type': 'State', name })),
  ],
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '08:00',
      closes: '18:00',
    },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '09:00', closes: '13:00' },
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+55-11-99962-0930',
    contactType: 'sales',
    email: 'comercial@electrom.eng.br',
    areaServed: 'BR',
    availableLanguage: 'pt-BR',
  },
  sameAs: ['https://linkedin.com/company/electrom-engenharia', 'https://www.instagram.com/electromeng/'],
  knowsAbout: [
    'Cabine primária',
    'Subestação de média tensão',
    'SPDA e NBR 5419',
    'Prontuário das instalações elétricas NR-10',
    'Energia solar fotovoltaica',
    'Mercado Livre de Energia',
    'Demanda contratada e energia reativa',
    'Eficiência energética industrial',
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Soluções em Engenharia de Energias',
    itemListElement: getAllSolutions().map((solution) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: solution.title,
        url: `${SITE_URL}/solucoes/${solution.slug}`,
      },
    })),
  },
};

const website = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: SITE_URL,
  name: companyData.name,
  alternateName: 'ElectROM',
  publisher: { '@id': ORGANIZATION_ID },
  inLanguage: 'pt-BR',
};

/** Grafo presente em todas as páginas, a partir do layout raiz. */
export const siteJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [website, organization],
};
