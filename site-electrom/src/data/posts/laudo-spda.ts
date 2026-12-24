import type { BlogPostItem } from '../blogPosts';

export const laudoSpda: BlogPostItem = {
  id: 'art-laudo-spda-nr10-2026',
  slug: 'laudo-spda-nbr5419-prontuario-nr10-industria',
  title: 'Laudo de SPDA: qual é a validade e o que mudou com a nova NBR 5419',
  seoTitle: 'Laudo de SPDA: validade e o que mudou na NBR 5419:2026',
  excerpt:
    'A inspeção do para-raios vale um ano para alguns locais e três para os demais. Em março de 2026 a norma mudou, e em junho de 2027 muda a NR-10. Veja o que sua empresa precisa ter em mãos.',
  date: '11/09/2026',
  updatedAt: '24/12/2026',
  readTime: '8 min de leitura',
  author: {
    name: 'Equipe de Engenharia ElectROM',
    role: 'Segurança e Laudos Elétricos',
    avatar: '/ElectROM - Horizontal.png',
  },
  category: { id: 'engenharia-de-energias', name: 'Engenharia de Energias' },
  image: '/blog/laudo-spda-nbr-5419-2026.jpg',
  tags: ['Laudo SPDA', 'NBR 5419:2026', 'Para-raios', 'NR-10', 'Prontuário elétrico'],
  featured: false,
  status: 'published',
  tableOfContents: [
    { id: 'validade', title: 'Qual é a validade do laudo' },
    { id: 'norma-nova', title: 'O que mudou na NBR 5419:2026' },
    { id: 'spda-antigo', title: 'Meu SPDA antigo ficou irregular?' },
    { id: 'o-que-o-laudo-traz', title: 'O que um bom laudo traz' },
    { id: 'seguro', title: 'Laudo vencido e seguro' },
    { id: 'nr-10', title: 'NR-10: o que vale hoje e em 2027' },
    { id: 'o-que-fazer', title: 'O que fazer agora' },
  ],
  keyTakeaways: [
    'A inspeção periódica do SPDA é feita a cada 1 ano em locais de maior risco e a cada 3 anos nos demais.',
    'Reforma, ampliação ou suspeita de raio pedem inspeção na hora, mesmo dentro do prazo.',
    'A NBR 5419:2026 foi publicada em março e atualizou a quantidade de raios esperada para cada cidade brasileira.',
    'Um SPDA antigo não fica irregular só porque a norma mudou, mas a análise de risco merece ser refeita.',
    'A nova NR-10 vale a partir de 1º de junho de 2027 e muda quem precisa manter o prontuário elétrico.',
  ],
  metrics: [
    { label: 'Locais de maior risco', value: '1 ano', description: 'Áreas com explosivos ou inflamáveis, corrosão severa e serviços essenciais' },
    { label: 'Demais edificações', value: '3 anos', description: 'Escritórios, galpões, comércio e indústrias sem essas condições' },
    { label: 'Nova NR-10', value: '01/06/2027', description: 'Data em que a norma reescrita passa a valer em todo o país' },
  ],
  faq: [
    {
      question: 'Qual é a validade do laudo de SPDA?',
      answer:
        'A NBR 5419 pede inspeção a cada 1 ano em estruturas com áreas classificadas, explosivos, produtos tóxicos, corrosão atmosférica severa ou serviços essenciais, e a cada 3 anos nas demais. O laudo deixa de refletir a realidade antes disso se houver reforma, ampliação ou suspeita de descarga.',
    },
    {
      question: 'Laudo de SPDA é obrigatório?',
      answer:
        'Para empresas com carga instalada acima de 75 kW, a NR-10 em vigor exige que o prontuário traga a documentação das inspeções e medições do SPDA e dos aterramentos. Seguradoras, bombeiros e contratos também podem pedir. A necessidade do SPDA em si sai da análise de risco da NBR 5419.',
    },
    {
      question: 'Meu laudo feito pela NBR 5419:2015 ainda vale?',
      answer:
        'Em geral, sim, até o fim do prazo de inspeção. A verificação considera a norma vigente na época do projeto. Projetos novos seguem a edição de 2026. Em reforma ou ampliação, a análise deve ser refeita com os dados atuais.',
    },
    {
      question: 'Quem pode assinar o laudo de SPDA?',
      answer:
        'Um profissional habilitado, com competência em inspeção de SPDA e registro no conselho de classe, que emite a ART do serviço. O relatório deve trazer nome, número de registro e o documento de responsabilidade técnica.',
    },
    {
      question: 'Quanto custa um laudo de SPDA?',
      answer:
        'O preço depende da área, da altura, do número de descidas, da existência de projeto e do acesso à cobertura. Desconfie de laudo sem visita. Peça na proposta a inspeção visual, os ensaios de continuidade, as fotos e a ART.',
    },
  ],
  sources: [
    {
      title: 'O Setor Elétrico: a nova NBR 5419 chegou (2026)',
      url: 'https://www.osetoreletrico.com.br/a-nova-nbr-5419-chegou/',
    },
    {
      title: 'O Setor Elétrico: versão corrigida da NBR 5419:2026 permite, em alguns casos, manter a versão de 2015',
      url: 'https://www.osetoreletrico.com.br/versao-corrigida-da-nova-nbr-54192026-em-alguns-casos-permite-manter-a-versao-de-2015/',
    },
    {
      title: 'Udesc: material técnico sobre projeto, inspeção e manutenção de SPDA (NBR 5419, parte 3)',
      url: 'https://www.udesc.br/arquivos/udesc/id_cpmenu/9731/spda3_v6_26_17810007112952_9731.pdf',
    },
    {
      title: 'Ministério do Trabalho: Portaria MTE nº 737/2026, nova redação da NR-10',
      url: 'https://www.gov.br/trabalho-e-emprego/pt-br/assuntos/inspecao-do-trabalho/seguranca-e-saude-no-trabalho/sst-portarias/2026-1/portaria-mte-no-737-nova-nr-10.pdf',
    },
    {
      title: 'Lei nº 15.040/2024, lei do contrato de seguro (artigos 13 a 16)',
      url: 'https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/lei/L15040.htm',
    },
  ],
  content: `
      <p class="lead">O para-raios está lá em cima, inteiro, desde a inauguração do galpão. Isso não diz se ele funciona. Um cabo solto na última troca de telhas basta para interromper o caminho do raio até o solo, e ninguém percebe olhando do chão. É isso que o laudo de SPDA responde.</p>

      <p>SPDA é o sistema de proteção contra descargas atmosféricas: captores no alto, condutores que descem pelas paredes e o aterramento. Em 2026, a norma que rege esse sistema ganhou uma edição nova. Aqui está o que mudou e o que continua valendo.</p>

      <h2 id="validade">Qual é a validade do laudo de SPDA</h2>
      <p>O laudo não tem um carimbo de vencimento. O que existe é um <strong>prazo máximo entre inspeções</strong>, definido pela NBR 5419 conforme o tipo de local:</p>

      <figure class="blog-inline-figure infografico">
        <img src="/blog/infograficos/laudo-spda-validade.png" width="1200" height="1230" loading="lazy" alt="Quadro com os prazos de inspeção do SPDA: um ano para locais com explosivos, inflamáveis, produtos tóxicos, corrosão severa e serviços essenciais; três anos para as demais edificações; e inspeção imediata depois de reforma, ampliação ou suspeita de raio" />
        <figcaption>
          <span>Figura 1: prazo máximo entre inspeções do SPDA, segundo a NBR 5419, parte 3.</span>
          <span class="tag">Resumo ElectROM</span>
        </figcaption>
      </figure>

      <p>Três situações pedem inspeção sem esperar o prazo:</p>
      <ul>
        <li>reforma ou ampliação do prédio, inclusive a instalação de painéis solares, antenas ou máquinas no telhado;</li>
        <li>qualquer alteração no próprio SPDA;</li>
        <li>suspeita de que um raio atingiu a estrutura ou acionou o protetor de surto da entrada.</li>
      </ul>
      <p>Entre uma inspeção e outra, a verificação visual é útil e barata. Depois de uma tempestade forte, suba uma pessoa autorizada e fotografe.</p>

      <h2 id="norma-nova">O que mudou na NBR 5419:2026</h2>
      <p>A nova edição saiu em 10 de março de 2026, baseada na norma internacional IEC 62305 de 2024. Três mudanças interessam a quem administra um prédio ou uma fábrica:</p>
      <ol>
        <li><strong>Raios por cidade.</strong> A densidade de descargas foi revista com medições mais novas. Agora há um valor único para cada município brasileiro, e em muitos deles ele subiu.</li>
        <li><strong>Frequência de dano.</strong> Além do risco à vida, a análise passa a olhar os equipamentos. O limite é de uma falha por ano para os comuns e de uma a cada dez anos para os críticos, cuja parada afeta a coletividade.</li>
        <li><strong>Protetor de surto.</strong> O texto deixa claro quando usar o DPS classe I, feito para suportar corrente de raio. A versão antiga era vaga nesse ponto.</li>
      </ol>
      <p>Um estudo de caso do relator da norma mostrou o efeito prático: em uma das edificações analisadas, o nível de proteção exigido subiu de III para II. Isso significa mais captores e mais descidas.</p>
      <p>Houve um período de transição. Projetos de construção protocolados até 180 dias depois da publicação ainda podiam seguir a edição de 2015. Esse prazo terminou no início de setembro. <strong>Projeto novo, hoje, segue a edição de 2026.</strong></p>

      <h2 id="spda-antigo">Meu SPDA antigo ficou irregular?</h2>
      <p>Não por causa da data. A inspeção verifica se o sistema está conforme o projeto e a <strong>norma que valia quando ele foi feito</strong>, e se tudo continua inteiro. Quem disser que todo para-raios anterior a 2026 precisa ser trocado está vendendo, e não informando.</p>
      <p>Mesmo assim, vale refazer a análise de risco em dois casos: quando o prédio mudou de uso ou de tamanho, e quando a empresa depende de equipamentos eletrônicos caros. O número de raios da sua cidade pode ter mudado.</p>

      <h2 id="o-que-o-laudo-traz">O que um bom laudo traz</h2>
      <ul>
        <li>Identificação do local e do responsável técnico, com registro no conselho e ART.</li>
        <li>Conferência do projeto existente, inclusive das reformas feitas depois.</li>
        <li>Estado dos captores, descidas, conexões e aterramento, com fotos.</li>
        <li><strong>Ensaio de continuidade elétrica</strong> nos trechos que não podem ser vistos.</li>
        <li>Situação dos protetores de surto (DPS) nos quadros.</li>
        <li>Lista de não conformidades, com prazo para cada correção.</li>
      </ul>

      <div class="callout-box">
        <h4>Cuidado com o laudo de uma página</h4>
        <p>Medir a resistência do aterramento e escrever "abaixo de 10 ohms, aprovado" não prova que o sistema funciona. O raio precisa de um caminho contínuo do captor ao solo. É a continuidade que mostra isso.</p>
      </div>

      <figure class="blog-inline-figure">
        <img src="/obras/QuadroDistribuicao.png" loading="lazy" alt="Quadro de distribuição montado pela ElectROM, com disjuntores, barramentos de cobre e protetores de surto" />
        <figcaption>
          <span>Figura 2: a proteção continua dentro do quadro elétrico, com os protetores de surto (DPS).</span>
          <span class="tag">Arquivo ElectROM</span>
        </figcaption>
      </figure>

      <h2 id="seguro">Laudo vencido cancela o seguro?</h2>
      <p>Não automaticamente, ao contrário do que se costuma ouvir. Desde dezembro de 2025 vale a Lei 15.040/2024. Por ela, a seguradora só pode recusar a indenização por agravamento do risco se <strong>provar a ligação</strong> entre esse agravamento e o acidente.</p>
      <p>Isso não torna o laudo dispensável. Depois de um incêndio causado por raio, a pergunta do perito será se a proteção estava em ordem. Com inspeção em dia, a empresa responde com um documento. Sem ela, discute. Leia também a sua apólice: muitas listam a manutenção do SPDA entre as obrigações do segurado.</p>

      <h2 id="nr-10">NR-10: o que vale hoje e o que muda em 2027</h2>
      <div class="overflow-x-auto my-6">
        <table>
          <thead><tr><th></th><th>Até 31 de maio de 2027</th><th>A partir de 1º de junho de 2027</th></tr></thead>
          <tbody>
            <tr><td>Prontuário das Instalações Elétricas</td><td>Obrigatório acima de 75 kW de carga instalada</td><td>Obrigatório para quem integra o sistema elétrico de potência ou tem atividades em média e alta tensão</td></tr>
            <tr><td>Projeto elétrico</td><td>Exigido no prontuário</td><td>Exigido de toda organização</td></tr>
            <tr><td>Inspeções do aterramento</td><td>Dentro do prontuário, junto com as do SPDA</td><td>Documentação exigida de toda organização</td></tr>
            <tr><td>Responsável pelo prontuário</td><td>Empregador ou pessoa designada por ele</td><td>Profissional legalmente habilitado</td></tr>
          </tbody>
        </table>
      </div>
      <p>A leitura prática: quem tem <a href="/blog/cabine-primaria-o-que-e" class="text-brand-cyan hover:underline font-medium">cabine primária</a> continua com prontuário obrigatório, agora sob responsabilidade de um profissional habilitado. E mesmo a empresa pequena, em baixa tensão, precisará ter projeto elétrico e medições de aterramento guardados.</p>

      <h2 id="o-que-fazer">O que fazer agora</h2>
      <ol>
        <li>Ache o último laudo e veja a data da inspeção, e não a data da impressão.</li>
        <li>Confira em qual prazo sua atividade entra: um ou três anos.</li>
        <li>Liste as reformas feitas desde então, principalmente no telhado.</li>
        <li>Verifique se existe projeto do SPDA. Sem ele, o primeiro passo é levantar o que está instalado.</li>
        <li>Junte tudo na pasta que vai virar o prontuário da nova NR-10.</li>
      </ol>
      <p>Se faltar alguma dessas respostas, <a href="/contato" class="text-brand-cyan hover:underline font-medium">fale com a equipe da ElectROM</a>. A inspeção, os ensaios e o plano de correção saem no mesmo trabalho, com ART.</p>
    `,
};
