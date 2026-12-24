import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { 
  FaArrowLeft, 
  FaArrowRight, 
  FaCheckCircle, 
  FaSolarPanel, 
  FaBolt, 
  FaLightbulb, 
  FaChartLine, 
  FaWrench, 
  FaShieldAlt, 
  FaFileContract, 
  FaWhatsapp, 
  FaAward 
} from 'react-icons/fa';
import { getAllSolutions, getSolutionById } from '../../../data/solutions';
import { casesData } from '../../../data/cases';
import { companyData } from '../../../data/companyData';

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

function getSolutionIcon(iconName: string) {
  switch (iconName) {
    case 'FaSolarPanel':
      return <FaSolarPanel className="text-4xl text-brand-gold" />;
    case 'FaLightbulb':
      return <FaLightbulb className="text-4xl text-[#10B981]" />;
    case 'FaChartLine':
      return <FaChartLine className="text-4xl text-brand-blue" />;
    case 'FaBolt':
      return <FaBolt className="text-4xl text-brand-cyan" />;
    case 'FaWrench':
      return <FaWrench className="text-4xl text-brand-blue" />;
    default:
      return <FaBolt className="text-4xl text-brand-cyan" />;
  }
}

export async function generateStaticParams() {
  const solutions = getAllSolutions();
  return solutions.map((s) => ({
    slug: s.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const solution = getSolutionById(slug);

  if (!solution) {
    return {
      title: 'Solução de Engenharia | ElectROM',
      description: 'Soluções avançadas em engenharia elétrica e energia solar.',
    };
  }

  return {
    title: `${solution.title} | Engenharia de Alta Performance | ElectROM`,
    description: solution.description,
    alternates: {
      canonical: `https://electrom.eng.br/solucoes/${solution.slug}`,
    },
    openGraph: {
      title: `${solution.title} | ElectROM Engenharia`,
      description: solution.description,
      url: `https://electrom.eng.br/solucoes/${solution.slug}`,
      siteName: 'ElectROM Engenharia',
      locale: 'pt_BR',
      type: 'website',
      images: [
        {
          url: 'https://electrom.eng.br/obras/Paineis-recortada.png',
          width: 1200,
          height: 630,
          alt: solution.title,
        },
      ],
    },
  };
}

export default async function SolutionDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const solution = getSolutionById(slug);

  if (!solution) {
    notFound();
  }

  // Identificar cases relacionados com a solução
  const relatedCases = casesData.filter((c) => {
    if (solution.slug === 'energias-renovaveis') {
      return c.category.toLowerCase().includes('renováveis') || c.category.toLowerCase().includes('solar');
    }
    if (solution.slug === 'gerenciamento-de-obras') {
      return c.category.toLowerCase().includes('obras');
    }
    if (solution.slug === 'engenharia-de-energias') {
      return c.category.toLowerCase().includes('engenharia') || c.category.toLowerCase().includes('eficiência');
    }
    if (solution.slug === 'media-e-baixa-tensao') {
      return c.category.toLowerCase().includes('tensão') || c.category.toLowerCase().includes('elétrica');
    }
    return true;
  }).slice(0, 2);

  const whatsappText = `Olá! Gostaria de consultar a engenharia da ElectROM sobre a solução de ${solution.title}.`;
  const whatsappUrl = `https://wa.me/${companyData.whatsappNumber}?text=${encodeURIComponent(whatsappText)}`;

  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: solution.title,
    serviceType: solution.headline,
    description: solution.description,
    provider: {
      '@type': 'Organization',
      name: 'ElectROM Engenharia',
      url: 'https://electrom.eng.br',
      logo: 'https://electrom.eng.br/ElectROM%20-%20Horizontal.png',
      telephone: companyData.phone,
      email: companyData.email,
    },
    areaServed: {
      '@type': 'Country',
      name: 'Brasil',
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Escopo Técnico',
      itemListElement: solution.detalhes.map((item, index) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: item,
        },
        position: index + 1,
      })),
    },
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
        name: 'Soluções',
        item: 'https://electrom.eng.br/solucoes',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: solution.title,
        item: `https://electrom.eng.br/solucoes/${solution.slug}`,
      },
    ],
  };

  return (
    <div className="min-h-screen bg-brand-petrol text-white relative overflow-hidden pb-24">
      {/* Schemas JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Background blueprint details */}
      <div className="absolute inset-0 blueprint-bg opacity-15 pointer-events-none" />
      <div className="absolute top-[8%] left-[-10%] w-[55vw] h-[55vw] rounded-full mix-blend-screen filter blur-[150px] opacity-10 bg-brand-blue pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[45vw] h-[45vw] rounded-full mix-blend-screen filter blur-[160px] opacity-10 bg-brand-cyan pointer-events-none" />

      {/* Header & Breadcrumb */}
      <header className="relative z-10 pt-16 pb-12 border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6 md:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <Link
              href="/solucoes"
              className="inline-flex items-center gap-2 text-xs font-mono text-gray-400 hover:text-brand-blue transition-colors group"
            >
              <FaArrowLeft className="text-[10px] group-hover:-translate-x-1 transition-transform" />
              <span>Voltar ao Catálogo</span>
            </Link>

            <nav className="flex items-center gap-2 text-[11px] font-mono text-gray-400">
              <Link href="/" className="hover:text-white transition-colors">Início</Link>
              <span>/</span>
              <Link href="/solucoes" className="hover:text-white transition-colors">Soluções</Link>
              <span>/</span>
              <span className="text-brand-cyan">{solution.title}</span>
            </nav>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 w-fit mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan shadow-[0_0_8px_#00F0FF]" />
            <span className="text-[10px] font-mono tracking-widest uppercase text-brand-cyan font-bold">
              {solution.badge}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-6">
              <h1 className="text-4xl md:text-6xl font-display font-extrabold tracking-tight text-white leading-tight">
                {solution.title}
              </h1>

              <p className="text-lg md:text-xl text-brand-blue font-light leading-relaxed border-l-2 border-brand-blue/60 pl-4 py-1">
                {solution.headline}
              </p>

              <p className="text-base text-gray-300 font-light leading-relaxed max-w-3xl">
                {solution.description}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-4">
                <Link
                  href="/contato"
                  className="px-6 py-3.5 rounded-xl bg-brand-blue text-brand-petrol font-bold font-mono text-xs uppercase tracking-wider shadow-lg hover:shadow-brand-blue/20 hover:brightness-110 transition-all flex items-center gap-2"
                >
                  <span>Solicitar Diagnóstico Técnico</span>
                  <FaArrowRight className="text-xs" />
                </Link>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3.5 rounded-xl bg-white/5 border border-white/10 hover:border-[#25D366]/40 text-[#25D366] font-mono text-xs uppercase tracking-wider flex items-center gap-2 transition-all hover:bg-[#25D366]/10"
                >
                  <FaWhatsapp className="text-base" />
                  <span>WhatsApp Direto</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-4 glass-card p-6 rounded-2xl border-white/10 space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                  {getSolutionIcon(solution.iconName)}
                </div>
                <div>
                  <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block">Impacto Principal</span>
                  <span className="text-sm font-bold text-white">Engenharia Homologada</span>
                </div>
              </div>

              <div className="p-4 bg-brand-cyan/5 border border-brand-cyan/20 rounded-xl space-y-1">
                <div className="text-[10px] font-mono uppercase tracking-wider text-brand-cyan font-bold">Retorno &amp; Eficiência</div>
                <p className="text-xs text-gray-300 font-light leading-relaxed">
                  {solution.beneficioChave}
                </p>
              </div>

              {solution.normas && solution.normas.length > 0 && (
                <div className="pt-2 border-t border-white/5 space-y-2">
                  <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest block flex items-center gap-1.5">
                    <FaFileContract className="text-brand-blue" /> Normas &amp; Conformidade:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {solution.normas.map((norma, idx) => (
                      <span key={idx} className="px-2.5 py-1 rounded bg-white/5 border border-white/5 text-[10px] font-mono text-gray-300">
                        {norma}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Details */}
      <section className="max-w-6xl mx-auto px-6 md:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Detailed Engineering Points */}
          <div className="lg:col-span-8 space-y-10">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-brand-cyan font-mono text-xs uppercase tracking-widest font-bold">
                <FaShieldAlt />
                Escopo de Engenharia e Especificações
              </div>
              <h2 className="text-2xl md:text-3xl font-display font-bold text-white">
                O que contemplamos nesta solução
              </h2>
              <p className="text-gray-400 text-sm font-light leading-relaxed">
                {solution.subtitulo}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {solution.detalhes.map((item, idx) => (
                <div key={idx} className="glass-card p-5 rounded-2xl border-white/5 flex items-start gap-4 hover:border-white/10 transition-colors">
                  <div className="p-2 bg-brand-blue/10 border border-brand-blue/20 rounded-xl text-brand-blue flex-shrink-0 mt-0.5">
                    <FaCheckCircle className="text-base" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-brand-cyan uppercase tracking-wider block font-semibold mb-1">
                      Item // 0{idx + 1}
                    </span>
                    <p className="text-sm text-gray-200 font-light leading-relaxed">
                      {item}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Checklist de Entregáveis */}
            <div className="glass-card p-6 sm:p-8 rounded-2xl border-white/5 space-y-4">
              <h3 className="text-lg font-display font-bold text-white flex items-center gap-2">
                <FaAward className="text-brand-gold text-lg" />
                Diferenciais da Metodologia ElectROM
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {solution.bullets.map((bullet, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 text-xs text-gray-300 font-mono bg-white/[0.02] p-3 rounded-lg border border-white/5">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan flex-shrink-0" />
                    <span>{bullet}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar: Related Cases & Direct CTA */}
          <div className="lg:col-span-4 space-y-8">
            {/* Technical Evaluation CTA Card */}
            <div className="glass-card rounded-2xl p-6 border border-brand-cyan/20 bg-gradient-to-b from-brand-dark/95 to-brand-petrol text-center space-y-4 shadow-xl">
              <div className="w-12 h-12 rounded-xl bg-brand-cyan/10 border border-brand-cyan/30 text-brand-cyan flex items-center justify-center mx-auto text-xl">
                <FaBolt />
              </div>
              <div className="space-y-1">
                <h4 className="text-lg font-display font-bold text-white">Diagnóstico Preliminar</h4>
                <p className="text-xs text-gray-400 font-light leading-relaxed">
                  Envie sua fatura ou memorial técnico. Nossos engenheiros calculam a viabilidade gratuitamente.
                </p>
              </div>
              <div className="space-y-2 pt-2">
                <Link
                  href="/contato"
                  className="w-full py-3 rounded-xl bg-brand-cyan text-brand-petrol font-bold font-mono text-xs uppercase tracking-wider block hover:brightness-110 transition-all shadow-md shadow-brand-cyan/20 text-center"
                >
                  Solicitar Diagnóstico
                </Link>
                <a
                  href={`tel:${companyData.whatsappNumber}`}
                  className="w-full py-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-300 font-mono text-xs uppercase tracking-wider block hover:bg-white/10 transition-all text-center"
                >
                  {companyData.phone}
                </a>
              </div>
            </div>

            {/* Related Cases Section */}
            {relatedCases.length > 0 && (
              <div className="glass-card rounded-2xl p-6 border-white/5 space-y-4">
                <div className="text-xs font-mono uppercase tracking-widest text-brand-blue font-bold pb-2 border-b border-white/5">
                  Projetos Realizados
                </div>
                <div className="space-y-4">
                  {relatedCases.map((rc) => (
                    <div key={rc.id} className="space-y-2 p-3 rounded-xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-colors">
                      <Link href={`/cases/${rc.slug}`} className="block relative h-28 w-full rounded-lg overflow-hidden bg-brand-dark group">
                        <Image
                          src={rc.coverImage}
                          alt={rc.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </Link>
                      <div>
                        <span className="text-[10px] font-mono text-brand-cyan uppercase font-semibold block">{rc.location}</span>
                        <h5 className="text-xs font-bold text-white leading-tight">
                          <Link href={`/cases/${rc.slug}`} className="hover:text-brand-blue transition-colors">
                            {rc.title}
                          </Link>
                        </h5>
                      </div>
                      <Link
                        href={`/cases/${rc.slug}`}
                        className="inline-flex items-center gap-1 text-[11px] font-mono text-brand-blue hover:text-white uppercase transition-colors pt-1"
                      >
                        <span>Ver Estudo Completo</span>
                        <FaArrowRight className="text-[9px]" />
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Bottom Conversion Section */}
      <section className="max-w-5xl mx-auto px-6 relative z-10 pt-8">
        <div className="glass-card rounded-3xl p-8 lg:p-12 text-center border-white/10 relative overflow-hidden bg-gradient-to-r from-brand-blue/10 via-transparent to-brand-cyan/10">
          <div className="max-w-2xl mx-auto space-y-6">
            <h3 className="text-2xl md:text-3xl font-display font-bold text-white">
              Pronto para implementar {solution.title} na sua empresa?
            </h3>
            <p className="text-gray-300 text-sm font-light leading-relaxed">
              Receba um estudo de viabilidade técnica e financeira realizado por engenheiros especializados, com garantia de ART e conformidade securitária plena.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
              <Link
                href="/contato"
                className="px-8 py-3.5 rounded-xl bg-brand-blue text-brand-petrol font-bold font-mono text-xs uppercase tracking-wider hover:brightness-110 shadow-lg shadow-brand-blue/20 transition-all text-center"
              >
                Falar com a Engenharia
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3.5 rounded-xl border border-white/10 hover:border-[#25D366]/40 text-white font-mono text-xs uppercase tracking-wider glass-card hover:bg-[#25D366]/10 transition-all flex items-center justify-center gap-2"
              >
                <FaWhatsapp className="text-[#25D366] text-base" />
                <span>Conversar no WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
