import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { 
  FaArrowLeft, 
  FaArrowRight, 
  FaArrowUp, 
  FaArrowDown, 
  FaCheckCircle, 
  FaMapMarkerAlt, 
  FaBolt, 
  FaWhatsapp, 
  FaBuilding, 
  FaImages 
} from 'react-icons/fa';
import { getAllCases, getCaseBySlug } from '../../../data/cases';
import { companyData } from '../../../data/companyData';

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const cases = getAllCases();
  return cases.map((c) => ({
    slug: c.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const projectCase = getCaseBySlug(slug);

  if (!projectCase) {
    return {
      title: 'Case de Sucesso | ElectROM',
      description: 'Projetos e cases de sucesso de engenharia elétrica e solar.',
    };
  }

  const imageUrl = projectCase.coverImage.startsWith('http')
    ? projectCase.coverImage
    : `https://electrom.eng.br${projectCase.coverImage}`;

  return {
    title: `${projectCase.title} | Case de Sucesso | ElectROM Engenharia`,
    description: projectCase.description,
    alternates: {
      canonical: `https://electrom.eng.br/cases/${projectCase.slug}`,
    },
    openGraph: {
      title: `${projectCase.title} | Case de Sucesso | ElectROM`,
      description: projectCase.description,
      url: `https://electrom.eng.br/cases/${projectCase.slug}`,
      siteName: 'ElectROM Engenharia',
      locale: 'pt_BR',
      type: 'article',
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: projectCase.title,
        },
      ],
    },
  };
}

function getSolutionSlugForCategory(category: string): string {
  const cat = category.toLowerCase();
  if (cat.includes('renov') || cat.includes('solar')) return 'energias-renovaveis';
  if (cat.includes('gerenciamento') || cat.includes('obras')) return 'gerenciamento-de-obras';
  if (cat.includes('eficiência') || cat.includes('engenharia')) return 'engenharia-de-energias';
  if (cat.includes('tensão') || cat.includes('subestação') || cat.includes('elétrica')) return 'media-e-baixa-tensao';
  if (cat.includes('consultoria') || cat.includes('mercado livre')) return 'consultoria-de-energia';
  return 'energias-renovaveis';
}

