import type { BlogPostItem } from '../blogPosts';

export const cabinePrimaria: BlogPostItem = {
  id: 'art-cabine-primaria-2026',
  slug: 'cabine-primaria-o-que-e',
  title: 'Cabine primária: o que é, quando é obrigatória e quanto custa',
  seoTitle: 'Cabine primária: o que é, quando é obrigatória e preço',
  excerpt:
    'Passou de 75 kW de carga instalada, a energia chega em média tensão e a empresa precisa da própria subestação. Entenda os tipos, os custos e o que muda na conta.',
  date: '24/12/2026',
  readTime: '9 min de leitura',
  author: {
    name: 'Equipe de Engenharia ElectROM',
    role: 'Média e Baixa Tensão',
    avatar: '/ElectROM - Horizontal.png',
  },
  category: { id: 'media-e-baixa-tensao', name: 'Média e Baixa Tensão' },
  image: '/blog/cabine-primaria-o-que-e.jpg',
  tags: ['Cabine primária', 'Subestação', 'Média tensão', 'Grupo A', 'NBR 14039'],
  featured: false,
  status: 'published',
  tableOfContents: [
    { id: 'o-que-e', title: 'O que é cabine primária' },
    { id: 'quando-e-obrigatoria', title: 'Quando é obrigatória' },
    { id: 'tipos', title: 'Tipos de cabine' },
    { id: 'quanto-custa', title: 'Quanto custa' },
    { id: 'etapas', title: 'Etapas até a ligação' },
    { id: 'depois-de-ligar', title: 'Depois de ligar' },
    { id: 'conta-de-luz', title: 'O que muda na conta' },
  ],
  keyTakeaways: [
    'Cabine primária é a subestação de entrada da empresa: recebe a energia em média tensão, mede, protege e rebaixa para o uso interno.',
    'Ela passa a ser necessária quando a soma da potência dos equipamentos supera 75 kW. O valor da conta não entra nessa regra.',
    'Até 300 kVA com um só transformador, a norma admite a versão simplificada. Acima disso, exige disjuntor com relé.',
    'Referências de mercado de 2026 vão de R$ 80 mil a R$ 160 mil em alvenaria e de R$ 150 mil a R$ 300 mil em cabine blindada.',
    'A cabine é da empresa, e não da distribuidora. Manutenção, documentação e segurança são responsabilidade de quem usa.',
  ],
  metrics: [
    { label: 'Linha de corte', value: '75 kW', description: 'Carga instalada que leva a empresa para a média tensão, em rede aérea' },
    { label: 'Limite da simplificada', value: '300 kVA', description: 'Capacidade máxima, com um único transformador, para proteção por fusível' },
    { label: 'Análise do projeto', value: '30 dias', description: 'Prazo máximo da distribuidora para responder a cada análise, sem cobrança' },
  ],
  faq: [
    {
      question: 'Cabine primária é obrigatória a partir de quantos kW?',
      answer:
        'A partir de 75 kW de carga instalada, em rede aérea, segundo o artigo 23 da Resolução Normativa 1.000/2021 da Aneel. Entre 50 e 75 kW, a distribuidora pode exigir média tensão se um estudo mostrar que os equipamentos prejudicam a qualidade da energia dos vizinhos.',
    },
    {
      question: 'Qual a diferença entre cabine primária e subestação?',
      answer:
        'Subestação é qualquer instalação que recebe energia em uma tensão e entrega em outra. Cabine primária é a subestação de entrada do consumidor atendido em média tensão, em geral 13,8 kV. Toda cabine primária é uma subestação, mas nem toda subestação é uma cabine primária.',
    },
    {
      question: 'Quanto custa uma cabine primária de 300 kVA?',
      answer:
        'Uma referência publicada em 2026 indica de R$ 80 mil a R$ 160 mil para cabine de alvenaria completa entre 300 e 500 kVA, e de R$ 150 mil a R$ 300 mil para cabine blindada. São valores regionais. Potência, distância da rede, obra civil e preço do cobre mudam o total.',
    },
    {
      question: 'Quem é responsável pela manutenção da cabine primária?',
      answer:
        'A empresa consumidora. Depois do ponto de conexão, a adequação técnica e a segurança da instalação são responsabilidade do consumidor, segundo o artigo 40 da Resolução 1.000/2021. A distribuidora cuida apenas da rede e dos medidores.',
    },
    {
      question: 'Preciso de cabine primária para entrar no mercado livre de energia?',
      answer:
        'Hoje, o mercado livre está aberto para quem é do Grupo A, atendido em média ou alta tensão. A partir de 25 de novembro de 2027, comércio e indústria em baixa tensão também poderão escolher o fornecedor, sem obra de cabine.',
    },
  ],
  sources: [
    {
      title: 'Resolução Normativa Aneel nº 1.000/2021 (artigos 2º, 23, 40, 51, 52 e 64)',
      url: 'https://www.in.gov.br/en/web/dou/-/resolucao-normativa-aneel-n-1.000-de-7-de-dezembro-de-2021-368359651',
    },
    {
      title: 'Enel São Paulo: fornecimento de energia elétrica em tensão primária até 34,5 kV (CNC-OMBR-MAT-20-0976-EDSP)',
      url: 'https://www.enel.com.br/content/dam/enel-br/one-hub-brasil---2018/normas-t%C3%A9cnicas-sp/CNC-OMBR-MAT-20-0976-EDSP.pdf',
    },
    {
      title: 'O Setor Elétrico: ponderações sobre a subestação simplificada na NBR 14039:2021',
      url: 'https://www.osetoreletrico.com.br/nbr-14039-ponderacoes-sobre-a-instalacao-de-subestacao-simplificada/',
    },
    {
      title: 'Soluções EDP: cabine primária, quando é obrigatória e custos',
      url: 'https://solucoes.edp.com.br/blog/cabine-primaria/',
    },
    {
      title: 'Ministério do Trabalho: Portaria MTE nº 737/2026, nova redação da NR-10',
      url: 'https://www.gov.br/trabalho-e-emprego/pt-br/assuntos/inspecao-do-trabalho/seguranca-e-saude-no-trabalho/sst-portarias/2026-1/portaria-mte-no-737-nova-nr-10.pdf',
    },
    {
      title: 'Decreto nº 13.097/2026: abertura do mercado livre para a baixa tensão',
      url: 'https://www.planalto.gov.br/ccivil_03/_Ato2023-2026/2026/decreto/d13097.htm',
    },
  ],
  content: `
      <p class="lead">O forno novo foi comprado, a produção vai crescer e a distribuidora devolveu o pedido de aumento de carga com uma exigência: a empresa passou de 75 kW. A partir daqui, a energia chega em média tensão, e é preciso ter a própria subestação.</p>

      <p>Esse é o momento em que muita empresa ouve pela primeira vez o termo <strong>cabine primária</strong>. Este guia explica o que ela faz, quando é obrigatória, quanto custa e o que muda na conta de luz.</p>

      <h2 id="o-que-e">O que é cabine primária</h2>
      <p>Cabine primária é a <strong>subestação de entrada de uma empresa</strong>. Ela recebe a energia da distribuidora em média tensão, em geral 13.800 volts, faz a medição, protege a instalação e rebaixa a tensão para as máquinas e tomadas. Fica dentro do terreno e pertence ao consumidor.</p>

      <figure class="blog-inline-figure infografico">
        <img src="/blog/infograficos/cabine-primaria-caminho.png" width="1200" height="1420" loading="lazy" alt="Diagrama do caminho da energia na cabine primária: rede da distribuidora em 13.800 volts, para-raios e chave seccionadora, medição, disjuntor com relé, transformador e quadro geral de baixa tensão" />
        <figcaption>
          <span>Figura 1: o caminho da energia dentro de uma cabine primária convencional.</span>
          <span class="tag">Esquema ElectROM</span>
        </figcaption>
      </figure>

      <h2 id="quando-e-obrigatoria">Quando a cabine primária é obrigatória</h2>
      <p>O que conta é a <strong>carga instalada</strong>: a soma da potência de todos os equipamentos que podem ser ligados. O consumo do mês não importa, nem o valor da conta. A regra é nacional:</p>
      <div class="overflow-x-auto my-6">
        <table>
          <thead><tr><th>Situação</th><th>Como a energia chega</th><th>Cabine primária</th></tr></thead>
          <tbody>
            <tr><td>Carga instalada até 75 kW</td><td>Baixa tensão, em rede aérea</td><td>Não precisa</td></tr>
            <tr><td>De 50 a 75 kW, com equipamento que perturba a rede</td><td>Média tensão, se o estudo da distribuidora justificar</td><td>Pode ser exigida</td></tr>
            <tr><td>Acima de 75 kW e demanda até 2.500 kW</td><td>Média tensão</td><td>Precisa</td></tr>
            <tr><td>Demanda acima de 2.500 kW</td><td>69 mil volts ou mais</td><td>Subestação de maior porte</td></tr>
          </tbody>
        </table>
      </div>
      <p>Setenta e cinco quilowatts chegam rápido. Um forno elétrico de 30 kW, uma câmara fria de 15 kW, quatro aparelhos de ar-condicionado de 5 kW e um compressor de 11 kW já somam 76 kW. Faça essa soma <strong>antes</strong> de comprar a próxima máquina, e não depois.</p>
      <p>Prédios com muitas unidades de baixa tensão e regiões com rede subterrânea têm exceções. Nesses casos, a distribuidora define caso a caso.</p>

      <h2 id="tipos">Tipos de cabine primária</h2>
      <div class="overflow-x-auto my-6">
        <table>
          <thead><tr><th>Tipo</th><th>Para quem serve</th><th>Ponto de atenção</th></tr></thead>
          <tbody>
            <tr><td>Transformador em poste</td><td>Cargas menores, com área externa livre</td><td>Aceitação e limite de potência dependem da distribuidora</td></tr>
            <tr><td>Simplificada</td><td>Um único transformador de até 300 kVA</td><td>Proteção por chave e fusível, com menos recursos</td></tr>
            <tr><td>Convencional</td><td>Acima de 300 kVA ou mais de um transformador</td><td>Exige disjuntor de média tensão com relé</td></tr>
            <tr><td>Blindada</td><td>Pouco espaço ou obra com prazo curto</td><td>Na Enel São Paulo, só de fabricante homologado</td></tr>
          </tbody>
        </table>
      </div>
      <p>A NBR 14039, norma brasileira de média tensão, separa os mundos em 300 kVA. Até esse limite, com um só transformador, aceita chave seccionadora com fusível. Acima dele, a proteção geral precisa de disjuntor comandado por relé, que desliga tudo em caso de sobrecorrente ou curto.</p>
      <p>A simplificada custa menos, mas não protege contra falta de fase nem contra tensão fora da faixa. Se há planos de energia solar acima de 75 kW, especialistas da área recomendam ir direto para o disjuntor.</p>

      <figure class="blog-inline-figure">
        <img src="/obras/EstruturaTensao.jpeg" loading="lazy" alt="Transformador instalado em poste ao lado de abrigo de alvenaria para medição, em obra da ElectROM" />
        <figcaption>
          <span>Figura 2: transformador em poste com abrigo de alvenaria para a medição.</span>
          <span class="tag">Arquivo ElectROM</span>
        </figcaption>
      </figure>

      <h2 id="quanto-custa">Quanto custa uma cabine primária</h2>
      <p>Uma referência de mercado publicada em 2026 e citada pela EDP estima:</p>
      <ul>
        <li><strong>Alvenaria completa, de 300 a 500 kVA:</strong> de R$ 80 mil a R$ 160 mil.</li>
        <li><strong>Cabine blindada:</strong> de R$ 150 mil a R$ 300 mil.</li>
      </ul>
      <p>Trate esses números como ordem de grandeza. Cinco fatores movem o orçamento: a potência do transformador, a distância até a rede, a obra civil, as exigências da distribuidora e o preço do cobre e do aço. Compare propostas com o mesmo escopo. Projeto, ensaios, taxas e vistoria precisam estar escritos nelas.</p>

      <h2 id="etapas">Etapas até a ligação</h2>
      <ol>
        <li><strong>Levantamento de carga.</strong> A lista do que existe hoje e do que vai entrar nos próximos anos.</li>
        <li><strong>Orçamento de conexão.</strong> A distribuidora informa condições, custos e prazos em 15 a 45 dias, sem cobrar.</li>
        <li><strong>Projeto com ART.</strong> A análise leva até 30 dias por rodada, também sem custo.</li>
        <li><strong>Obra e equipamentos.</strong> O transformador costuma ditar o prazo.</li>
        <li><strong>Ensaios, vistoria e energização.</strong> A distribuidora confere e liga.</li>
        <li><strong>Contrato de demanda.</strong> Os três primeiros meses são de teste. É a hora de acertar a <a href="/blog/demanda-contratada-como-calcular" class="text-brand-cyan hover:underline font-medium">demanda contratada</a>.</li>
      </ol>

      <h2 id="depois-de-ligar">Depois de ligar, a responsabilidade é sua</h2>
      <p>A distribuidora cuida da rua até o ponto de conexão. Dali para dentro, manutenção e segurança são da empresa. Poeira, umidade e conexões frouxas são inimigos silenciosos: o defeito aparece no dia em que a fábrica para. Mostramos o que inspecionar em <a href="/blog/retrofit-cabine-primaria-termografia-preventiva" class="text-brand-cyan hover:underline font-medium">retrofit de cabines e termografia</a>.</p>
      <p>Há também uma data nova. A NR-10 foi reescrita e passa a valer em <strong>1º de junho de 2027</strong>. Nela, o Prontuário das Instalações Elétricas é obrigatório para organizações com atividades em média e alta tensão, elaborado por profissional legalmente habilitado. Quem tem cabine deve usar os próximos meses para organizar a documentação.</p>

      <h2 id="conta-de-luz">O que muda na conta de luz</h2>
      <p>Em média tensão, a energia fica mais barata fora do horário de ponta, mas entram duas cobranças novas: a demanda e a energia da ponta, bem mais cara. Um exemplo com as tarifas da Enel São Paulo, sem impostos, para 20 mil kWh por mês, 90 kW de demanda e 10% do consumo na ponta:</p>
      <div class="overflow-x-auto my-6">
        <table>
          <thead><tr><th>Item</th><th>Baixa tensão (B3)</th><th>Média tensão (A4 verde)</th></tr></thead>
          <tbody>
            <tr><td>Energia fora de ponta</td><td rowspan="2">R$ 15.788</td><td>R$ 8.145</td></tr>
            <tr><td>Energia na ponta</td><td>R$ 2.810</td></tr>
            <tr><td>Demanda</td><td>não existe</td><td>R$ 1.714</td></tr>
            <tr><td><strong>Total</strong></td><td><strong>R$ 15.788</strong></td><td><strong>R$ 12.668</strong></td></tr>
          </tbody>
        </table>
      </div>
      <p>São R$ 3.120 a menos por mês nesse perfil. Com mais consumo na ponta, a vantagem encolhe: em 26%, as duas contas empatam. Por isso o projeto elétrico e o estudo de tarifa devem andar juntos.</p>
      <p>Vai aumentar a carga ou recebeu a exigência da distribuidora? A equipe de <a href="/solucoes/media-e-baixa-tensao" class="text-brand-cyan hover:underline font-medium">média e baixa tensão da ElectROM</a> faz o levantamento, o projeto e o acompanhamento até a energização.</p>
    `,
};
