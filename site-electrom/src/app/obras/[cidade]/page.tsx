import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { 
  FaMapMarkerAlt, 
  FaArrowLeft, 
  FaArrowRight, 
  FaSolarPanel, 
  FaBolt, 
  FaIndustry, 
  FaWrench, 
  FaCheckCircle, 
  FaWhatsapp, 
  FaBuilding 
} from 'react-icons/fa';
import { 
  getTopCitiesForPSEO, 
  getCityBySlug, 
  getAllCitiesWithWorks 
} from '../../../data/locationWorks';
import { companyData } from '../../../data/companyData';

interface PageProps {
  params: Promise<{
    cidade: string;
  }>;
}

export const dynamicParams = true;

export async function generateStaticParams() {
  const topCities = getTopCitiesForPSEO(50);
  return topCities.map((city) => ({
    cidade: city.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { cidade } = await params;
  const cityData = getCityBySlug(cidade);

  if (!cityData) {
    return {
      title: 'Obras de Engenharia | ElectROM',
      description: 'Projetos e obras de engenharia elétrica e infraestrutura pelo Brasil.',
    };
  }

  const title = `Engenharia Elétrica e Energia Solar em ${cityData.city} - ${cityData.state} | ElectROM`;
  const description = `Projetos de engenharia elétrica, usinas solares fotovoltaicas, subestações e infraestrutura industrial em ${cityData.city} (${cityData.state}). Mais de ${cityData.totalWorks} obras e projetos homologados.`;

  return {
    title,
    description,
    alternates: {
      canonical: `https://electrom.eng.br/obras/${cityData.slug}`,
    },
    openGraph: {
      title,
      description,
      url: `https://electrom.eng.br/obras/${cityData.slug}`,
      siteName: 'ElectROM Engenharia',
      locale: 'pt_BR',
      type: 'website',
    },
  };
}

export default async function CityWorkPage({ params }: PageProps) {
  const { cidade } = await params;
  const cityData = getCityBySlug(cidade);

  if (!cityData) {
    notFound();
  }

  const allCities = getAllCitiesWithWorks();
  const nearbyCities = allCities
    .filter((c) => c.slug !== cityData.slug && (c.state === cityData.state || c.totalWorks >= 5))
    .slice(0, 8);

  const whatsappText = `Olá! Gostaria de consultar sobre projetos de engenharia elétrica e solar para a região de ${cityData.city} - ${cityData.state}.`;
  const whatsappUrl = `https://wa.me/${companyData.whatsappNumber}?text=${encodeURIComponent(whatsappText)}`;

  const localBusinessJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: `ElectROM Engenharia - ${cityData.city}`,
    description: `Engenharia elétrica, solar fotovoltaica e infraestrutura de média e baixa tensão em ${cityData.city} - ${cityData.state}.`,
    url: `https://electrom.eng.br/obras/${cityData.slug}`,
    telephone: companyData.phone,
    email: companyData.email,
    areaServed: {
      '@type': 'City',
      name: cityData.city,
      addressRegion: cityData.state,
      addressCountry: 'BR',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: cityData.coords[0],
      longitude: cityData.coords[1],
    },
    knowsAbout: [
      'Energia Solar Fotovoltaica',
      'Cabines Primárias e Subestações',
      'Eficiência Energética Industrial',
      'Mercado Livre de Energia',
      'Gerenciamento de Obras Turnkey',
    ],
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Início',
        item: 'https://electrom.eng.br',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Obras Regionais',
        item: 'https://electrom.eng.br/#presenca',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: `${cityData.city} (${cityData.state})`,
        item: `https://electrom.eng.br/obras/${cityData.slug}`,
      },
    ],
  };

  const categories = [
    {
      name: 'Energia Solar',
      count: cityData.categories?.Solar || 0,
      icon: <FaSolarPanel className="text-brand-gold text-xl" />,
    },
    {
      name: 'Instalações Elétricas',
      count: cityData.categories?.Elétrica || 0,
      icon: <FaBolt className="text-brand-cyan text-xl" />,
    },
    {
      name: 'Caldeiraria & Tanques',
      count: cityData.categories?.Caldeiraria || 0,
      icon: <FaIndustry className="text-[#10B981] text-xl" />,
    },
    {
      name: 'Gerenciamento de Obras',
      count: cityData.categories?.['Gerenciamento de Obras'] || 0,
      icon: <FaWrench className="text-brand-blue text-xl" />,
    },
  ];

  return (
    <div className="min-h-screen bg-brand-petrol text-white relative overflow-hidden pb-24">
      {/* Schemas JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Blueprint & Aura Glow */}
      <div className="absolute inset-0 blueprint-bg opacity-15 pointer-events-none" />
      <div className="absolute top-[8%] left-[-10%] w-[55vw] h-[55vw] rounded-full mix-blend-screen filter blur-[150px] opacity-10 bg-brand-cyan pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[45vw] h-[45vw] rounded-full mix-blend-screen filter blur-[160px] opacity-10 bg-brand-blue pointer-events-none" />

      {/* Header Container */}
      <header className="relative z-10 pt-16 pb-12 border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6 md:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-mono text-gray-400 hover:text-brand-blue transition-colors group"
            >
              <FaArrowLeft className="text-[10px] group-hover:-translate-x-1 transition-transform" />
              <span>Voltar ao Início</span>
            </Link>

            <nav className="flex items-center gap-2 text-[11px] font-mono text-gray-400">
              <Link href="/" className="hover:text-white transition-colors">Início</Link>
              <span>/</span>
              <span>Obras</span>
              <span>/</span>
              <span className="text-brand-cyan">{cityData.city} - {cityData.state}</span>
            </nav>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 w-fit mb-6">
            <FaMapMarkerAlt className="text-brand-cyan text-xs" />
            <span className="text-[10px] font-mono tracking-widest uppercase text-brand-cyan font-bold">
              POLO INDUSTRIAL // {cityData.city.toUpperCase()} - {cityData.state}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-6">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-extrabold tracking-tight text-white leading-tight">
                Engenharia de Energias em{' '}
                <span className="bg-gradient-to-r from-brand-blue via-brand-cyan to-white bg-clip-text text-transparent">
                  {cityData.city}
                </span>
              </h1>

              <p className="text-base sm:text-lg text-gray-300 font-light leading-relaxed max-w-3xl border-l-2 border-brand-cyan pl-4 py-1">
                Com um histórico técnico consolidado de{' '}
                <strong className="text-white font-semibold">{cityData.totalWorks} {cityData.totalWorks === 1 ? 'projeto homologado' : 'projetos e obras homologadas'}</strong>{' '}
                na região de {cityData.city} ({cityData.state}), a ElectROM Engenharia entrega soluções turnkey de média e baixa tensão, subestações, energia solar e eficiência energética com rigor regulatório pleno e ART do CREA.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-4">
                <Link
                  href="/contato"
                  className="px-6 py-3.5 rounded-xl bg-brand-blue text-brand-petrol font-bold font-mono text-xs uppercase tracking-wider shadow-lg hover:shadow-brand-blue/20 hover:brightness-110 transition-all flex items-center gap-2"
                >
                  <span>Solicitar Diagnóstico em {cityData.city}</span>
                  <FaArrowRight className="text-xs" />
                </Link>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3.5 rounded-xl bg-white/5 border border-white/10 hover:border-[#25D366]/40 text-[#25D366] font-mono text-xs uppercase tracking-wider flex items-center gap-2 transition-all hover:bg-[#25D366]/10"
                >
                  <FaWhatsapp className="text-base" />
                  <span>WhatsApp Técnico</span>
                </a>
              </div>
            </div>

            {/* Quick Metrics Card */}
            <div className="lg:col-span-4 glass-card p-6 rounded-2xl border-white/10 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-white/5">
                <span className="text-xs font-mono text-gray-400 uppercase tracking-wider">Volume Regional</span>
                <span className="text-2xl font-bold font-mono text-brand-cyan">{cityData.totalWorks}</span>
              </div>

              <div className="space-y-3">
                <span className="text-[11px] font-mono text-gray-400 uppercase tracking-wider block">Distribuição por Categoria</span>
                <div className="grid grid-cols-2 gap-2">
                  {categories.map((cat, idx) => (
                    <div key={idx} className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5 flex items-center gap-2">
                      {cat.icon}
                      <div>
                        <span className="text-[10px] text-gray-400 block truncate">{cat.name}</span>
                        <span className="text-xs font-bold text-white font-mono">{cat.count}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-3 bg-brand-blue/10 border border-brand-blue/20 rounded-xl text-xs text-brand-blue font-mono">
                ✓ Cobertura técnica integral com atendimento presencial de engenharia.
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Obras Notáveis Registradas */}
      {cityData.notableWorks && cityData.notableWorks.length > 0 && (
        <section className="max-w-6xl mx-auto px-6 md:px-8 py-16 relative z-10">
          <div className="space-y-2 mb-10">
            <span className="text-[10px] font-mono tracking-widest text-brand-cyan uppercase font-bold flex items-center gap-1.5">
              <FaBuilding /> Acervo Técnico Comprovado
            </span>
            <h2 className="text-2xl md:text-3xl font-display font-bold text-white">
              Obras e Clientes Atendidos em {cityData.city}
            </h2>
            <p className="text-sm text-gray-400 font-light max-w-2xl">
              Projetos reais com comprovação de entrega técnica, montagem e documentação aprovada.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cityData.notableWorks.map((work, idx) => (
              <div
                key={idx}
                className="glass-card rounded-2xl p-6 border-white/5 hover:border-white/10 transition-all flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-mono text-brand-cyan uppercase">
                      {work.category}
                    </span>
                    <span className="text-[10px] font-mono text-gray-500">#{idx + 1}</span>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-white font-display leading-snug">
                      {work.client}
                    </h3>
                    <span className="text-xs text-brand-blue font-mono font-medium block mt-0.5">
                      {work.project}
                    </span>
                  </div>

                  <p className="text-xs text-gray-300 font-light leading-relaxed border-t border-white/5 pt-3">
                    {work.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/5 flex items-center gap-2 text-[10px] font-mono text-[#10B981]">
                  <FaCheckCircle className="text-xs" />
                  <span>Obra Concluída &amp; Homologada</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Soluções Disponíveis para a Cidade */}
      <section className="max-w-6xl mx-auto px-6 md:px-8 py-12 relative z-10 border-t border-white/5">
        <div className="space-y-2 mb-8 text-center max-w-2xl mx-auto">
          <span className="text-[10px] font-mono tracking-widest text-brand-blue uppercase font-bold">
            Escopos Disponíveis
          </span>
          <h2 className="text-2xl md:text-3xl font-display font-bold text-white">
            Soluções de Engenharia para Empresas de {cityData.city}
          </h2>
          <p className="text-xs sm:text-sm text-gray-400 font-light">
            Desenvolvemos projetos Turnkey desde a viabilidade até o comissionamento final.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <Link
            href="/solucoes/energias-renovaveis"
            className="glass-card p-6 rounded-2xl border-white/5 hover:border-brand-cyan/30 transition-all group space-y-3"
          >
            <div className="p-3 rounded-xl bg-white/5 border border-white/10 w-fit text-brand-gold">
              <FaSolarPanel className="text-2xl" />
            </div>
            <h3 className="text-base font-bold text-white group-hover:text-brand-cyan transition-colors">
              Usinas Solares Fotovoltaicas
            </h3>
            <p className="text-xs text-gray-400 font-light leading-relaxed">
              Autonomia energética e redução de até 95% na fatura com usinas em solo ou cobertura.
            </p>
            <span className="text-xs font-mono text-brand-cyan flex items-center gap-1 group-hover:translate-x-1 transition-transform">
              Ver Detalhes da Solução →
            </span>
          </Link>

          <Link
            href="/solucoes/media-e-baixa-tensao"
            className="glass-card p-6 rounded-2xl border-white/5 hover:border-brand-cyan/30 transition-all group space-y-3"
          >
            <div className="p-3 rounded-xl bg-white/5 border border-white/10 w-fit text-brand-cyan">
              <FaBolt className="text-2xl" />
            </div>
            <h3 className="text-base font-bold text-white group-hover:text-brand-cyan transition-colors">
              Cabines Primárias &amp; Média Tensão
            </h3>
            <p className="text-xs text-gray-400 font-light leading-relaxed">
              Subestações homologadas junto à distribuidora, laudos SPDA NBR 5419 e NR-10.
            </p>
            <span className="text-xs font-mono text-brand-cyan flex items-center gap-1 group-hover:translate-x-1 transition-transform">
              Ver Detalhes da Solução →
            </span>
          </Link>

          <Link
            href="/solucoes/consultoria-de-energia"
            className="glass-card p-6 rounded-2xl border-white/5 hover:border-brand-cyan/30 transition-all group space-y-3"
          >
            <div className="p-3 rounded-xl bg-white/5 border border-white/10 w-fit text-brand-blue">
              <FaBuilding className="text-2xl" />
            </div>
            <h3 className="text-base font-bold text-white group-hover:text-brand-cyan transition-colors">
              Mercado Livre de Energia (ACL)
            </h3>
            <p className="text-xs text-gray-400 font-light leading-relaxed">
              Migração completa sem CAPEX de usina, reduzindo tarifas em até 35% imediatamente.
            </p>
            <span className="text-xs font-mono text-brand-cyan flex items-center gap-1 group-hover:translate-x-1 transition-transform">
              Ver Detalhes da Solução →
            </span>
          </Link>
        </div>
      </section>

      {/* Outras Cidades Atendidas */}
      {nearbyCities.length > 0 && (
        <section className="max-w-6xl mx-auto px-6 md:px-8 py-10 relative z-10 border-t border-white/5">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
            <span className="text-xs font-mono uppercase tracking-widest text-gray-400 font-bold">
              Outros Polos com Obras Concluídas:
            </span>
            <Link href="/" className="text-xs font-mono text-brand-blue hover:text-white uppercase transition-colors">
              Ver Mapa Geral →
            </Link>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {nearbyCities.map((nc) => (
              <Link
                key={nc.slug}
                href={`/obras/${nc.slug}`}
                className="px-3.5 py-2 rounded-xl bg-white/[0.03] border border-white/5 hover:border-brand-cyan/40 hover:bg-white/[0.06] text-xs font-mono text-gray-300 hover:text-white transition-all flex items-center gap-2"
              >
                <FaMapMarkerAlt className="text-brand-cyan text-[10px]" />
                <span>{nc.city} ({nc.totalWorks})</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Conversion Banner */}
      <section className="max-w-4xl mx-auto px-6 relative z-10 pt-8">
        <div className="glass-card rounded-3xl p-8 lg:p-12 text-center border-white/10 relative overflow-hidden bg-gradient-to-r from-brand-blue/10 via-transparent to-brand-cyan/10">
          <div className="space-y-6">
            <h3 className="text-2xl md:text-3xl font-display font-bold text-white">
              Sua empresa opera em {cityData.city} ou região?
            </h3>
            <p className="text-gray-300 text-sm font-light leading-relaxed max-w-xl mx-auto">
              Nossa equipe técnica analisa suas contas de energia e demandas de infraestrutura para estruturar um diagnóstico detalhado sem compromisso.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
              <Link
                href="/contato"
                className="px-8 py-3.5 rounded-xl bg-brand-blue text-brand-petrol font-bold font-mono text-xs uppercase tracking-wider hover:brightness-110 shadow-lg shadow-brand-blue/20 transition-all text-center"
              >
                Solicitar Diagnóstico Regional
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3.5 rounded-xl border border-white/10 hover:border-[#25D366]/40 text-white font-mono text-xs uppercase tracking-wider glass-card hover:bg-[#25D366]/10 transition-all flex items-center justify-center gap-2"
              >
                <FaWhatsapp className="text-[#25D366] text-base" />
                <span>WhatsApp com Engenheiro</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
