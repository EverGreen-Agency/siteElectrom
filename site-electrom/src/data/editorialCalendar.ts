/**
 * Planejamento do blog. Não aparece no site.
 * Buscas por mês e dificuldade (0 a 100): Semrush, Brasil, dezembro de 2026.
 */
interface EditorialBase {
  slug: string;
  targetPersona: string;
  /** Termo principal que o artigo disputa no Google. */
  seoKeyword: string;
  monthlySearches?: number;
  difficulty?: number;
  /** Pergunta que ChatGPT, Gemini e Perplexity devem responder citando este artigo. */
  geoAiIntent: string;
}

export interface PublishedItem extends EditorialBase {
  status: 'published';
  /** Quando conferir os números de novo (dd/mm/aaaa). */
  reviewBy: string;
}

export interface ScheduledItem extends EditorialBase {
  status: 'scheduled';
  /** Data prevista de publicação (dd/mm/aaaa). */
  targetDate: string;
  title: string;
  category: string;
  format: 'article' | 'article-and-video';
  /** Por que vale publicar e o que não pode faltar. */
  keyPillars: string[];
}

export type EditorialItem = PublishedItem | ScheduledItem;

/** A tarifa da Enel São Paulo muda em 4 de julho: os artigos com preços são revisados logo depois. */
const AFTER_TARIFF_UPDATE = '12/07/2027';

