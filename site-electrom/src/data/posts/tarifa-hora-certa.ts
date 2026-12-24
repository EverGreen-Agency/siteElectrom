import type { BlogPostItem } from '../blogPosts';

export const tarifaHoraCerta: BlogPostItem = {
  id: 'art-tarifa-hora-certa-2026',
  slug: 'tarifa-hora-certa-empresas',
  title: 'Tarifa Hora Certa: a conta da sua empresa vai depender do relógio',
  seoTitle: 'Tarifa Hora Certa para empresas: quem entra e quanto muda',
  excerpt:
    'A partir de abril de 2028, o mesmo kWh vai custar quase o dobro no início da noite. Quem entra primeiro já está sendo decidido pelas contas de 2026. Veja a simulação para 7 tipos de negócio.',
  date: '24/12/2026',
  readTime: '9 min de leitura',
  author: {
    name: 'Equipe de Engenharia ElectROM',
    role: 'Engenharia de Energias',
    avatar: '/ElectROM - Horizontal.png',
  },
  category: { id: 'consultoria-de-energia', name: 'Consultoria de Energia' },
  image: '/blog/tarifa-hora-certa.jpg',
  tags: ['Tarifa Hora Certa', 'Tarifa Branca', 'Horário de ponta', 'Aneel', 'Pequenas empresas'],
  featured: true,
  status: 'published',
  tableOfContents: [
    { id: 'o-que-muda', title: 'O que muda na conta' },
    { id: 'minha-empresa-entra', title: 'Sua empresa entra?' },
    { id: 'quanto-muda', title: 'Quanto muda em 7 negócios' },
    { id: 'preco-por-distribuidora', title: 'Preço por distribuidora' },
    { id: 'energia-solar', title: 'Quem tem ou quer solar' },
    { id: 'o-que-fazer', title: 'O que fazer agora' },
  ],
  keyTakeaways: [
    'Em abril de 2028 entram as unidades de baixa tensão que consumiram, em média, 1.800 kWh por mês ou mais ao longo de 2026.',
    'Na área da Enel São Paulo, o kWh do comércio quase dobra nas três horas de ponta e cai 13% no resto do dia, nos fins de semana e nos feriados.',
    'Quem usa menos de 9% da energia no horário de ponta tende a pagar menos. Acima disso, tende a pagar mais.',
    'Dá para manter o preço único por até três anos, pagando de 3,4% a 5,2% a mais que hoje.',
    'Oficinas, indústrias de um turno e escritórios podem pedir a tarifa por horário agora, sem esperar 2028.',
  ],
  metrics: [
    { label: 'Horário de ponta', value: '+98%', description: 'Preço do kWh comercial das 17h30 às 20h30, na Enel São Paulo, contra a tarifa única de hoje' },
    { label: 'Resto do dia', value: '-13%', description: 'Preço fora de ponta, que também vale em todo o fim de semana e nos feriados nacionais' },
    { label: 'Linha de corte', value: '1.800 kWh', description: 'Média mensal de 2026 que coloca a empresa na primeira etapa, em abril de 2028' },
  ],
  video: {
    src: '/videos/tarifa-hora-certa.mp4',
    poster: '/videos/tarifa-hora-certa.jpg',
    title: 'O kWh que quase dobra de preço às 17h30',
    description:
      'Em um minuto e meio: o que é a Tarifa Hora Certa, quais empresas entram em 2028 e as duas contas que mostram se a sua ganha ou perde.',
    duration: 'PT1M31S',
    transcript: [
      'Às 17h30, a energia da sua empresa pode quase dobrar de preço. O nome da regra é Tarifa Hora Certa, publicada no Diário Oficial em 22 de dezembro.',
      'Hoje, o comércio paga um preço só, o dia inteiro. Na Enel São Paulo, 79 centavos o quilowatt-hora. Com a regra nova, o dia útil passa a ter três preços. Na maior parte do tempo, cai para 69 centavos. Mas, das 17h30 às 20h30, sobe para R$ 1,56.',
      'Só que isso não é ruim para todo mundo. No estudo da Aneel, 62% das pequenas indústrias pagariam menos, sem mudar nada.',
      'Nós simulamos sete negócios, com o mesmo consumo. A oficina que fecha às 17h economiza 9%. O restaurante paga 6% a mais. E a academia, 15%. A diferença está em quanto cada um gasta naquelas três horas.',
      'Agora, preste atenção na data. A cobrança começa em abril de 2028. Mas quem entra é decidido pelo consumo de 2026. Se a sua média for de 1.800 kWh por mês, ou mais, a sua empresa entra na primeira etapa. E quem ligar energia solar a partir de 5 de abril de 2027 entra direto, com qualquer consumo.',
      'Então, faça duas contas. A média das faturas de 2026 mostra se você entra. E a energia usada entre 17h30 e 20h30 mostra se você ganha ou perde. O passo a passo completo está no blog da ElectROM.',
    ],
  },
  faq: [
    {
      question: 'Quando começa a Tarifa Hora Certa para empresas?',
      answer:
        'O enquadramento automático começa em 1º de abril de 2028 para unidades de baixa tensão com média de 1.800 kWh por mês ou mais em 2026. Em abril de 2029 entram as que tiverem média de 1.000 kWh em 2027, e em abril de 2031 as que tiverem média de 500 kWh em 2028.',
    },
    {
      question: 'Qual é o horário de ponta em São Paulo?',
      answer:
        'Na área da Enel São Paulo, a ponta vai das 17h30 às 20h30 em dias úteis. O horário intermediário cobre a hora anterior (16h30 às 17h30) e a hora seguinte (20h30 às 21h30). Cada distribuidora tem o próprio horário, definido pela Aneel.',
    },
    {
      question: 'Minha empresa pode recusar a Tarifa Hora Certa?',
      answer:
        'Pode adiar. Quem for enquadrado automaticamente pode escolher a Tarifa Plana Temporária, com preço único o dia todo, entre 3,4% e 5,2% acima da tarifa convencional. A opção vale por até três anos a partir do início de cada etapa. Depois disso, a cobrança passa a ser por horário.',
    },
    {
      question: 'Reduzir o consumo em 2027 tira minha empresa da primeira etapa?',
      answer:
        'Não. A etapa de abril de 2028 olha só para as leituras feitas entre 1º de janeiro e 31 de dezembro de 2026. A resolução também diz que mudar o consumo ou trocar o titular da conta depois disso não desfaz o enquadramento.',
    },
    {
      question: 'Empresa em média tensão, com cabine primária, entra na regra?',
      answer:
        'Em geral, não. O Grupo A já paga por horário nas modalidades verde e azul. A exceção é a unidade do Grupo A que optou por ser faturada como Grupo B: essa segue o mesmo calendário da baixa tensão.',
    },
    {
      question: 'Quem paga pelo medidor novo?',
      answer: 'A distribuidora. Segundo a Aneel, a instalação ou adaptação dos medidores que registram o consumo por horário é investimento da distribuidora de energia.',
    },
  ],
  sources: [
    {
      title: 'Aneel: entenda o que muda na sua conta de energia com a aprovação da Tarifa Hora Certa (11/12/2026)',
      url: 'https://www.gov.br/aneel/pt-br/assuntos/noticias/2026/entenda-o-que-muda-na-sua-conta-de-energia-com-a-aprovacao-da-tarifa-hora-certa',
    },
    {
      title: 'Aneel: como fica a Tarifa Hora Certa para quem tem geração própria (11/12/2026)',
      url: 'https://www.gov.br/aneel/pt-br/assuntos/noticias/2026/como-fica-a-tarifa-hora-certa-para-quem-tem-geracao-propria',
    },
    {
      title: 'Resolução Normativa Aneel nº 1.192/2026, Diário Oficial da União de 22/12/2026, p. 217 e 218',
      url: 'https://pesquisa.in.gov.br/imprensa/jsp/visualiza/index.jsp?data=22/12/2026&jornal=515&pagina=217',
    },
    {
      title: 'Aneel, dados abertos: tarifas homologadas das distribuidoras de energia elétrica',
      url: 'https://dadosabertos.aneel.gov.br/dataset/tarifas-distribuidoras-energia-eletrica',
    },
    {
      title: 'Enel São Paulo: horários de ponta, intermediário e fora de ponta',
      url: 'https://www.enel.com.br/pt-saopaulo/simulador-tarifa-branca.html',
    },
    {
      title: 'Resolução Normativa Aneel nº 1.000/2021, artigos 222 a 224 (adesão e retorno)',
      url: 'https://www.in.gov.br/en/web/dou/-/resolucao-normativa-aneel-n-1.000-de-7-de-dezembro-de-2021-368359651',
    },
  ],
  content: `
      <p class="lead">Duas empresas na mesma rua. Os mesmos equipamentos, os mesmos 3.000 kWh por mês. Hoje, as duas pagam a mesma conta. Em abril de 2028, uma pode pagar R$ 218 a menos e a outra, R$ 361 a mais. A diferença vai estar no relógio.</p>

      <p>Em 11 de dezembro de 2026, a Aneel aprovou a <strong>Tarifa Hora Certa</strong>. Ela é a antiga Tarifa Branca com nome novo e uma mudança de fundo: deixa de ser opcional para quem consome mais. Fizemos a conta com as tarifas oficiais de São Paulo para mostrar quem ganha, quem perde e o que dá para fazer antes.</p>

      <h2 id="o-que-muda">O que muda na conta</h2>
      <p>Hoje, o comércio e a pequena indústria em baixa tensão pagam um preço só, a qualquer hora. Na Tarifa Hora Certa, o dia útil passa a ter três preços:</p>
      <ul>
        <li><strong>Ponta:</strong> três horas seguidas, em geral no início da noite. É a energia mais cara do dia.</li>
        <li><strong>Intermediário:</strong> uma hora antes e uma hora depois da ponta.</li>
        <li><strong>Fora de ponta:</strong> todas as outras horas, com preço menor que o de hoje.</li>
      </ul>
      <p>Aos sábados, domingos e feriados nacionais, vale o preço mais baixo nas 24 horas.</p>

      <figure class="blog-inline-figure infografico">
        <img src="/blog/infograficos/tarifa-hora-certa-horarios.png" width="1200" height="1340" loading="lazy" alt="Gráfico com as 24 horas de um dia útil na Enel São Paulo: fora de ponta a 69 centavos o kWh, intermediário a 1 real e 3 centavos e ponta, das 17h30 às 20h30, a 1 real e 56 centavos" />
        <figcaption>
          <span>Figura 1: preço do kWh para comércio e pequena indústria (B3) na Enel São Paulo, sem impostos, vigente até 03/07/2027.</span>
          <span class="tag">Dados: Aneel</span>
        </figcaption>
      </figure>

      <h2 id="minha-empresa-entra">Sua empresa entra? A resposta está nas contas de 2026</h2>
      <p>Este é o ponto que quase ninguém notou. A primeira etapa começa em 2028, mas quem entra nela é definido pelo consumo de <strong>2026</strong>. O texto da resolução é claro: valem as leituras feitas entre 1º de janeiro e 31 de dezembro.</p>
      <div class="overflow-x-auto my-6">
        <table>
          <thead><tr><th>Entra em</th><th>Média mensal igual ou acima de</th><th>Ano que conta</th></tr></thead>
          <tbody>
            <tr><td>1º de abril de 2028</td><td>1.800 kWh</td><td>2026</td></tr>
            <tr><td>1º de abril de 2029</td><td>1.000 kWh</td><td>2027</td></tr>
            <tr><td>1º de abril de 2031</td><td>500 kWh</td><td>2028</td></tr>
          </tbody>
        </table>
      </div>
      <p>Para saber onde sua empresa está, pegue as contas de 2026, some os kWh e divida pelo número de contas. Quem teve menos de seis leituras no ano é avaliado no ano seguinte.</p>
      <p>Ficam fora da mudança automática as famílias da Tarifa Social e do Desconto Social, a iluminação pública e o sistema pré-pago. Empresas do Grupo A que escolheram pagar como Grupo B entram na regra.</p>

      <h2 id="quanto-muda">Quanto muda: 7 negócios com o mesmo consumo</h2>
      <p>Simulamos sete rotinas de trabalho com o mesmo consumo, 3.000 kWh por mês, nas tarifas atuais da Enel São Paulo. Na tarifa única, todos pagam R$ 2.368, sem impostos.</p>

      <figure class="blog-inline-figure infografico">
        <img src="/blog/infograficos/tarifa-hora-certa-negocios.png" width="1200" height="1350" loading="lazy" alt="Gráfico de barras com a variação da conta em sete negócios: oficina ou indústria de um turno menos 9,2 por cento, escritório menos 2,6, padaria mais 1,3, mercado mais 1,4, loja de rua mais 2,3, restaurante mais 6,3 e academia mais 15,2 por cento" />
        <figcaption>
          <span>Figura 2: variação da conta ao trocar a tarifa única pela Tarifa Hora Certa, sem mudar nenhum hábito.</span>
          <span class="tag">Simulação ElectROM</span>
        </figcaption>
      </figure>

      <div class="overflow-x-auto my-6">
        <table>
          <thead><tr><th>Negócio</th><th>Energia usada na ponta</th><th>Conta por horário</th><th>Diferença</th></tr></thead>
          <tbody>
            <tr><td>Oficina ou indústria, 7h às 17h</td><td>1,6%</td><td>R$ 2.150</td><td>-9,2%</td></tr>
            <tr><td>Escritório, 8h às 18h</td><td>6,1%</td><td>R$ 2.306</td><td>-2,6%</td></tr>
            <tr><td>Padaria, todos os dias até as 21h</td><td>10,7%</td><td>R$ 2.399</td><td>+1,3%</td></tr>
            <tr><td>Mercado com câmara fria</td><td>10,5%</td><td>R$ 2.402</td><td>+1,4%</td></tr>
            <tr><td>Loja de rua, 9h às 19h</td><td>11,1%</td><td>R$ 2.423</td><td>+2,3%</td></tr>
            <tr><td>Restaurante com jantar</td><td>14,5%</td><td>R$ 2.517</td><td>+6,3%</td></tr>
            <tr><td>Academia, 6h às 23h</td><td>20,9%</td><td>R$ 2.729</td><td>+15,2%</td></tr>
          </tbody>
        </table>
      </div>

      <p>Há uma regra simples por trás dos números: <strong>se menos de 9 em cada 100 kWh são usados na ponta, a conta tende a cair</strong>. Foi por isso que o estudo da Aneel apontou redução para 62% das pequenas indústrias e 53% dos comércios, sem mudar nada na rotina.</p>

      <div class="callout-box">
        <h4>Como lemos esses números</h4>
        <p>São perfis típicos, montados hora a hora para comparar rotinas. A sua curva real pode ser diferente. Em um projeto, usamos a memória do medidor ou um analisador de energia instalado por uma ou duas semanas.</p>
      </div>

      <h2 id="preco-por-distribuidora">O preço da ponta em cada distribuidora</h2>
      <p>Valores em reais por kWh para a classe B3 (comércio, serviços e indústria em baixa tensão), sem impostos nem bandeira:</p>
      <div class="overflow-x-auto my-6">
        <table>
          <thead><tr><th>Distribuidora</th><th>Hoje</th><th>Fora de ponta</th><th>Intermediário</th><th>Ponta</th><th>Ponta x hoje</th></tr></thead>
          <tbody>
            <tr><td>Enel São Paulo</td><td>0,789</td><td>0,685</td><td>1,032</td><td>1,559</td><td>+98%</td></tr>
            <tr><td>CPFL Paulista</td><td>0,739</td><td>0,641</td><td>0,931</td><td>1,380</td><td>+87%</td></tr>
            <tr><td>EDP São Paulo</td><td>0,802</td><td>0,701</td><td>1,031</td><td>1,549</td><td>+93%</td></tr>
            <tr><td>Neoenergia Elektro</td><td>0,892</td><td>0,769</td><td>1,204</td><td>1,826</td><td>+105%</td></tr>
            <tr><td>Cemig</td><td>0,903</td><td>0,759</td><td>1,182</td><td>1,785</td><td>+98%</td></tr>
          </tbody>
        </table>
      </div>
      <p>São as tarifas homologadas pela Aneel e em vigor em dezembro de 2026, publicadas ainda com o nome de Tarifa Branca. Os valores de 2028 serão outros, mas a proporção entre os horários dá uma boa medida do que vem.</p>

      <h2 id="energia-solar">Quem tem ou quer energia solar precisa olhar uma data: 5 de abril de 2027</h2>
      <p>Usinas conectadas a partir de <strong>5 de abril de 2027</strong> entram direto na Tarifa Hora Certa, com qualquer consumo e sem a opção da tarifa plana. A regra alcança também as unidades que recebem os créditos dessas usinas.</p>
      <p>O motivo é o horário: o painel produz ao meio-dia, quando a energia vale menos, e a empresa consome no início da noite, quando vale mais. O crédito gerado de dia passa a cobrir uma parte menor do consumo da ponta. No estudo da Aneel, 66% das unidades com geração própria teriam aumento em 2028, com média de R$ 118 por mês. Já entre as que usam até 6% da energia na ponta, quase nove em cada dez não teriam aumento.</p>
      <p>Isso não derruba o investimento em energia solar, mas muda o projeto. Orientação dos painéis, consumo durante o dia e bateria passam a pesar no retorno. Explicamos essa conta em <a href="/blog/energia-solar-vale-a-pena" class="text-brand-cyan hover:underline font-medium">energia solar vale a pena em 2027?</a></p>

      <h2 id="o-que-fazer">O que fazer agora, em ordem</h2>
      <ol>
        <li><strong>Calcule a média de 2026.</strong> Se passar de 1.800 kWh, sua empresa está na primeira etapa.</li>
        <li><strong>Descubra quanto você usa entre 17h30 e 20h30.</strong> É o número que decide se a mudança ajuda ou atrapalha.</li>
        <li><strong>Funciona em horário comercial? Peça a mudança já.</strong> A adesão é voluntária hoje, a distribuidora tem até 30 dias para atender e você pode voltar atrás. Quem volta só pode aderir de novo depois de 180 dias.</li>
        <li><strong>Trabalha à noite? Tire da ponta o que não precisa estar lá.</strong> Resfrie a câmara fria antes das 16h30, programe o aquecimento de água, a bomba, o compressor e a recarga de veículos para depois das 21h30.</li>
        <li><strong>Só depois pense em equipamento.</strong> Bateria e correção de instalações entram quando a mudança de rotina não resolve.</li>
      </ol>
      <p>Outra porta se abre em 25 de novembro de 2027, quando comércio e indústria em baixa tensão poderão escolher de quem compram energia. O <a href="/blog/abertura-baixa-tensao-guia-gestor-comercial" class="text-brand-cyan hover:underline font-medium">guia da abertura do mercado para a baixa tensão</a> mostra como as duas mudanças se combinam.</p>
      <p>A distribuidora vai avisar cada cliente com pelo menos 30 dias de antecedência e mostrar, em três contas, quanto ele pagaria no novo modelo. Quem já souber o próprio perfil vai usar esse prazo para decidir, e não para entender. Se quiser essa resposta antes, a <a href="/solucoes/consultoria-de-energia" class="text-brand-cyan hover:underline font-medium">consultoria de energia da ElectROM</a> faz a simulação a partir das suas contas.</p>
    `,
};
