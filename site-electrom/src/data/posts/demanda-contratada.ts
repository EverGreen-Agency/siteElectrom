import type { BlogPostItem } from '../blogPosts';

export const demandaContratada: BlogPostItem = {
  id: 'art-demanda-contratada-2026',
  slug: 'demanda-contratada-como-calcular',
  title: 'Demanda contratada: como um quilowatt a mais custou R$ 628',
  seoTitle: 'Demanda contratada: como calcular e evitar a multa',
  excerpt:
    'Contrato alto demais paga por energia que ninguém usa. Baixo demais, cada quilowatt a mais sai pelo preço de três. Veja como achar o valor certo com as 12 últimas contas.',
  date: '24/12/2026',
  readTime: '8 min de leitura',
  author: {
    name: 'Equipe de Engenharia ElectROM',
    role: 'Consultoria de Energia',
    avatar: '/ElectROM - Horizontal.png',
  },
  category: { id: 'consultoria-de-energia', name: 'Consultoria de Energia' },
  image: '/blog/demanda-contratada.jpg',
  tags: ['Demanda contratada', 'Ultrapassagem de demanda', 'Grupo A', 'Média tensão', 'Conta de energia'],
  featured: false,
  status: 'published',
  tableOfContents: [
    { id: 'o-que-e', title: 'O que é demanda contratada' },
    { id: 'o-que-a-conta-cobra', title: 'O que a conta cobra' },
    { id: 'como-calcular', title: 'Como calcular a demanda certa' },
    { id: 'prazos', title: 'Prazos para mudar o contrato' },
    { id: 'baixar-o-pico', title: 'Como baixar o pico' },
    { id: 'por-onde-comecar', title: 'Por onde começar' },
  ],
  keyTakeaways: [
    'Demanda contratada é a potência, em kW, que a distribuidora reserva para a empresa. Ela é paga todo mês, usada ou não.',
    'Até 5% acima do contrato, a empresa paga só o que mediu. Passou disso, paga uma multa de duas tarifas sobre todo o excesso.',
    'Somando a cobrança normal, cada quilowatt acima do contrato custa três tarifas.',
    'Em nossa simulação, errar o contrato em cerca de 45 kW, para cima ou para baixo, custou de R$ 8 mil a R$ 9 mil por ano.',
    'Reduzir a demanda exige pedido com 90 dias de antecedência e só pode ser feito uma vez a cada 12 meses.',
  ],
  metrics: [
    { label: 'Tolerância', value: '5%', description: 'Folga acima do contrato antes da cobrança de ultrapassagem, para consumidores' },
    { label: 'Custo do excesso', value: '3 tarifas', description: 'Uma da cobrança normal mais duas da multa, por quilowatt acima do contrato' },
    { label: 'Aviso para reduzir', value: '90 dias', description: 'Antecedência mínima do pedido em média tensão (subgrupos A4 e AS)' },
  ],
  faq: [
    {
      question: 'O que é demanda contratada?',
      answer:
        'É a potência, em quilowatts, que a distribuidora deve deixar sempre disponível para uma empresa ligada em média ou alta tensão. O valor é fixado em contrato e cobrado todo mês, mesmo que a empresa use menos.',
    },
    {
      question: 'Qual é a multa por ultrapassagem de demanda?',
      answer:
        'Quando a demanda medida passa de 105% da contratada, a distribuidora cobra duas vezes a tarifa de demanda sobre toda a diferença, além da cobrança normal. Com a tarifa de R$ 19,04 por kW da Enel São Paulo, cada quilowatt excedente sai por R$ 57,12.',
    },
    {
      question: 'Posso reduzir a demanda contratada quando quiser?',
      answer:
        'O pedido precisa de 90 dias de antecedência em média tensão, e só é aceita uma redução a cada 12 meses. A exceção são as medidas de eficiência energética e a instalação de geração própria, que têm regra específica. Se a distribuidora fez obra para atender a empresa há menos de cinco anos, pode haver ressarcimento.',
    },
    {
      question: 'Energia solar reduz a demanda contratada?',
      answer:
        'Nem sempre. O medidor registra o maior valor em intervalos de 15 minutos. Basta uma nuvem no momento em que as máquinas estão ligadas para o pico voltar ao valor antigo. O contrato só deve cair depois de medir a operação com a usina funcionando.',
    },
    {
      question: 'Quem compra energia no mercado livre ainda paga demanda?',
      answer:
        'Sim. No mercado livre a empresa escolhe de quem compra a energia, mas o uso da rede continua contratado com a distribuidora. A demanda e a multa por ultrapassagem seguem as mesmas regras.',
    },
  ],
  sources: [
    {
      title: 'Resolução Normativa Aneel nº 1.000/2021 (artigos 134 a 137, 147, 155, 294, 301 e 311 a 313)',
      url: 'https://www.in.gov.br/en/web/dou/-/resolucao-normativa-aneel-n-1.000-de-7-de-dezembro-de-2021-368359651',
    },
    {
      title: 'EDP Brasil: contratação de demanda para o Grupo A',
      url: 'https://www.edp.com.br/contratacao-de-demanda-grupo-a/',
    },
    {
      title: 'Aneel, dados abertos: tarifas homologadas das distribuidoras (Enel São Paulo, subgrupo A4, modalidade verde)',
      url: 'https://dadosabertos.aneel.gov.br/dataset/tarifas-distribuidoras-energia-eletrica',
    },
  ],
  content: `
      <p class="lead">O contrato era de 300 kW. Em um mês, o medidor registrou 315 kW, e a empresa pagou R$ 5.998 de demanda. No mês seguinte, registrou 316 kW, e a cobrança subiu R$ 628. Um único quilowatt separou os dois meses.</p>

      <p>Não foi erro da distribuidora. Foi a regra da ultrapassagem, que muda a conta de um degrau para outro. Ela pune quem contrata pouco. Quem contrata demais paga em silêncio, todo mês, por uma potência que nunca usa. Este guia mostra como achar o ponto certo com as 12 últimas contas.</p>

      <h2 id="o-que-e">O que é demanda contratada</h2>
      <p>Pense em um carro. O consumo é a distância percorrida no mês. A demanda é a maior velocidade que ele atingiu. Uma empresa pode consumir pouco no total e ainda exigir muito da rede quando liga tudo ao mesmo tempo.</p>
      <p>Demanda contratada é a <strong>potência, em quilowatts, que a distribuidora reserva para a sua empresa</strong>. Vale para quem é do Grupo A, atendido em média ou alta tensão, em geral com <a href="/blog/cabine-primaria-o-que-e" class="text-brand-cyan hover:underline font-medium">cabine primária</a> própria. O medidor calcula a média de potência a cada 15 minutos. O maior registro do mês é a demanda medida.</p>

      <h2 id="o-que-a-conta-cobra">O que a conta cobra em cada caso</h2>
      <ul>
        <li><strong>Usou menos que o contrato:</strong> paga o contrato inteiro.</li>
        <li><strong>Usou até 5% a mais:</strong> paga o que foi medido, sem multa.</li>
        <li><strong>Passou de 5%:</strong> paga o que foi medido e mais duas tarifas sobre todo o excesso, desde o primeiro quilowatt acima do contrato.</li>
      </ul>
      <p>Veja o degrau com a tarifa verde da Enel São Paulo, de R$ 19,04 por kW, sem impostos, e um contrato de 300 kW:</p>
      <div class="overflow-x-auto my-6">
        <table>
          <thead><tr><th>Demanda medida</th><th>Cobrança normal</th><th>Ultrapassagem</th><th>Total</th></tr></thead>
          <tbody>
            <tr><td>200 kW</td><td>R$ 5.712</td><td>zero</td><td>R$ 5.712</td></tr>
            <tr><td>315 kW</td><td>R$ 5.998</td><td>zero</td><td>R$ 5.998</td></tr>
            <tr><td>316 kW</td><td>R$ 6.017</td><td>R$ 609</td><td>R$ 6.626</td></tr>
            <tr><td>340 kW</td><td>R$ 6.474</td><td>R$ 1.523</td><td>R$ 7.997</td></tr>
          </tbody>
        </table>
      </div>
      <p>Olhe também a primeira linha. Quem contrata 300 kW e usa 200 kW paga R$ 1.904 por mês pelos 100 kW parados. Em um ano, são R$ 22.848 que não aparecem como multa e por isso quase nunca são questionados.</p>
      <p>Unidades da classe rural e as reconhecidas como sazonais têm outra regra: pagam o que medem, com um piso de 10% da maior demanda dos 11 meses anteriores, e não pagam ultrapassagem.</p>

      <h2 id="como-calcular">Como calcular a demanda certa</h2>
      <p>Muita gente contrata o maior pico do ano para nunca pagar multa. Parece prudente, mas raramente é o mais barato. O melhor contrato é o que dá o <strong>menor custo somado em 12 meses</strong>.</p>
      <p>Simulamos uma indústria com estas demandas medidas, em kW: janeiro 310, fevereiro 318, março 305, abril 280, maio 255, junho 240, julho 236, agosto 248, setembro 270, outubro 292, novembro 304 e dezembro 296. Testamos todos os contratos possíveis:</p>

      <figure class="blog-inline-figure infografico">
        <img src="/blog/infograficos/demanda-contratada-curva.png" width="1200" height="1270" loading="lazy" alt="Curva do custo anual de demanda conforme o contrato: 78,6 mil reais com 250 quilowatts, mínimo de 69,5 mil reais com 296 quilowatts e 91,4 mil reais com 400 quilowatts" />
        <figcaption>
          <span>Figura 1: custo anual da demanda para cada valor de contrato, com as mesmas 12 medições.</span>
          <span class="tag">Simulação ElectROM</span>
        </figcaption>
      </figure>

      <div class="overflow-x-auto my-6">
        <table>
          <thead><tr><th>Contrato</th><th>Custo no ano</th><th>Acima do melhor</th></tr></thead>
          <tbody>
            <tr><td>250 kW</td><td>R$ 78.635</td><td>R$ 9.158</td></tr>
            <tr><td>280 kW</td><td>R$ 71.800</td><td>R$ 2.323</td></tr>
            <tr><td><strong>296 kW</strong></td><td><strong>R$ 69.477</strong></td><td><strong>o melhor</strong></td></tr>
            <tr><td>320 kW</td><td>R$ 73.114</td><td>R$ 3.637</td></tr>
            <tr><td>340 kW</td><td>R$ 77.683</td><td>R$ 8.206</td></tr>
            <tr><td>400 kW</td><td>R$ 91.392</td><td>R$ 21.915</td></tr>
          </tbody>
        </table>
      </div>
      <p>O melhor contrato, 296 kW, é <strong>menor que o maior pico do ano</strong>, de 318 kW. Nele, a empresa paga ultrapassagem em um único mês e economiza nos outros onze. Para repetir a conta na sua empresa:</p>
      <ol>
        <li>Separe as 12 últimas contas e anote a demanda medida de cada mês.</li>
        <li>Escolha alguns valores de contrato entre o menor e o maior registro.</li>
        <li>Para cada valor, some os 12 meses usando a regra dos três casos.</li>
        <li>Fique com o menor total e confira o que muda no próximo ano: máquina nova, turno extra ou fechamento de linha.</li>
      </ol>

      <h2 id="prazos">Prazos para mudar o contrato</h2>
      <div class="overflow-x-auto my-6">
        <table>
          <thead><tr><th>Situação</th><th>Regra</th></tr></thead>
          <tbody>
            <tr><td>Reduzir a demanda</td><td>Pedido com 90 dias de antecedência em média tensão, uma vez a cada 12 meses</td></tr>
            <tr><td>Reduzir por eficiência ou geração própria</td><td>Não entra no limite de uma vez por ano; exige projeto e comprovação</td></tr>
            <tr><td>Aumentar mais de 5%</td><td>Três ciclos de teste para ajustar o valor</td></tr>
            <tr><td>Ligação nova em média tensão</td><td>Três ciclos de teste; ultrapassagem só acima de 135% do contrato inicial</td></tr>
          </tbody>
        </table>
      </div>
      <p>O período de testes é a melhor hora para acertar. A empresa paga pelo que mede enquanto descobre o próprio pico. Muita gente deixa os três meses passarem sem olhar os números e fica com o valor chutado no projeto.</p>

      <h2 id="baixar-o-pico">Como baixar o pico sem parar a produção</h2>
      <ul>
        <li><strong>Descubra a hora exata.</strong> A memória do medidor mostra o dia e os 15 minutos do pico. Quase sempre é uma coincidência, e não a rotina.</li>
        <li><strong>Separe as cargas grandes.</strong> Forno, compressor e ar-condicionado central não precisam entrar juntos. Vinte minutos de diferença bastam.</li>
        <li><strong>Automatize.</strong> Um controlador de demanda desliga por instantes o que pode esperar quando o pico se aproxima.</li>
        <li><strong>Não conte com a partida suave para isso.</strong> A partida de um motor dura segundos, e o medidor faz média de 15 minutos. O que pesa é a operação simultânea.</li>
        <li><strong>Não confunda com capacitor.</strong> Corrigir o fator de potência zera a <a href="/blog/energia-reativa-excedente-banco-de-capacitores" class="text-brand-cyan hover:underline font-medium">cobrança de energia reativa</a>, mas quase não mexe na demanda em kW.</li>
      </ul>

      <h2 id="por-onde-comecar">Por onde começar</h2>
      <p>Pegue a última conta e compare dois números: demanda contratada e demanda medida. Se a medida ficou mais de 10% abaixo da contratada, há dinheiro na mesa. Se a palavra "ultrapassagem" aparecer, há mais ainda.</p>
      <p>A <a href="/solucoes/consultoria-de-energia" class="text-brand-cyan hover:underline font-medium">consultoria de energia da ElectROM</a> faz essa simulação com as suas 12 contas, prepara o pedido à distribuidora e acompanha o primeiro mês do contrato novo.</p>
    `,
};