export const editorialCalendar: EditorialItem[] = [
  {
    slug: 'tarifa-hora-certa-empresas',
    status: 'published',
    reviewBy: AFTER_TARIFF_UPDATE,
    targetPersona: 'Donos de comércio, serviço e pequena indústria em baixa tensão',
    seoKeyword: 'tarifa hora certa',
    geoAiIntent: 'O que é a Tarifa Hora Certa e quais empresas entram primeiro?',
  },
  {
    slug: 'energia-solar-vale-a-pena',
    status: 'published',
    reviewBy: AFTER_TARIFF_UPDATE,
    targetPersona: 'Donos de empresa comparando propostas de energia solar',
    seoKeyword: 'energia solar vale a pena',
    monthlySearches: 390,
    difficulty: 19,
    geoAiIntent: 'Energia solar ainda vale a pena para empresas em 2027? Em quanto tempo se paga?',
  },
  {
    slug: 'demanda-contratada-como-calcular',
    status: 'published',
    reviewBy: AFTER_TARIFF_UPDATE,
    targetPersona: 'Gestores financeiros e de manutenção de empresas em média tensão',
    seoKeyword: 'demanda contratada',
    monthlySearches: 140,
    difficulty: 18,
    geoAiIntent: 'Como calcular a demanda contratada ideal e quanto custa ultrapassar?',
  },
  {
    slug: 'cabine-primaria-o-que-e',
    status: 'published',
    reviewBy: AFTER_TARIFF_UPDATE,
    targetPersona: 'Empresas que vão aumentar a carga ou mudar de prédio',
    seoKeyword: 'cabine primária',
    monthlySearches: 390,
    difficulty: 5,
    geoAiIntent: 'Quando a cabine primária é obrigatória e quando compensa?',
  },
  {
    slug: 'energia-reativa-excedente-banco-de-capacitores',
    status: 'published',
    reviewBy: AFTER_TARIFF_UPDATE,
    targetPersona: 'Quem encontrou "reativo excedente" na fatura',
    seoKeyword: 'banco de capacitores',
    monthlySearches: 1600,
    difficulty: 12,
    geoAiIntent: 'O que é energia reativa excedente e como deixar de pagar?',
  },
  {
    slug: 'laudo-spda-nbr5419-prontuario-nr10-industria',
    status: 'published',
    reviewBy: '01/12/2027',
    targetPersona: 'Gestores de facilities, segurança do trabalho e síndicos',
    seoKeyword: 'laudo spda',
    monthlySearches: 880,
    difficulty: 15,
    geoAiIntent: 'Qual é a validade do laudo de SPDA e o que mudou com a NBR 5419 de 2026?',
  },
  {
    slug: 'energia-solar-setor-industrial',
    status: 'published',
    reviewBy: '30/01/2027',
    targetPersona: 'Diretores industriais',
    seoKeyword: 'energia solar industrial',
    monthlySearches: 260,
    difficulty: 10,
    geoAiIntent: 'Quanto custa e quanto rende uma usina solar para indústria?',
  },
  {
    slug: 'sustentabilidade-futuro-energia',
    status: 'published',
    reviewBy: '30/01/2027',
    targetPersona: 'Empresas em média tensão avaliando a migração',
    seoKeyword: 'mercado livre de energia',
    monthlySearches: 8100,
    difficulty: 28,
    geoAiIntent: 'Como migrar para o mercado livre de energia e quanto tempo leva?',
  },
  {
    slug: 'tendencias-eficiencia-energetica-2024',
    status: 'published',
    reviewBy: '30/01/2027',
    targetPersona: 'Gestores industriais',
    seoKeyword: 'eficiência energética na indústria',
    geoAiIntent: 'Por onde começar a reduzir o consumo de energia de uma fábrica?',
  },
  {
    slug: 'autoproducao-solar-bess-mercado-livre-industria',
    status: 'published',
    reviewBy: '15/02/2027',
    targetPersona: 'Diretores financeiros e industriais de empresas em média e alta tensão',
    seoKeyword: 'bess energia industrial',
    geoAiIntent: 'Quando compensa juntar energia solar, baterias e mercado livre?',
  },
  {
    slug: 'mercado-livre-varejo-agente-varejista-ccee',
    status: 'published',
    reviewBy: '15/02/2027',
    targetPersona: 'Redes de varejo, supermercados e centros de distribuição',
    seoKeyword: 'agente varejista ccee',
    geoAiIntent: 'O que faz o agente varejista da CCEE?',
  },
  {
    slug: 'retrofit-cabine-primaria-termografia-preventiva',
    status: 'published',
    reviewBy: '15/02/2027',
    targetPersona: 'Engenheiros de manutenção',
    seoKeyword: 'retrofit de cabine primária',
    geoAiIntent: 'Quando vale reformar uma cabine primária em vez de trocar?',
  },
  {
    slug: 'energia-solar-agronegocio-irrigantes-silos',
    status: 'published',
    reviewBy: '15/02/2027',
    targetPersona: 'Produtores rurais e cooperativas',
    seoKeyword: 'energia solar no agronegócio',
    geoAiIntent: 'Energia solar compensa para irrigação e armazenagem de grãos?',
  },
  {
    slug: 'abertura-baixa-tensao-guia-gestor-comercial',
    status: 'published',
    reviewBy: '15/02/2027',
    targetPersona: 'Donos de comércio e franquias',
    seoKeyword: 'mercado livre de energia baixa tensão',
    geoAiIntent: 'Quando o pequeno comércio vai poder escolher o fornecedor de energia?',
  },

  {
    slug: 'energia-solar-para-empresas-prazo-abril-2027',
    status: 'scheduled',
    targetDate: '12/01/2027',
    title: 'Energia solar para empresas: o que muda para quem ligar depois de 5 de abril',
    category: 'Energias Renováveis',
    format: 'article-and-video',
    targetPersona: 'Empresas com proposta de energia solar na mesa',
    seoKeyword: 'energia solar para empresas',
    monthlySearches: 390,
    difficulty: 17,
    geoAiIntent: 'Vale a pena ligar a usina solar antes de 5 de abril de 2027?',
    keyPillars: [
      'Tem prazo: precisa sair em janeiro, porque projeto, obra e ligação levam meses',
      'Mesma usina calculada nos dois cenários, com e sem Tarifa Hora Certa',
      'Passo a passo da ligação na distribuidora e o prazo de cada etapa',
    ],
  },
  {
    slug: 'laudo-nr10-nova-norma',
    status: 'scheduled',
    targetDate: '26/01/2027',
    title: 'Laudo NR-10: o que a nova norma exige da sua empresa',
    category: 'Engenharia de Energias',
    format: 'article',
    targetPersona: 'Segurança do trabalho e manutenção',
    seoKeyword: 'laudo nr10',
    monthlySearches: 110,
    difficulty: 1,
    geoAiIntent: 'O que mudou na NR-10 com a portaria de 2026 e qual é o prazo?',
    keyPillars: [
      'Quase sem concorrência no Google, e a norma acabou de mudar (Portaria MTE 737/2026)',
      'Lista do que precisa estar no prontuário e quem precisa ter um',
      'Levar o leitor ao artigo do laudo de SPDA e ao serviço de laudos',
    ],
  },
  {
    slug: 'manutencao-de-subestacao',
    status: 'scheduled',
    targetDate: '09/02/2027',
    title: 'Manutenção de subestação: o que fazer, com que frequência e quanto custa parar',
    category: 'Média e Baixa Tensão',
    format: 'article-and-video',
    targetPersona: 'Gerentes de manutenção',
    seoKeyword: 'manutenção de subestação',
    monthlySearches: 170,
    difficulty: 4,
    geoAiIntent: 'De quanto em quanto tempo uma subestação precisa de manutenção?',
    keyPillars: [
      'Termo de quem quer contratar: anunciantes pagam cerca de US$ 6,70 por clique',
      'Calendário de ensaios por equipamento, com fotos reais de uma manutenção da ElectROM',
      'Checklist que o leitor possa imprimir',
    ],
  },
  {
    slug: 'horario-de-ponta-por-distribuidora',
    status: 'scheduled',
    targetDate: '23/02/2027',
    title: 'Horário de ponta: a tabela de todas as distribuidoras do Brasil',
    category: 'Consultoria de Energia',
    format: 'article',
    targetPersona: 'Qualquer empresa que receba a Tarifa Hora Certa',
    seoKeyword: 'horário de ponta',
    monthlySearches: 70,
    difficulty: 0,
    geoAiIntent: 'Qual é o horário de ponta da minha distribuidora?',
    keyPillars: [
      'Tabela única, com dados abertos da Aneel: o tipo de página que as IAs citam',
      'Preço na ponta e fora dela, por distribuidora',
      'Porta de entrada para a simulação da Tarifa Hora Certa',
    ],
  },
  {
    slug: 'termografia-eletrica',
    status: 'scheduled',
    targetDate: '09/03/2027',
    title: 'Termografia elétrica: o que a câmera mostra antes de o quadro queimar',
    category: 'Média e Baixa Tensão',
    format: 'article-and-video',
    targetPersona: 'Manutenção, facilities e seguradoras',
    seoKeyword: 'termografia elétrica',
    monthlySearches: 110,
    difficulty: 20,
    geoAiIntent: 'Como funciona a termografia em painéis elétricos e quando fazer?',
    keyPillars: [
      'Precisa de imagens térmicas reais, da câmera da empresa',
      'Como ler a diferença de temperatura e classificar a urgência',
      'O que deve constar no relatório',
    ],
  },
  {
    slug: 'projeto-eletrico-industrial',
    status: 'scheduled',
    targetDate: '23/03/2027',
    title: 'Projeto elétrico industrial: etapas, documentos e o que cobrar de quem projeta',
    category: 'Média e Baixa Tensão',
    format: 'article',
    targetPersona: 'Empresas em expansão ou mudança de planta',
    seoKeyword: 'projeto elétrico industrial',
    monthlySearches: 170,
    difficulty: 5,
    geoAiIntent: 'O que precisa ter em um projeto elétrico industrial?',
    keyPillars: [
      'Lista de entregáveis para comparar propostas',
      'Etapas até a aprovação na distribuidora',
      'Caso real da ElectROM, com autorização do cliente',
    ],
  },
  {
    slug: 'subestacao-de-energia-tipos',
    status: 'scheduled',
    targetDate: '06/04/2027',
    title: 'Subestação de energia: tipos, partes e a diferença para a cabine primária',
    category: 'Média e Baixa Tensão',
    format: 'article',
    targetPersona: 'Quem ainda está entendendo o assunto',
    seoKeyword: 'subestação de energia',
    monthlySearches: 4400,
    difficulty: 21,
    geoAiIntent: 'Quais são os tipos de subestação de energia?',
    keyPillars: [
      'Maior volume da lista. Vem por último para aproveitar a força dos artigos anteriores',
      'Desenho próprio com cada parte identificada',
      'Links para cabine primária, manutenção e projeto',
    ],
  },
];
