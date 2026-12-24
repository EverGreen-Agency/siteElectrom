import type { BlogPostItem } from '../blogPosts';

export const energiaSolarValeAPena: BlogPostItem = {
  id: 6,
  slug: 'energia-solar-vale-a-pena',
  title: 'Energia solar vale a pena em 2027? Vale, mas a conta mudou',
  seoTitle: 'Energia solar vale a pena em 2027? A conta com o ECR',
  excerpt:
    'Em janeiro, o kWh que a usina manda para a rede perde um terço do valor. O que a empresa usa na hora continua valendo tudo. Veja a conta para 50 kWp e 300 kWp em São Paulo.',
  date: '24/12/2026',
  readTime: '9 min de leitura',
  author: {
    name: 'Equipe de Engenharia ElectROM',
    role: 'Engenharia de Energias',
    avatar: '/ElectROM - Horizontal.png',
  },
  category: { id: 'energias-renovaveis', name: 'Energias Renováveis' },
  image: '/blog/energia-solar-vale-a-pena.jpg',
  imageCredit: 'Foto: arquivo ElectROM',
  tags: ['Energia solar', 'ECR', 'Fio B', 'Lei 14.300', 'Retorno do investimento'],
  featured: false,
  status: 'published',
  tableOfContents: [
    { id: 'o-que-muda-em-janeiro', title: 'O que muda em janeiro' },
    { id: 'quem-paga', title: 'Quem paga o novo encargo' },
    { id: 'conta-50-kwp', title: 'A conta de uma usina de 50 kWp' },
    { id: 'media-tensao', title: 'E em média tensão?' },
    { id: '5-de-abril', title: 'A data de 5 de abril de 2027' },
    { id: 'perguntas-do-orcamento', title: '5 perguntas antes de assinar' },
    { id: 'quando-nao-vale', title: 'Quando não vale a pena' },
  ],
  keyTakeaways: [
    'Energia solar continua valendo a pena em 2027 para a maioria das empresas de baixa tensão que consomem durante o dia.',
    'O kWh usado na hora vale o preço cheio da tarifa. O kWh mandado para a rede passa de R$ 0,66 para R$ 0,44 em janeiro, na área da Enel São Paulo.',
    'A diferença vem de duas cobranças: o Fio B, que sobe de 60% para 75%, e o ECR, um encargo novo de 52,9% sobre o desconto restante.',
    'Quem pediu a conexão até 7 de janeiro de 2023 mantém a regra antiga até o fim de 2045.',
    'Uma usina de 50 kWp se paga em cerca de 2,2 a 3,5 anos. O que decide é quanto da energia a empresa usa enquanto o sol brilha.',
  ],
  metrics: [
    { label: 'kWh usado na hora', value: 'R$ 0,79', description: 'Economia por kWh solar consumido dentro da empresa (Enel São Paulo, comércio, sem impostos)' },
    { label: 'kWh enviado à rede', value: 'R$ 0,44', description: 'Valor do crédito a partir de janeiro de 2027. Em 2026, era R$ 0,66' },
    { label: 'Retorno de 50 kWp', value: '2,2 a 3,5 anos', description: 'Conforme a parte da energia usada na hora, com preços médios de junho de 2026' },
  ],
  faq: [
    {
      question: 'Energia solar ainda vale a pena em 2027?',
      answer:
        'Na maioria das empresas de baixa tensão que funcionam de dia, sim. Com os preços médios de junho de 2026 e as tarifas da Enel São Paulo, uma usina de 50 kWp se paga em cerca de 2,2 a 3,5 anos. Quem consome quase tudo à noite precisa refazer a conta com cuidado, porque o crédito da energia enviada à rede perdeu valor.',
    },
    {
      question: 'O que é o ECR na energia solar?',
      answer:
        'ECR é o Encargo de Complemento de Recursos, criado pela Lei 15.269/2025. Ele devolve a quem recebe subsídio na tarifa a parte do custo que passa do teto fixado em lei. Para a geração distribuída, o fator inicial de 2027 é de 52,9% do desconto que resta depois do Fio B. Os créditos de energia não abatem esse encargo.',
    },
    {
      question: 'Quem já tem painel solar vai pagar o ECR?',
      answer:
        'Depende da data do pedido de conexão. Quem pediu até 7 de janeiro de 2023 (GD I) não paga, exceto em distribuidoras pequenas, com mercado abaixo de 700 GWh por ano. Quem pediu depois (GD II e GD III) paga a partir de janeiro de 2027.',
    },
    {
      question: 'Quanto custa uma usina solar de 50 kWp?',
      answer:
        'O preço médio pesquisado pela Greener em junho de 2026 foi de R$ 2,02 por watt, o que dá cerca de R$ 101 mil para 50 kWp. Reforço de telhado, adequação da entrada de energia e distância até o quadro mudam esse valor.',
    },
    {
      question: 'Bateria vale a pena com as novas regras?',
      answer:
        'A bateria faz sentido quando resolve dois problemas ao mesmo tempo: guarda o excedente que valeria pouco como crédito e evita a compra de energia no horário de ponta, que na Tarifa Hora Certa custa R$ 1,56 por kWh na Enel São Paulo. Sem consumo relevante na ponta, ela demora mais para se pagar.',
    },
  ],
  sources: [
    {
      title: 'Canal Solar: com a regulamentação do ECR, o que muda para o consumidor na prática (09/12/2026)',
      url: 'https://canalsolar.com.br/ecr-o-que-muda-para-o-consumidor/',
    },
    {
      title: 'Atlas Público: Resolução Homologatória Aneel 3.624/2026, orçamento da CDE e fatores ECR iniciais de 2027',
      url: 'https://atlaspublico.com.br/noticias/aneel-aprova-orcamento-da-cde-para-2027-e-fixa-quotas-do-112780',
    },
    {
      title: 'Energês: ECR, o encargo que a GD II passa a pagar em 2027 e como calcular',
      url: 'https://energes.com.br/ecr-encargo-complemento-recursos-gd-ii-2027/',
    },
    {
      title: 'Lei nº 14.300/2022, marco legal da geração distribuída (artigos 26 e 27)',
      url: 'https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2022/lei/l14300.htm',
    },
    {
      title: 'Lei nº 15.269/2025, que cria o teto da CDE e o Encargo de Complemento de Recursos',
      url: 'https://www.planalto.gov.br/CCIVIL_03/_Ato2023-2026/2025/Lei/L15269.htm',
    },
    {
      title: 'Aneel: como fica a Tarifa Hora Certa para quem tem geração própria (11/12/2026)',
      url: 'https://www.gov.br/aneel/pt-br/assuntos/noticias/2026/como-fica-a-tarifa-hora-certa-para-quem-tem-geracao-propria',
    },
    {
      title: 'pv magazine Brasil: preços de sistemas fotovoltaicos no 1º semestre de 2026, pesquisa da Greener',
      url: 'http://www.pv-magazine-brasil.com/2026/09/25/sistemas-fotovoltaicos-ficam-ate-7-mais-caros-no-1o-semestre-de-2026-aponta-greener/',
    },
    {
      title: 'Aneel, dados abertos: componentes tarifárias das distribuidoras',
      url: 'https://dadosabertos.aneel.gov.br/dataset/componentes-tarifarias',
    },
    {
      title: 'Nasa Power: irradiação solar média de longo prazo em São Paulo',
      url: 'https://power.larc.nasa.gov/',
    },
  ],
  content: `
      <p class="lead">Em dezembro de 2026, cada kWh que a usina de um comércio paulistano manda para a rede vale R$ 0,66 de desconto na conta. Em janeiro de 2027, passa a valer R$ 0,44. Já o kWh que a empresa usa na hora, sem passar pelo medidor, continua valendo R$ 0,79.</p>

      <p>Essa diferença resume a resposta. <strong>Energia solar ainda vale a pena em 2027, mas o melhor projeto deixou de ser o maior.</strong> É o que combina com o que a empresa consome enquanto o sol brilha. Abaixo, a conta com tarifas oficiais, preços atuais e as duas regras que mudaram em dezembro.</p>

      <h2 id="o-que-muda-em-janeiro">O que muda em janeiro</h2>
      <p>A energia que sobra vai para a rede e volta como crédito. Só que o crédito não cobre a tarifa inteira. Duas cobranças ficam pelo caminho:</p>
      <ul>
        <li><strong>Fio B:</strong> a parte da tarifa que paga a rede da distribuidora. Quem pediu conexão a partir de 7 de janeiro de 2023 paga uma fatia que cresce todo ano: 60% em 2026, 75% em 2027 e 90% em 2028.</li>
        <li><strong>ECR, o Encargo de Complemento de Recursos:</strong> é a novidade. A Lei 15.269/2025 pôs um teto nos descontos pagos por todos os consumidores do país. O que passar do teto volta para quem recebe o desconto. Em 2027, o fator inicial para a geração distribuída é de <strong>52,9%</strong> do desconto que restou.</li>
      </ul>
      <p>A Aneel pode rever o fator durante o ano, com aviso de 15 dias e sem cobrança retroativa. E há um detalhe que muda o bolso: crédito de energia não paga o encargo. Mesmo quem compensa todo o consumo verá um valor na conta.</p>

      <figure class="blog-inline-figure infografico">
        <img src="/blog/infograficos/energia-solar-credito-2027.png" width="1200" height="1300" loading="lazy" alt="Gráfico comparando o valor de um kWh solar na Enel São Paulo: usado na hora vale 79 centavos; enviado à rede valia 66 centavos em 2026 e passa a valer 44 centavos em 2027, por causa do Fio B de 75 por cento e do ECR de 52,9 por cento" />
        <figcaption>
          <span>Figura 1: quanto vale 1 kWh solar para um comércio em baixa tensão (B3) na Enel São Paulo, sem impostos.</span>
          <span class="tag">Cálculo ElectROM com dados da Aneel</span>
        </figcaption>
      </figure>

      <h2 id="quem-paga">Quem paga o novo encargo e quem está fora</h2>
      <div class="overflow-x-auto my-6">
        <table>
          <thead><tr><th>Pedido de conexão</th><th>Fio B</th><th>ECR</th></tr></thead>
          <tbody>
            <tr><td>Até 7 de janeiro de 2023 (GD I)</td><td>Não paga até 31/12/2045</td><td>Não paga, salvo em distribuidoras com mercado abaixo de 700 GWh por ano</td></tr>
            <tr><td>A partir dessa data (GD II e GD III)</td><td>75% em 2027 e 90% em 2028, na regra geral da GD II</td><td>Paga desde janeiro de 2027</td></tr>
          </tbody>
        </table>
      </div>
      <p>Quem está no primeiro grupo tem um direito valioso e deve protegê-lo. Se a usina for ampliada, a parte nova entra na regra nova. Se o contrato com a distribuidora for encerrado, o benefício acaba. A troca de titular, por outro lado, mantém o direito.</p>

      <h2 id="conta-50-kwp">A conta de uma usina de 50 kWp</h2>
      <p>Um sistema de 50 kWp custava, em média, R$ 101 mil em junho de 2026, segundo a Greener. Em São Paulo, produz perto de 64.500 kWh por ano. O retorno depende de quanto dessa energia a empresa usa na hora:</p>
      <div class="overflow-x-auto my-6">
        <table>
          <thead><tr><th>Energia usada na hora</th><th>Economia no 1º ano</th><th>Retorno simples</th></tr></thead>
          <tbody>
            <tr><td>80%</td><td>R$ 46.470</td><td>2,2 anos</td></tr>
            <tr><td>50%</td><td>R$ 39.802</td><td>2,5 anos</td></tr>
            <tr><td>30%</td><td>R$ 35.357</td><td>2,9 anos</td></tr>
            <tr><td>Nada, tudo vira crédito</td><td>R$ 28.689</td><td>3,5 anos</td></tr>
          </tbody>
        </table>
      </div>
      <p>Repare no intervalo. A mesma usina, no mesmo telhado, rende R$ 17.781 a mais por ano para quem consome de dia. E há um limite que o vendedor raramente comenta: a empresa que fecha no sábado e no domingo manda para a rede a produção de dois dias em cada sete. São 29% da energia, no mínimo, virando crédito.</p>

      <div class="callout-box">
        <h4>O que essa conta inclui</h4>
        <p>Tarifa B3 da Enel São Paulo vigente até 03/07/2027, Fio B de 75% e ECR de 52,9%. Ela não inclui impostos, financiamento, manutenção nem reforço de telhado. Produção estimada em 1.290 kWh por kWp ao ano, com irradiação média de 4,53 kWh/m² por dia e perdas de 22%.</p>
      </div>

      <h2 id="media-tensao">E em média tensão?</h2>
      <p>Aqui muita proposta erra. A indústria com cabine primária paga menos pela energia do dia: R$ 0,45 por kWh fora da ponta na Enel São Paulo, contra R$ 0,79 do comércio em baixa tensão. O painel evita a compra de uma energia mais barata, então demora mais para se pagar.</p>
      <p>Uma usina de 300 kWp, a R$ 720 mil, com 80% da energia usada na hora, economiza cerca de R$ 167 mil por ano. O retorno simples fica em 4,3 anos. Continua sendo um bom investimento para um equipamento com vida útil acima de 25 anos, mas é quase o dobro do prazo do comércio.</p>

      <figure class="blog-inline-figure">
        <img src="/obras/SmartFitSolar.png" loading="lazy" alt="Vista aérea da usina solar de 145,2 kWp instalada pela ElectROM na cobertura de um centro comercial em Embu-Guaçu, São Paulo" />
        <figcaption>
          <span>Figura 2: usina de 145,2 kWp entregue pela ElectROM em Embu-Guaçu (SP).</span>
          <span class="tag">Obra ElectROM</span>
        </figcaption>
      </figure>

      <h2 id="5-de-abril">A data que está no calendário: 5 de abril de 2027</h2>
      <p>Usinas conectadas a partir de <strong>5 de abril de 2027</strong> entram direto na <a href="/blog/tarifa-hora-certa-empresas" class="text-brand-cyan hover:underline font-medium">Tarifa Hora Certa</a>, com preço diferente a cada horário e sem a opção de tarifa plana. A regra vale também para as unidades que recebem os créditos.</p>
      <p>O painel produz justamente nas horas mais baratas. Na usina de 50 kWp com metade da energia usada na hora, a economia do primeiro ano cai de R$ 39.802 para cerca de R$ 35.400. O projeto continua de pé, mas quem já tem orçamento aprovado ganha com a conexão antes dessa data. Conte com projeto, análise da distribuidora, obra e vistoria no prazo.</p>

      <h2 id="perguntas-do-orcamento">5 perguntas para fazer antes de assinar</h2>
      <ol>
        <li><strong>Quanto da geração vou usar na hora?</strong> A resposta deve vir da memória do medidor, hora a hora. Conta mensal não mostra isso.</li>
        <li><strong>A simulação já traz 75% do Fio B e o ECR?</strong> Proposta feita com as regras de 2026 promete um retorno que não vai acontecer.</li>
        <li><strong>Qual é a data prevista de conexão?</strong> Antes ou depois de 5 de abril de 2027, a tarifa é outra.</li>
        <li><strong>Qual produção por kWp foi usada?</strong> Em São Paulo, algo perto de 1.290 kWh ao ano é realista. Número bem maior pede explicação.</li>
        <li><strong>Quem assina a ART?</strong> O responsável técnico responde pelo telhado, pela proteção e pela ligação com a distribuidora.</li>
      </ol>

      <h2 id="quando-nao-vale">Quando não vale a pena</h2>
      <ul>
        <li>O consumo acontece quase todo à noite e não há plano de mudar a rotina.</li>
        <li>O telhado precisa de troca nos próximos anos, ou tem sombra de prédio vizinho.</li>
        <li>O imóvel é alugado e o contrato termina antes do retorno.</li>
        <li>A empresa paga muito por erro de contrato. Corrigir a <a href="/blog/demanda-contratada-como-calcular" class="text-brand-cyan hover:underline font-medium">demanda contratada</a> ou a <a href="/blog/energia-reativa-excedente-banco-de-capacitores" class="text-brand-cyan hover:underline font-medium">energia reativa</a> custa menos e rende antes.</li>
      </ul>
      <p>Se o seu caso não está nessa lista, o próximo passo é medir. A <a href="/solucoes/energias-renovaveis" class="text-brand-cyan hover:underline font-medium">equipe de energias renováveis da ElectROM</a> dimensiona a usina pela sua curva de consumo, com as regras de 2027 já na conta.</p>
    `,
};
