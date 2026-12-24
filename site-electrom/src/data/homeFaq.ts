export interface FaqEntry {
  question: string;
  answer: string;
}

export interface HomeFaqEntry extends FaqEntry {
  id: 'faq-acl' | 'faq-bess' | 'faq-spda' | 'faq-cabine';
  tag: string;
}

/** Perguntas da página inicial. A mesma lista alimenta a seção visível e o JSON-LD FAQPage. */
export const homeFaq: HomeFaqEntry[] = [
  {
    id: 'faq-acl',
    tag: 'Mercado Livre (ACL)',
    question: 'Quais os requisitos para uma empresa migrar para o Mercado Livre de Energia (ACL)?',
    answer:
      'Toda empresa atendida em média ou alta tensão (Grupo A) já pode migrar; abaixo de 500 kW, a entrada é feita por um comercializador varejista. Comércio e indústria em baixa tensão poderão escolher o fornecedor a partir de 25 de novembro de 2027, conforme o Decreto nº 13.097/2026. A economia varia com o contrato e o perfil de consumo, por isso a ElectROM começa sempre por uma simulação com 12 meses de faturas.',
  },
  {
    id: 'faq-bess',
    tag: 'Armazenamento BESS',
    question: 'Para que servem as baterias (BESS) em uma indústria?',
    answer:
      'A bateria carrega nas horas de energia barata e descarrega no horário de ponta, segura os picos que estouram a demanda contratada e mantém cargas críticas ligadas durante uma falha da rede. A Lei nº 15.269/2025 atribuiu à Aneel a regulação do armazenamento e incluiu projetos de baterias no REIDI, regime que reduz impostos do investimento.',
  },
  {
    id: 'faq-spda',
    tag: 'SPDA & NR-10',
    question: 'O laudo de SPDA é obrigatório para indústrias e galpões?',
    answer:
      'Sim, para todo estabelecimento com mais de 75 kW instalados: a NR-10 exige que o prontuário elétrico guarde as inspeções e medições do SPDA e do aterramento. Corpo de Bombeiros e seguradoras também costumam pedir o documento. A NBR 5419, revisada em março de 2026, prevê inspeção a cada 1 ano em locais com risco de explosão, corrosão severa ou serviços essenciais, e a cada 3 anos nos demais.',
  },
  {
    id: 'faq-cabine',
    tag: 'Média Tensão NBR 14039',
    question: 'De quanto em quanto tempo fazer manutenção em cabine primária e subestação?',
    answer:
      'A NBR 14039 manda definir o intervalo pela complexidade e pela importância da instalação. Na prática do setor, a preventiva completa é anual: limpeza e reaperto com a cabine desligada, ensaio do óleo do transformador, teste dos relés de proteção e termografia com a instalação em carga.',
  },
];