export default async function CaseDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const projectCase = getCaseBySlug(slug);

  if (!projectCase) {
    notFound();
  }

  const solutionSlug = getSolutionSlugForCategory(projectCase.category);
  const allCases = getAllCases();
  const otherCases = allCases.filter((c) => c.slug !== projectCase.slug).slice(0, 3);

  const whatsappText = `Olá! Vi o case de sucesso "${projectCase.title}" no site da ElectROM e gostaria de avaliar uma solução para minha empresa.`;
  const whatsappUrl = `https://wa.me/${companyData.whatsappNumber}?text=${encodeURIComponent(whatsappText)}`;

  const caseStudyJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    additionalType: 'https://schema.org/CaseStudy',
    headline: projectCase.title,
    description: projectCase.description,
    image: projectCase.coverImage.startsWith('http')
      ? projectCase.coverImage
      : `https://electrom.eng.br${projectCase.coverImage}`,
    author: {
      '@type': 'Organization',
      name: 'ElectROM Engenharia',
      url: 'https://electrom.eng.br',
    },
    publisher: {
      '@type': 'Organization',
      name: 'ElectROM Engenharia',
      url: 'https://electrom.eng.br',
      logo: {
        '@type': 'ImageObject',
        url: 'https://electrom.eng.br/ElectROM%20-%20Horizontal.png',
      },
    },
    about: {
      '@type': 'Service',
      name: projectCase.category,
      provider: {
        '@type': 'Organization',
        name: 'ElectROM Engenharia',
      },
    },
    contentLocation: {
      '@type': 'Place',
      name: projectCase.location,
    },
    inLanguage: 'pt-BR',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://electrom.eng.br/cases/${projectCase.slug}`,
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
        name: 'Cases de Sucesso',
        item: 'https://electrom.eng.br/cases',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: projectCase.title,
        item: `https://electrom.eng.br/cases/${projectCase.slug}`,
      },
    ],
  };

  return (
    <div className="min-h-screen bg-brand-petrol text-white relative overflow-hidden pb-24">
      {/* Schemas JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(caseStudyJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Background blueprint details */}
      <div className="absolute inset-0 blueprint-bg opacity-15 pointer-events-none" />
      <div className="absolute top-[5%] left-[-10%] w-[50vw] h-[50vw] rounded-full mix-blend-screen filter blur-[150px] opacity-10 bg-brand-cyan pointer-events-none" />
      <div className="absolute top-[40%] right-[-10%] w-[45vw] h-[45vw] rounded-full mix-blend-screen filter blur-[160px] opacity-10 bg-brand-blue pointer-events-none" />

      {/* Header & Navigation */}
      <header className="relative z-10 pt-16 pb-12 border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6 md:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <Link
              href="/cases"
              className="inline-flex items-center gap-2 text-xs font-mono text-gray-400 hover:text-brand-blue transition-colors group"
            >
              <FaArrowLeft className="text-[10px] group-hover:-translate-x-1 transition-transform" />
              <span>Voltar ao Portfólio de Cases</span>
            </Link>

            <nav className="flex items-center gap-2 text-[11px] font-mono text-gray-400">
              <Link href="/" className="hover:text-white transition-colors">Início</Link>
              <span>/</span>
              <Link href="/cases" className="hover:text-white transition-colors">Cases</Link>
              <span>/</span>
              <span className="text-brand-cyan truncate max-w-[200px] sm:max-w-xs">{projectCase.title}</span>
            </nav>
          </div>

          <div className="flex flex-wrap items-center gap-3 mb-6">
            <Link
              href={`/solucoes/${solutionSlug}`}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-brand-blue text-brand-petrol text-xs font-mono font-bold uppercase tracking-wider hover:bg-brand-cyan hover:shadow-lg hover:shadow-brand-cyan/20 transition-all active:scale-95"
              title={`Ver solução técnica de ${projectCase.category}`}
            >
              <span>{projectCase.category}</span>
              <FaArrowRight className="text-[10px]" />
            </Link>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-gray-300 text-xs font-mono">
              <FaMapMarkerAlt className="text-brand-cyan text-xs" />
              {projectCase.location}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-gray-300 text-xs font-mono uppercase">
              <FaBuilding className="text-brand-blue text-xs" />
              Segmento {projectCase.segmento}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-extrabold tracking-tight text-white leading-tight mb-6 max-w-4xl">
            {projectCase.title}
          </h1>

          <p className="text-base md:text-lg text-gray-300 font-light leading-relaxed max-w-3xl border-l-2 border-brand-cyan pl-4 py-1">
            {projectCase.description}
          </p>

          {/* Metrics Highlight Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8">
            {projectCase.metrics.map((metric, idx) => (
              <div key={idx} className="glass-card p-5 rounded-xl border-white/10 space-y-1">
                <div className="text-[11px] font-mono text-gray-400 uppercase tracking-wider">{metric.label}</div>
                <div className="text-2xl sm:text-3xl font-display font-black text-brand-cyan">{metric.value}</div>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* Main Cover Image */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 md:px-8 pt-10">
        <div className={`relative ${projectCase.coverOrientation === 'vertical' ? 'h-[450px] sm:h-[600px] max-w-2xl mx-auto' : 'h-[320px] sm:h-[450px] md:h-[550px] w-full'} rounded-3xl overflow-hidden border border-white/10 shadow-2xl group`}>
          <Image
            src={projectCase.coverImage}
            alt={projectCase.title}
            fill
            priority
            className="object-cover group-hover:scale-105 transition-transform duration-1000"
            sizes="(max-width: 1200px) 100vw, 1200px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-transparent to-black/20" />
          <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between text-xs text-gray-400 font-mono">
            <span>Registro Fotográfico da Obra // {projectCase.location}</span>
            <span className="hidden sm:inline-block">ElectROM Engenharia</span>
          </div>
        </div>
      </section>

      {/* Antes & Depois Comparison */}
      <section className="max-w-6xl mx-auto px-6 md:px-8 py-16 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <span className="text-[10px] font-mono tracking-widest text-brand-cyan uppercase font-bold">
            Auditoria &amp; Resultados Quantificados
          </span>
          <h2 className="text-2xl md:text-3xl font-display font-bold text-white">
            Análise Comparativa de Desempenho
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {/* Cenário Antes */}
          <div className="glass-card rounded-2xl p-6 sm:p-8 border-white/5 space-y-5 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-mono font-bold uppercase tracking-wider">
                <FaArrowUp /> Antes do Projeto
              </div>
              <h3 className="text-xl font-display font-bold text-white">Gargalos e Custos Iniciais</h3>
              <ul className="space-y-3 text-sm text-gray-300 font-light">
                <li className="flex items-start gap-3 p-3 rounded-lg bg-black/30 border border-white/5">
                  <span className="text-brand-cyan font-mono text-xs font-bold">Consumo:</span>
                  <span>{projectCase.antes.consumo}</span>
                </li>
                <li className="flex items-start gap-3 p-3 rounded-lg bg-black/30 border border-white/5">
                  <span className="text-brand-cyan font-mono text-xs font-bold">Custo:</span>
                  <span>{projectCase.antes.custo}</span>
                </li>
                <li className="flex items-start gap-3 p-3 rounded-lg bg-black/30 border border-white/5">
                  <span className="text-brand-cyan font-mono text-xs font-bold">Gargalo:</span>
                  <span>{projectCase.antes.impacto}</span>
                </li>
              </ul>
            </div>
            <div className="p-3 bg-white/[0.02] border border-white/5 rounded-lg text-xs text-gray-400 font-mono">
              Operação sujeita a bandeiras tarifárias e oscilação de rede.
            </div>
          </div>

          {/* Cenário Depois */}
          <div className="glass-card rounded-2xl p-6 sm:p-8 border-brand-cyan/20 bg-brand-cyan/[0.03] space-y-5 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[#10B981] text-xs font-mono font-bold uppercase tracking-wider">
                <FaArrowDown /> Após Engenharia ElectROM
              </div>
              <h3 className="text-xl font-display font-bold text-white">Otimização Auditada</h3>
              <ul className="space-y-3 text-sm text-gray-200 font-light">
                <li className="flex items-start gap-3 p-3 rounded-lg bg-emerald-500/5 border border-emerald-500/15">
                  <span className="text-[#10B981] font-mono text-xs font-bold">Consumo:</span>
                  <span>{projectCase.depois.consumo}</span>
                </li>
                <li className="flex items-start gap-3 p-3 rounded-lg bg-emerald-500/5 border border-emerald-500/15">
                  <span className="text-[#10B981] font-mono text-xs font-bold">Custo:</span>
                  <span>{projectCase.depois.custo}</span>
                </li>
                <li className="flex items-start gap-3 p-3 rounded-lg bg-emerald-500/5 border border-emerald-500/15">
                  <span className="text-[#10B981] font-mono text-xs font-bold">Impacto:</span>
                  <span>{projectCase.depois.impacto}</span>
                </li>
              </ul>
            </div>
            <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-lg text-xs text-emerald-300 font-mono">
              ✓ Projeto homologado com ART no CREA e garantias regulatórias ativas.
            </div>
          </div>
        </div>

        {/* Ganhos e Resultados Auditados */}
        <div className="mt-12 glass-card rounded-2xl p-6 sm:p-8 border-white/5 space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-brand-blue font-bold">
            <FaBolt />
            Ganhos Técnicos &amp; Viabilidade Registrada
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
            {projectCase.resultados.map((res, idx) => (
              <div key={idx} className="flex items-center gap-2.5 p-3.5 rounded-xl bg-white/[0.02] border border-white/5 font-mono text-xs text-gray-200">
                <FaCheckCircle className="text-brand-cyan text-sm flex-shrink-0" />
                <span>{res}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Galeria de Fotos */}
      {projectCase.images && projectCase.images.length > 0 && (
        <section className="max-w-6xl mx-auto px-6 md:px-8 py-8 relative z-10 border-t border-white/5">
          <div className="flex items-center justify-between mb-8">
            <div className="space-y-1">
              <span className="text-[10px] font-mono tracking-widest text-brand-cyan uppercase font-bold flex items-center gap-1.5">
                <FaImages /> Acervo Real
              </span>
              <h2 className="text-2xl font-display font-bold text-white">Galeria do Projeto</h2>
            </div>
            <span className="text-xs font-mono text-gray-500">{projectCase.images.length} registros</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {projectCase.images.map((img, idx) => (
              <div key={idx} className="relative h-64 rounded-2xl overflow-hidden border border-white/10 group bg-brand-dark">
                <Image
                  src={img}
                  alt={`${projectCase.title} - Registro ${idx + 1}`}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="absolute bottom-3 left-3 text-[10px] font-mono text-white/80 opacity-0 group-hover:opacity-100 transition-opacity">
                  Foto {idx + 1} de {projectCase.images.length}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Outros Cases Recomendados */}
      {otherCases.length > 0 && (
        <section className="max-w-6xl mx-auto px-6 md:px-8 py-16 relative z-10 border-t border-white/5">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl md:text-2xl font-display font-bold text-white">Outros Cases de Engenharia</h3>
            <Link
              href="/cases"
              className="text-xs font-mono text-brand-blue hover:text-white uppercase tracking-wider flex items-center gap-1"
            >
              <span>Ver Todos</span>
              <FaArrowRight className="text-[10px]" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {otherCases.map((oc) => (
              <Link
                key={oc.id}
                href={`/cases/${oc.slug}`}
                className="glass-card rounded-2xl overflow-hidden border-white/5 hover:border-white/10 transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-44 w-full bg-brand-dark">
                    <Image
                      src={oc.coverImage}
                      alt={oc.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <span className="absolute top-3 left-3 bg-brand-blue text-brand-petrol text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full uppercase">
                      {oc.category}
                    </span>
                  </div>
                  <div className="p-5 space-y-2">
                    <span className="text-[10px] font-mono text-brand-cyan uppercase font-semibold block">{oc.location}</span>
                    <h4 className="text-sm font-bold text-white group-hover:text-brand-blue transition-colors leading-snug">
                      {oc.title}
                    </h4>
                    <p className="text-xs text-gray-400 font-light line-clamp-2 leading-relaxed">
                      {oc.description}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-0 border-t border-white/5 mt-2 flex items-center justify-between">
                  <span className="text-[10px] font-mono text-brand-cyan">{oc.metrics[0]?.value}</span>
                  <span className="text-xs font-mono font-bold text-brand-blue group-hover:translate-x-1 transition-transform flex items-center gap-1">
                    Ver Case →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* CTA Final */}
      <section className="max-w-4xl mx-auto px-6 relative z-10 pt-8">
        <div className="glass-card rounded-3xl p-8 lg:p-12 text-center border-white/10 relative overflow-hidden bg-gradient-to-r from-brand-blue/10 via-transparent to-brand-cyan/10">
          <div className="space-y-6">
            <h3 className="text-2xl md:text-3xl font-display font-bold text-white">
              Sua empresa quer resultados similares a este case?
            </h3>
            <p className="text-gray-300 text-sm font-light leading-relaxed max-w-xl mx-auto">
              Nossa diretoria de engenharia avalia suas faturas e histórico de carga sem compromisso para apresentar o plano de amortização ideal.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
              <Link
                href="/contato"
                className="px-8 py-3.5 rounded-xl bg-brand-blue text-brand-petrol font-bold font-mono text-xs uppercase tracking-wider hover:brightness-110 shadow-lg shadow-brand-blue/20 transition-all text-center"
              >
                Solicitar Diagnóstico Técnico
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
