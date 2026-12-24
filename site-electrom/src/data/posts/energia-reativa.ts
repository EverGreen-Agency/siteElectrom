import type { BlogPostItem } from '../blogPosts';

export const energiaReativa: BlogPostItem = {
  id: 'art-energia-reativa-2026',
  slug: 'energia-reativa-excedente-banco-de-capacitores',
  title: 'Energia reativa excedente: R$ 2.377 por mês que não acendem uma lâmpada',
  seoTitle: 'Energia reativa excedente: como zerar com capacitores',
  excerpt:
    'Entenda a cobrança de energia reativa, calcule quanto ela custa, dimensione o banco de capacitores e evite o erro que queima fusível e piora a rede da empresa.',
  date: '24/12/2026',
  readTime: '8 min de leitura',
  author: {
    name: 'Equipe de Engenharia ElectROM',
    role: 'Engenharia de Energias',
    avatar: '/ElectROM - Horizontal.png',
  },
  category: { id: 'engenharia-de-energias', name: 'Engenharia de Energias' },
  image: '/blog/energia-reativa-banco-capacitores.jpg',
  tags: ['Energia reativa', 'Banco de capacitores', 'Fator de potência', 'Harmônicas', 'Conta de energia'],
  featured: false,
  status: 'published',
  tableOfContents: [
    { id: 'o-que-e', title: 'O que é energia reativa excedente' },
    { id: 'quanto-custa', title: 'Quanto custa por mês' },
    { id: 'horarios', title: 'O horário muda a cobrança' },
    { id: 'dimensionar', title: 'Como dimensionar o banco' },
    { id: 'harmonicas', title: 'Quando o capacitor piora tudo' },
    { id: 'passo-a-passo', title: 'Passo a passo para zerar' },
  ],
  keyTakeaways: [
    'A distribuidora cobra energia reativa quando o fator de potência fica abaixo de 0,92 em qualquer hora do mês.',
    'Só empresas do Grupo A pagam. A cobrança é proibida para o Grupo B, de baixa tensão.',
    'Com 50 mil kWh por mês e fator de potência de 0,80, a cobrança chega a R$ 2.377 por mês na Enel São Paulo.',
    'De madrugada a regra se inverte: capacitor ligado sem carga também gera cobrança.',
    'Em instalações com muitos inversores e lâmpadas LED, um banco comum pode mais que dobrar a distorção da tensão. Meça as harmônicas antes de comprar.',
  ],
  metrics: [
    { label: 'Limite sem cobrança', value: '0,92', description: 'Fator de potência mínimo, verificado hora a hora, para unidades do Grupo A' },
    { label: 'Custo com FP 0,80', value: 'R$ 28.526', description: 'Por ano, para 50 mil kWh mensais na área da Enel São Paulo, sem impostos' },
    { label: 'Risco com harmônicas', value: '5,9% → 13,1%', description: 'Distorção de tensão após instalar um banco comum, em exemplo publicado por O Setor Elétrico' },
  ],
  faq: [
    {
      question: 'O que é energia reativa excedente na conta de luz?',
      answer:
        'É a parte da energia usada para criar o campo magnético de motores e transformadores que passou do limite permitido. Ela circula pela rede sem virar trabalho, ocupa cabos e transformadores e é cobrada quando o fator de potência fica abaixo de 0,92.',
    },
    {
      question: 'Quem é de baixa tensão paga energia reativa?',
      answer:
        'Não. A Resolução Normativa 1.000/2021 da Aneel proíbe cobrar energia reativa excedente de unidades do Grupo B. A cobrança vale para o Grupo A, inclusive para quem é do Grupo A e optou por pagar com a tarifa do Grupo B.',
    },
    {
      question: 'Banco de capacitores diminui o consumo de energia?',
      answer:
        'Quase nada. Ele elimina a cobrança de reativa, libera capacidade em cabos e transformadores e reduz um pouco as perdas internas. Os kWh usados pelas máquinas continuam praticamente os mesmos. Desconfie de aparelhos que prometem cortar a conta de casa com capacitor.',
    },
    {
      question: 'Por que apareceu cobrança de reativa depois que instalei energia solar?',
      answer:
        'A usina reduz a energia ativa comprada da rede, mas a reativa continua vindo da distribuidora. A proporção piora e o fator de potência medido cai. O ajuste pode ser feito nos inversores solares ou com um banco de capacitores redimensionado.',
    },
    {
      question: 'Quantos kvar preciso para corrigir o fator de potência?',
      answer:
        'Multiplique a potência ativa, em kW, pelo fator da tabela. Para sair de 0,80 e chegar a 0,95, o fator é 0,42: uma carga de 150 kW pede cerca de 63 kvar. O projeto deve usar a medição hora a hora, e não a média do mês.',
    },
  ],
  sources: [
    {
      title: 'Resolução Normativa Aneel nº 1.000/2021 (artigos 302 a 304)',
      url: 'https://www.in.gov.br/en/web/dou/-/resolucao-normativa-aneel-n-1.000-de-7-de-dezembro-de-2021-368359651',
    },
    {
      title: 'O Setor Elétrico: banco de capacitores e harmônicas, quando a correção do fator de potência piora a qualidade da energia (13/10/2026)',
      url: 'https://www.osetoreletrico.com.br/banco-de-capacitores-e-harmonicas-quando-a-correcao-do-fator-de-potencia-piora-a-qualidade-da-energia/',
    },
    {
      title: 'ABB: correção de fator de potência e harmônicas em instalações elétricas',
      url: 'https://new.abb.com/news/pt-br/detail/105902/correcao-de-fator-de-potencia-e-harmonicas-em-instalacoes-eletricas',
    },
    {
      title: 'Aneel, dados abertos: tarifas homologadas das distribuidoras (Enel São Paulo, tarifa de energia do subgrupo B1)',
      url: 'https://dadosabertos.aneel.gov.br/dataset/tarifas-distribuidoras-energia-eletrica',
    },
  ],
  content: `
      <p class="lead">Uma fábrica consome 50 mil kWh por mês e tem fator de potência de 0,80. Na conta dela existe uma linha de R$ 2.377 que não move um motor nem acende uma lâmpada. Em um ano, são R$ 28.526. A boa notícia: essa linha pode ir a zero.</p>

      <p>A cobrança se chama <strong>energia reativa excedente</strong>. Ela tem solução conhecida, o banco de capacitores, e uma armadilha pouco comentada, as harmônicas. Vamos às duas.</p>

      <h2 id="o-que-e">O que é energia reativa excedente</h2>
      <p>Motores, transformadores e reatores só funcionam com um campo magnético. A energia que cria esse campo vai e volta pela rede sem virar trabalho: é a reativa. Ela não gira nada, mas ocupa espaço nos cabos e nos transformadores.</p>
      <p>O <strong>fator de potência</strong> mede a proporção. Com 1,00, toda a energia vira trabalho. Com 0,80, uma parte relevante só passeia pela rede. No Brasil, o mínimo sem cobrança é <strong>0,92</strong>, e a conta é feita hora a hora. Um único turno ruim já aparece na fatura.</p>
      <p>A regra vale para o Grupo A, de média e alta tensão. A Aneel proíbe a cobrança para o Grupo B, onde estão as casas e o pequeno comércio.</p>

      <h2 id="quanto-custa">Quanto custa por mês</h2>
      <p>A distribuidora calcula a energia que faltou para chegar a 0,92 e cobra pela parcela de energia da tarifa residencial. Na Enel São Paulo, ela é de R$ 0,317 por kWh, sem impostos. Para uma empresa que consome 50 mil kWh por mês:</p>

      <figure class="blog-inline-figure infografico">
        <img src="/blog/infograficos/energia-reativa-custo.png" width="1200" height="1290" loading="lazy" alt="Gráfico de barras com o custo mensal da energia reativa para 50 mil kWh: 352 reais com fator de potência 0,90; 720 com 0,88; 1.305 com 0,85; 2.377 com 0,80; 3.592 com 0,75 e 4.981 com 0,70" />
        <figcaption>
          <span>Figura 1: custo mensal da reativa excedente para 50 mil kWh, conforme o fator de potência.</span>
          <span class="tag">Cálculo ElectROM</span>
        </figcaption>
      </figure>

      <p>Repare que o custo não cresce em linha reta. De 0,90 para 0,85, ele quase quadruplica. A tabela supõe um fator de potência constante; a conta real soma cada hora do mês. Quando a reativa também empurra a potência acima do contrato, pode surgir uma segunda linha, a de demanda reativa excedente.</p>

      <h2 id="horarios">O horário muda a cobrança</h2>
      <p>Aqui está um erro clássico. A empresa instala o banco, zera a cobrança do dia e, no mês seguinte, começa a pagar de madrugada. A regra tem dois períodos:</p>
      <div class="overflow-x-auto my-6">
        <table>
          <thead><tr><th>Período</th><th>O que é cobrado</th><th>Causa comum</th></tr></thead>
          <tbody>
            <tr><td>Seis horas seguidas entre 23h30 e 6h30, definidas pela distribuidora</td><td>Reativa capacitiva</td><td>Capacitor ligado com a fábrica parada</td></tr>
            <tr><td>As outras 18 horas</td><td>Reativa indutiva</td><td>Motores com pouca carga e transformadores vazios</td></tr>
          </tbody>
        </table>
      </div>
      <p>Por isso o banco precisa ligar e desligar conforme a carga. Banco fixo só serve para equipamento que nunca para.</p>

      <h2 id="dimensionar">Como dimensionar o banco de capacitores</h2>
      <p>A conta de partida é simples: potência ativa, em kW, vezes o fator da tabela. O resultado sai em kvar. Projetos costumam mirar 0,95 para ter folga sobre o limite.</p>
      <div class="overflow-x-auto my-6">
        <table>
          <thead><tr><th>Fator de potência atual</th><th>Para chegar a 0,92</th><th>Para chegar a 0,95</th></tr></thead>
          <tbody>
            <tr><td>0,70</td><td>0,59</td><td>0,69</td></tr>
            <tr><td>0,75</td><td>0,46</td><td>0,55</td></tr>
            <tr><td>0,80</td><td>0,32</td><td>0,42</td></tr>
            <tr><td>0,85</td><td>0,19</td><td>0,29</td></tr>
            <tr><td>0,88</td><td>0,11</td><td>0,21</td></tr>
            <tr><td>0,90</td><td>0,06</td><td>0,16</td></tr>
          </tbody>
        </table>
      </div>
      <p>Exemplo: 150 kW com fator de potência de 0,80, para chegar a 0,95. São 150 x 0,42, ou cerca de 63 kvar. O projeto divide esse total em estágios, para acompanhar a carga ao longo do dia.</p>

      <h2 id="harmonicas">Quando o capacitor piora tudo</h2>
      <p>Inversores de frequência, lâmpadas LED, computadores e nobreaks puxam uma corrente deformada, cheia de harmônicas. O capacitor e o transformador, juntos, podem entrar em ressonância com elas. É o balanço empurrado no ritmo certo: cada empurrão leva mais alto.</p>
      <p>A revista O Setor Elétrico publicou em outubro de 2026 um exemplo com transformador de 1.000 kVA e banco de 300 kvar:</p>
      <div class="overflow-x-auto my-6">
        <table>
          <thead><tr><th>Situação</th><th>Distorção da tensão</th></tr></thead>
          <tbody>
            <tr><td>Sem banco de capacitores</td><td>5,9%</td></tr>
            <tr><td>Com banco comum</td><td>13,1%</td></tr>
            <tr><td>Com banco e reator de dessintonia de 7%</td><td>4,2%</td></tr>
          </tbody>
        </table>
      </div>
      <p>O banco certo melhora a rede. O errado mais que dobra o problema. Os sinais aparecem rápido: fusíveis que queimam sem motivo, capacitores estufados, disjuntores que desarmam e placas eletrônicas com defeito repetido.</p>

      <div class="callout-box">
        <h4>Regra prática para o pedido de compra</h4>
        <p>Meça antes, sem os capacitores ligados. Se a distorção de corrente passar de 10%, ou a de tensão passar de 3%, peça banco com reator de dessintonia. É o critério de fabricante citado no artigo de O Setor Elétrico.</p>
      </div>

      <h2 id="passo-a-passo">Passo a passo para zerar a cobrança</h2>
      <ol>
        <li><strong>Olhe as 12 últimas contas.</strong> Procure as linhas de energia reativa excedente e de demanda reativa. Anote mês a mês.</li>
        <li><strong>Peça a memória do medidor.</strong> Ela mostra em quais horas o fator de potência caiu. Às vezes, um único equipamento explica tudo.</li>
        <li><strong>Meça as harmônicas.</strong> Um analisador de energia instalado por alguns dias responde se o banco pode ser comum.</li>
        <li><strong>Dimensione por estágios.</strong> O controlador liga só o que a carga pede e desliga tudo de madrugada.</li>
        <li><strong>Confira a primeira conta depois da obra.</strong> As duas linhas devem sumir. Se não sumirem, o ajuste é no controlador.</li>
      </ol>
      <p>Se a sua conta também traz a palavra "ultrapassagem", o problema é outro: veja como calcular a <a href="/blog/demanda-contratada-como-calcular" class="text-brand-cyan hover:underline font-medium">demanda contratada</a>. Para medir e projetar o banco, fale com a equipe de <a href="/solucoes/engenharia-de-energias" class="text-brand-cyan hover:underline font-medium">engenharia de energias da ElectROM</a>.</p>
    `,
};
