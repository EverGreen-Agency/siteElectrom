import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound, permanentRedirect } from 'next/navigation';
import { 
  FaCalendarAlt, 
  FaClock, 
  FaArrowLeft, 
  FaArrowRight, 
  FaTag, 
  FaBolt, 
  FaChevronDown, 
  FaPhoneAlt, 
  FaWhatsapp, 
  FaListUl 
} from 'react-icons/fa';
import { 
  getBlogPostBySlug, 
  getRelatedBlogPosts, 
  getAllBlogPosts, 
  blogAliasesMap,
  parsePostDate,
} from '../../../data/blogPosts';
import ArticleShareBar from '../../../components/ArticleShareBar';
import { SITE_URL, absoluteUrl } from '@/data/site';
import { ORGANIZATION_ID } from '@/data/structuredData';

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

const toIsoDate = (date: string): string => parsePostDate(date).toISOString();

export async function generateStaticParams() {
  const localPosts = getAllBlogPosts();
  const primarySlugs = localPosts.map((post) => ({
    slug: post.slug,
  }));
  const aliasSlugs = Object.keys(blogAliasesMap).map((alias) => ({
    slug: alias,
  }));
  return [...primarySlugs, ...aliasSlugs];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const localPost = getBlogPostBySlug(slug);

  if (localPost) {
    return {
      title: localPost.seoTitle ?? localPost.title,
      description: localPost.excerpt,
      alternates: {
        canonical: `${SITE_URL}/blog/${localPost.slug}`,
      },
      openGraph: {
        title: `${localPost.title} | ElectROM Engenharia`,
        description: localPost.excerpt,
        url: `${SITE_URL}/blog/${localPost.slug}`,
        siteName: 'ElectROM Engenharia',
        locale: 'pt_BR',
        type: 'article',
        publishedTime: toIsoDate(localPost.date),
        modifiedTime: toIsoDate(localPost.updatedAt ?? localPost.date),
        images: [
          {
            url: localPost.image,
            alt: localPost.title,
          },
        ],
      },
    };
  }

  return { title: 'Artigo não encontrado', robots: { index: false } };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const normalizedSlug = slug.toLowerCase().trim();
  const canonicalTarget = blogAliasesMap[normalizedSlug];

  if (canonicalTarget) {
    permanentRedirect(`/blog/${canonicalTarget}`);
  }

  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = getRelatedBlogPosts(post.slug, post.category.id, 3);

  const postUrl = `${SITE_URL}/blog/${post.slug}`;
  const modifiedAt = post.updatedAt ?? post.date;

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    '@id': `${postUrl}#article`,
    headline: post.title,
    description: post.excerpt,
    image: absoluteUrl(post.image),
    datePublished: toIsoDate(post.date),
    dateModified: toIsoDate(modifiedAt),
    inLanguage: 'pt-BR',
    author: { '@type': 'Organization', '@id': ORGANIZATION_ID, name: 'ElectROM Engenharia', url: SITE_URL },
    publisher: { '@id': ORGANIZATION_ID },
    mainEntityOfPage: { '@type': 'WebPage', '@id': postUrl },
    articleSection: post.category.name,
    keywords: post.tags.join(', '),
    citation: post.sources?.map(({ title, url }) => ({ '@type': 'CreativeWork', name: title, url })),
  };

  const faqJsonLd = post.faq && {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${postUrl}#faq`,
    mainEntity: post.faq.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  };

  const videoJsonLd = post.video && {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    '@id': `${postUrl}#video`,
    name: post.video.title,
    description: post.video.description,
    thumbnailUrl: absoluteUrl(post.video.poster),
    contentUrl: absoluteUrl(post.video.src),
    uploadDate: toIsoDate(post.date),
    duration: post.video.duration,
    transcript: post.video.transcript.join(' '),
    inLanguage: 'pt-BR',
    publisher: { '@id': ORGANIZATION_ID },
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Início',
        item: SITE_URL,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Blog',
        item: `${SITE_URL}/blog`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: post.title,
        item: postUrl,
      },
    ],
  };

  const structuredData = [articleJsonLd, breadcrumbJsonLd, faqJsonLd, videoJsonLd].filter(Boolean);

  return (
    <div className="min-h-screen bg-brand-petrol text-white relative overflow-hidden">
      {/* Schema.org Structured Data */}
      {structuredData.map((data, idx) => (
        <script
          key={idx}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
        />
      ))}

      {/* Background Grid & Aurora */}
      <div className="absolute inset-0 blueprint-bg opacity-15 pointer-events-none" />
      <div className="absolute top-[5%] left-[20%] w-[50vw] h-[50vw] rounded-full mix-blend-screen filter blur-[160px] opacity-10 bg-brand-blue pointer-events-none" />
      <div className="absolute top-[35%] right-[-10%] w-[40vw] h-[40vw] rounded-full mix-blend-screen filter blur-[180px] opacity-10 bg-brand-cyan pointer-events-none" />

      {/* Hero / Header Container */}
      <header className="relative z-10 pt-12 pb-10 border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6 md:px-8">
          {/* Breadcrumb & Navigation */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-xs font-mono text-gray-400 hover:text-brand-blue transition-colors group"
            >
              <FaArrowLeft className="text-[10px] group-hover:-translate-x-1 transition-transform" />
              <span>Voltar ao Blog</span>
            </Link>

            <div className="flex items-center gap-2 text-[11px] font-mono text-gray-400">
              <Link href="/" className="hover:text-white transition-colors">Início</Link>
              <span>/</span>
              <Link href="/blog" className="hover:text-white transition-colors">Blog</Link>
              <span>/</span>
              <span className="text-brand-cyan truncate max-w-[200px] sm:max-w-xs">{post.category.name}</span>
            </div>
          </div>

          {/* Category Badge & Meta */}
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-blue/10 border border-brand-blue/30 text-brand-blue text-xs font-mono font-semibold uppercase tracking-wider">
              <FaTag className="text-[10px] text-brand-cyan" />
              {post.category.name}
            </span>

            <div className="flex items-center gap-4 text-xs font-mono text-gray-400">
              <span className="flex items-center gap-1.5">
                <FaCalendarAlt className="text-brand-blue" />
                {post.updatedAt ? `Atualizado em ${post.updatedAt}` : post.date}
              </span>
              <span className="flex items-center gap-1.5">
                <FaClock className="text-brand-cyan" />
                {post.readTime}
              </span>
            </div>
          </div>

          {/* Article Title */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-extrabold tracking-tight text-white leading-[1.1] mb-6">
            {post.title}
          </h1>

          {/* Excerpt / Lead */}
          {post.excerpt && (
            <p className="text-gray-300 text-base md:text-xl font-light leading-relaxed max-w-4xl border-l-2 border-brand-blue/60 pl-4 py-1 mb-8">
              {post.excerpt}
            </p>
          )}

          {/* Interactive Author & Share Bar */}
          <ArticleShareBar
            title={post.title}
            slug={post.slug}
            author={post.author}
          />
        </div>
      </header>

      {/* Featured Banner Image */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 md:px-8 pt-8">
        <div className="relative h-[280px] sm:h-[400px] md:h-[500px] w-full rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-black/60 group">
          <Image
            src={post.image || '/obras/UsinaCipoGuacu/IMG_20190714_112159631_HDR.jpg'}
            alt={post.title}
            fill
            priority
            className="object-cover group-hover:scale-105 transition-transform duration-1000"
            sizes="(max-width: 1200px) 100vw, 1200px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-transparent to-black/20" />
          <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between text-xs text-gray-400 font-mono">
            <span>{post.imageCredit ?? 'Imagem ilustrativa'}</span>
            <span className="hidden sm:inline-block">Infraestrutura Elétrica de Alta Performance</span>
          </div>
        </div>
      </section>

      {/* Main Content Layout */}
      <div className="max-w-6xl mx-auto px-6 md:px-8 py-14 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Main Article Body (8 cols) */}
          <main className="lg:col-span-8 space-y-10">
            
            {/* Key Takeaways Box (if available) */}
            {post.keyTakeaways && post.keyTakeaways.length > 0 && (
              <div className="glass-card rounded-2xl p-6 sm:p-8 border-l-4 border-brand-cyan border-white/5 space-y-4">
                <div className="flex items-center gap-2 text-brand-cyan font-mono text-xs uppercase tracking-widest font-bold">
                  <FaBolt />
                  Destaques &amp; Conclusões Principais
                </div>
                <ul className="space-y-3">
                  {post.keyTakeaways.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-gray-200 font-light leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan mt-2 flex-shrink-0 shadow-[0_0_6px_#00F0FF]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Metrics Highlight Cards (if available) */}
            {post.metrics && post.metrics.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {post.metrics.map((metric, idx) => (
                  <div key={idx} className="glass-card p-5 rounded-xl border-white/5 text-center sm:text-left space-y-1">
                    <div className="text-[11px] font-mono text-gray-400 uppercase tracking-wider">{metric.label}</div>
                    <div className="text-2xl sm:text-3xl font-display font-black text-brand-cyan">{metric.value}</div>
                    <div className="text-[11px] text-gray-400 font-light leading-tight">{metric.description}</div>
                  </div>
                ))}
              </div>
            )}

            {/* Vídeo (quando houver) */}
            {post.video && (
              <figure className="glass-card rounded-2xl border-white/5 overflow-hidden sm:grid sm:grid-cols-[minmax(0,280px)_1fr] items-center">
                <video
                  controls
                  playsInline
                  preload="none"
                  poster={post.video.poster}
                  width={720}
                  height={1280}
                  className="w-full h-auto bg-black"
                  aria-label={post.video.title}
                >
                  <source src={post.video.src} type="video/mp4" />
                </video>
                <figcaption className="p-6 sm:p-8 space-y-3">
                  <span className="text-[11px] font-mono uppercase tracking-widest text-brand-gold font-bold">Em vídeo</span>
                  <p className="text-lg font-display font-bold text-white leading-snug">{post.video.title}</p>
                  <p className="text-sm text-gray-300 font-light leading-relaxed">{post.video.description}</p>
                  <details className="group/transcricao text-sm">
                    <summary className="cursor-pointer list-none inline-flex items-center gap-2 py-2 font-semibold text-brand-cyan">
                      Ler a transcrição
                      <FaChevronDown className="text-[10px] transition-transform group-open/transcricao:rotate-180" aria-hidden />
                    </summary>
                    <div className="mt-2 max-h-72 overflow-y-auto pr-3 space-y-3 text-gray-300 font-light leading-relaxed">
                      {post.video.transcript.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                  </details>
                </figcaption>
              </figure>
            )}

            {/* Article Content Render */}
            <article className="prose-electrom text-gray-200 font-light leading-relaxed space-y-6 text-base md:text-lg">
              <div 
                dangerouslySetInnerHTML={{ __html: post.content }}
                className="blog-content-body"
              />
            </article>

            {/* Perguntas frequentes */}
            {post.faq && post.faq.length > 0 && (
              <section aria-labelledby="perguntas-frequentes" className="space-y-4">
                <h2 id="perguntas-frequentes" className="text-2xl md:text-3xl font-display font-bold text-white">
                  Perguntas frequentes
                </h2>
                {post.faq.map(({ question, answer }) => (
                  <details key={question} className="glass-card rounded-xl border-white/5 group/faq">
                    <summary className="cursor-pointer list-none p-5 flex items-start justify-between gap-4 text-white font-semibold leading-snug">
                      <h3 className="text-base md:text-lg">{question}</h3>
                      <FaChevronDown className="text-brand-cyan text-xs mt-2 flex-shrink-0 transition-transform group-open/faq:rotate-180" aria-hidden />
                    </summary>
                    <p className="px-5 pb-5 text-gray-300 font-light leading-relaxed">{answer}</p>
                  </details>
                ))}
              </section>
            )}

            {/* In-Article Call to Action Card */}
            <div className="glass-card rounded-2xl p-8 border border-brand-blue/20 bg-gradient-to-br from-brand-dark/90 via-brand-petrol to-brand-dark relative overflow-hidden space-y-4">
              <div className="absolute top-0 right-0 w-48 h-48 bg-brand-blue/10 rounded-full blur-2xl pointer-events-none" />
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-blue/10 border border-brand-blue/30 text-brand-blue text-[11px] font-mono font-bold uppercase">
                <FaBolt />
                Diagnóstico de Engenharia
              </div>
              <h3 className="text-xl sm:text-2xl font-display font-bold text-white">
                Sua empresa quer avaliar a viabilidade deste projeto?
              </h3>
              <p className="text-gray-300 text-sm font-light leading-relaxed max-w-xl">
                Nossos engenheiros especialistas analisam sua fatura de energia e realizam uma simulação técnica completa sem custo inicial.
              </p>
              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  href="/contato"
                  className="px-6 py-3 rounded-xl bg-brand-blue text-brand-petrol font-bold font-mono text-xs uppercase tracking-wider hover:brightness-110 transition-all shadow-lg shadow-brand-blue/20 flex items-center gap-2"
                >
                  Solicitar Avaliação Técnica
                  <FaArrowRight className="text-xs" />
                </Link>
                <a
                  href="https://wa.me/5511999620930?text=Ol%C3%A1,%20gostaria%20de%20um%20diagn%C3%B3stico%20t%C3%A9cnico%20baseado%20no%20artigo%20do%20blog."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 rounded-xl bg-white/5 border border-white/10 hover:border-[#25D366]/40 text-[#25D366] font-mono text-xs uppercase tracking-wider flex items-center gap-2 transition-all"
                >
                  <FaWhatsapp className="text-sm" />
                  WhatsApp Direto
                </a>
              </div>
            </div>

            {/* Fontes */}
            {post.sources && post.sources.length > 0 && (
              <section aria-labelledby="fontes" className="pt-6 border-t border-white/5 space-y-3">
                <h2 id="fontes" className="text-sm font-mono uppercase tracking-widest text-brand-blue font-bold">Fontes consultadas</h2>
                <ol className="list-decimal pl-5 space-y-2 text-sm text-gray-400 marker:text-brand-blue">
                  {post.sources.map((source) => (
                    <li key={source.url} className="pl-1">
                      <a href={source.url} target="_blank" rel="noopener noreferrer" className="hover:text-brand-cyan underline decoration-white/20 underline-offset-4 transition-colors break-words">
                        {source.title}
                      </a>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {/* Tags Section */}
            {post.tags && post.tags.length > 0 && (
              <div className="pt-6 border-t border-white/5 flex flex-wrap items-center gap-2">
                <span className="text-xs font-mono text-gray-400 mr-2 flex items-center gap-1.5">
                  <FaTag className="text-brand-blue text-xs" /> Tags do Artigo:
                </span>
                {post.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-lg bg-white/5 border border-white/5 text-xs text-gray-300 font-mono hover:border-brand-blue/30 transition-colors"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            {/* Author Profile Box */}
            <div className="glass-card rounded-2xl p-6 border-white/5 flex flex-col sm:flex-row items-center sm:items-start gap-5">
              <div className="w-16 h-16 rounded-2xl bg-brand-dark border border-brand-blue/30 p-2 flex items-center justify-center overflow-hidden flex-shrink-0">
                <Image
                  src={post.author.avatar || '/ElectROM - Horizontal.png'}
                  alt={post.author.name}
                  width={64}
                  height={64}
                  className="object-contain"
                />
              </div>
              <div className="text-center sm:text-left space-y-1 flex-1">
                <div className="text-base font-bold text-white">{post.author.name}</div>
                <div className="text-xs text-brand-blue font-mono">{post.author.role}</div>
                <p className="text-xs text-gray-400 font-light leading-relaxed pt-1">
                  Corpo de engenharia especializado em infraestrutura de média e baixa tensão, subestações, conformidade regulatória e transição para matrizes renováveis.
                </p>
              </div>
            </div>

          </main>

          {/* Sticky Sidebar (4 cols) */}
          <aside className="lg:col-span-4 space-y-8 lg:sticky lg:top-24">
            
            {/* Table of Contents (if present) */}
            {post.tableOfContents && post.tableOfContents.length > 0 && (
              <div className="glass-card rounded-2xl p-6 border-white/5 space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-brand-blue font-bold pb-2 border-b border-white/5">
                  <FaListUl />
                  Sumário do Artigo
                </div>
                <nav className="space-y-2 text-xs font-mono">
                  {post.tableOfContents.map((item, idx) => (
                    <a
                      key={idx}
                      href={`#${item.id}`}
                      className="block text-gray-400 hover:text-brand-cyan transition-colors py-1 pl-2 border-l border-white/5 hover:border-brand-cyan"
                    >
                      {item.title}
                    </a>
                  ))}
                </nav>
              </div>
            )}

            {/* Technical Consultation CTA Card */}
            <div className="glass-card rounded-2xl p-6 border border-brand-cyan/20 bg-gradient-to-b from-brand-dark/95 to-brand-petrol text-center space-y-4 shadow-xl">
              <div className="w-12 h-12 rounded-xl bg-brand-cyan/10 border border-brand-cyan/30 text-brand-cyan flex items-center justify-center mx-auto text-xl">
                <FaPhoneAlt />
              </div>
              <div className="space-y-1">
                <h4 className="text-lg font-display font-bold text-white">Consultoria Especializada</h4>
                <p className="text-xs text-gray-400 font-light leading-relaxed">
                  Fale com um engenheiro eletricista sênior sobre a infraestrutura da sua indústria.
                </p>
              </div>
              <div className="space-y-2 pt-2">
                <Link
                  href="/contato"
                  className="w-full py-3 rounded-xl bg-brand-cyan text-brand-petrol font-bold font-mono text-xs uppercase tracking-wider block hover:brightness-110 transition-all shadow-md shadow-brand-cyan/20"
                >
                  Agendar Reunião Técnica
                </Link>
                <a
                  href="tel:+5511999620930"
                  className="w-full py-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-300 font-mono text-xs uppercase tracking-wider block hover:bg-white/10 transition-all"
                >
                  (11) 99962-0930
                </a>
              </div>
            </div>

            {/* Related Articles Card */}
            {relatedPosts.length > 0 && (
              <div className="glass-card rounded-2xl p-6 border-white/5 space-y-4">
                <div className="text-xs font-mono uppercase tracking-widest text-brand-blue font-bold pb-2 border-b border-white/5">
                  Artigos Recomendados
                </div>
                <div className="space-y-4">
                  {relatedPosts.map((relPost) => (
                    <Link
                      key={relPost.id}
                      href={`/blog/${relPost.slug}`}
                      className="group flex gap-3 items-center"
                    >
                      <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-brand-dark/80 flex-shrink-0 border border-white/5">
                        <Image
                          src={relPost.image || '/obras/UsinaCipoGuacu/IMG_20190714_112159631_HDR.jpg'}
                          alt={relPost.title}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-[10px] font-mono text-brand-cyan uppercase font-semibold block truncate">
                          {relPost.category.name}
                        </span>
                        <h5 className="text-xs font-bold text-white group-hover:text-brand-blue transition-colors line-clamp-2 leading-snug">
                          {relPost.title}
                        </h5>
                        <span className="text-[10px] text-gray-500 font-mono block mt-0.5">
                          {relPost.date}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

          </aside>

        </div>
      </div>

      {/* Related Posts Bottom Section */}
      {relatedPosts.length > 0 && (
        <section className="border-t border-white/5 py-16 relative z-10 bg-brand-dark/40">
          <div className="max-w-6xl mx-auto px-6 md:px-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-10">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-brand-blue font-mono text-[10px] uppercase tracking-widest mb-3">
                  <FaBolt className="text-brand-cyan" />
                  Continue Lendo
                </div>
                <h3 className="text-2xl md:text-3xl font-display font-bold text-white">
                  Artigos Técnicos Relacionados
                </h3>
              </div>
              <Link
                href="/blog"
                className="text-xs font-mono text-brand-blue hover:text-brand-cyan font-bold uppercase tracking-wider flex items-center gap-2 transition-colors"
              >
                Ver Todo o Acervo
                <FaArrowRight className="text-xs" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedPosts.map((rPost) => (
                <article
                  key={rPost.id}
                  className="glass-card glass-card-hover rounded-2xl overflow-hidden border-white/5 flex flex-col justify-between h-[420px] group"
                >
                  <div>
                    <div className="relative h-44 w-full overflow-hidden bg-brand-dark">
                      <Image
                        src={rPost.image}
                        alt={rPost.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-brand-petrol via-transparent to-transparent opacity-80" />
                    </div>

                    <div className="p-5 space-y-2">
                      <div className="flex items-center gap-2 text-[10px] font-mono text-gray-400">
                        <span className="text-brand-cyan uppercase font-semibold">{rPost.category.name}</span>
                        <span>•</span>
                        <span>{rPost.date}</span>
                      </div>

                      <h4 className="text-sm md:text-base font-bold text-white group-hover:text-brand-blue transition-colors line-clamp-2 leading-snug">
                        <Link href={`/blog/${rPost.slug}`}>
                          {rPost.title}
                        </Link>
                      </h4>

                      <p className="text-xs text-gray-400 font-light line-clamp-3 leading-relaxed">
                        {rPost.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="p-5 pt-0 border-t border-white/5 mt-2 flex items-center justify-between">
                    <span className="text-[10px] font-mono text-gray-500">{rPost.readTime}</span>
                    <Link
                      href={`/blog/${rPost.slug}`}
                      className="text-xs font-mono font-bold text-brand-blue hover:text-brand-cyan uppercase flex items-center gap-1.5 transition-colors"
                    >
                      Ler Artigo
                      <FaArrowRight className="text-[10px] group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
