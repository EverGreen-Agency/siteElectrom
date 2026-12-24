/**
 * Desenho de cada infográfico do blog, em HTML. Os números vêm de ../numeros.mjs.
 *
 * As imagens aparecem reduzidas no celular (1200 px viram cerca de 350 px). Por isso,
 * nenhum texto fica abaixo de 34 px, com exceção do rodapé.
 */
import * as n from '../numeros.mjs';

/** Trio validado para daltonismo sobre o fundo #0C1713 (contraste mínimo de 3:1). */
const COR = {
  fundo: '#0C1713',
  azul: '#4F8FE0',
  ambar: '#D28E05',
  vermelho: '#D8392F',
  neutro: '#5F716B',
  linha: '#24332D',
  texto: '#FFFFFF',
  texto2: '#A9B6C2',
};
const LARGURA = 1056;

const reais = (valor, casas = 2) => `R$ ${n.numero(valor, casas)}`;
const texto = (x, y, conteudo, { tamanho = 36, cor = COR.texto, ancora = 'start', peso = 500 } = {}) =>
  `<text x="${x}" y="${y}" font-size="${tamanho}" fill="${cor}" text-anchor="${ancora}" font-weight="${peso}">${conteudo}</text>`;
const linha = (x1, y1, x2, y2, { cor = COR.linha, largura = 2, tracejada = false } = {}) =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${cor}" stroke-width="${largura}"${tracejada ? ' stroke-dasharray="14 10"' : ''}/>`;
const svg = (altura, conteudo) => `<svg width="${LARGURA}" height="${altura}" viewBox="0 0 ${LARGURA} ${altura}">${conteudo}</svg>`;

function tarifaPorHorario() {
  const altura = 560;
  const maximo = 1.95;
  const x = (hora) => (hora / 24) * LARGURA;
  const y = (valor) => altura - (valor / maximo) * altura;
  const faixas = [
    [0, 16.5, n.B3.foraPonta, COR.azul],
    [16.5, 17.5, n.B3.intermediario, COR.ambar],
    [17.5, 20.5, n.B3.ponta, COR.vermelho],
    [20.5, 21.5, n.B3.intermediario, COR.ambar],
    [21.5, 24, n.B3.foraPonta, COR.azul],
  ];
  const areas = faixas
    .map(([inicio, fim, valor, cor]) => {
      const [x0, x1, topo] = [x(inicio) + 2, x(fim) - 2, y(valor)];
      return `<rect x="${x0}" y="${topo}" width="${x1 - x0}" height="${altura - topo}" fill="${cor}" fill-opacity=".2"/>
        <rect x="${x0}" y="${topo}" width="${x1 - x0}" height="8" fill="${cor}"/>`;
    })
    .join('');
  const horas = [[0, '0h', 'start'], [6, '6h'], [12, '12h'], [17.5, '17h30'], [20.5, '20h30'], [24, '24h', 'end']]
    .map(([hora, rotulo, ancora = 'middle']) => texto(x(hora), altura + 48, rotulo, { cor: COR.texto2, ancora }))
    .join('');
  const grafico = svg(
    altura + 64,
    `${areas}
    ${linha(0, y(n.B3.unica), LARGURA, y(n.B3.unica), { cor: COR.texto2, largura: 3, tracejada: true })}
    ${texto(0, y(n.B3.unica) - 20, `Hoje, preço único: ${reais(n.B3.unica)}`, { cor: COR.texto2 })}
    ${texto(x(8.25), y(n.B3.foraPonta / 2) + 22, reais(n.B3.foraPonta), { tamanho: 72, ancora: 'middle', peso: 700 })}
    ${texto(x(16.5) - 18, y(n.B3.intermediario) + 26, reais(n.B3.intermediario), { tamanho: 56, ancora: 'end', peso: 700 })}
    ${texto(x(19), y(n.B3.ponta) - 28, reais(n.B3.ponta), { tamanho: 84, ancora: 'middle', peso: 800 })}
    ${linha(0, altura, LARGURA, altura, { cor: COR.neutro })}
    ${horas}`,
  );
  const legenda = [
    [COR.vermelho, 'Ponta', '17h30 às 20h30'],
    [COR.ambar, 'Intermediário', '16h30 às 17h30 e 20h30 às 21h30'],
    [COR.azul, 'Fora de ponta', 'demais horas, fim de semana e feriado'],
  ]
    .map(([cor, nome, quando]) => `<li><i style="background:${cor}"></i><b>${nome}</b><span>${quando}</span></li>`)
    .join('');
  return {
    titulo: 'O mesmo kWh, três preços no mesmo dia',
    subtitulo: 'Dia útil de comércio e pequena indústria (B3) na Enel São Paulo, sem impostos',
    corpo: `${grafico}<ul class="legenda">${legenda}</ul>`,
    fonte: 'Fonte: Aneel, tarifas até 03/07/2027',
  };
}

function negociosNaHoraCerta() {
  const linhas = n.negociosNaHoraCerta().sort((a, b) => a.variacao - b.variacao);
  const zero = 500;
  const porPonto = 25;
  const passo = 112;
  const barras = linhas
    .map(({ nome, naPonta, variacao }, i) => {
      const meio = i * passo + 92;
      const pontos = variacao * 100;
      const comprimento = Math.abs(pontos) * porPonto;
      const paga = pontos < 0 ? 'menos' : 'mais';
      const [inicio, cor] = paga === 'menos' ? [zero - comprimento, COR.azul] : [zero, COR.vermelho];
      const valor = `${paga === 'menos' ? '−' : '+'}${n.numero(Math.abs(pontos), 1)}%`;
      const [xNome, ancoraNome] = paga === 'menos' ? [zero + 20, 'start'] : [zero - 20, 'end'];
      const [xValor, ancoraValor] = paga === 'menos' ? [inicio - 16, 'end'] : [zero + comprimento + 16, 'start'];
      const [negocio] = nome.split(',');
      return `<rect x="${inicio}" y="${meio - 24}" width="${comprimento}" height="48" rx="4" fill="${cor}"/>
        ${texto(xNome, meio - 2, negocio, { tamanho: 38, ancora: ancoraNome, peso: 600 })}
        ${texto(xNome, meio + 38, `${n.numero(naPonta * 100, 1)}% usado na ponta`, { tamanho: 34, cor: COR.texto2, ancora: ancoraNome })}
        ${texto(xValor, meio + 15, valor, { tamanho: 44, ancora: ancoraValor, peso: 700 })}`;
    })
    .join('');
  const altura = linhas.length * passo + 50;
  return {
    titulo: 'Quem paga menos e quem paga mais com a Tarifa Hora Certa',
    subtitulo: 'Variação da conta sem mudar nenhum hábito. Enel São Paulo, 3.000 kWh por mês',
    corpo: svg(
      altura,
      `${texto(zero - 20, 26, 'paga menos', { cor: COR.texto2, ancora: 'end' })}
      ${texto(zero + 20, 26, 'paga mais', { cor: COR.texto2 })}
      ${linha(zero, 0, zero, altura, { cor: COR.neutro })}${barras}`,
    ),
    fonte: 'Simulação ElectROM com tarifas da Aneel',
  };
}

function creditoSolar() {
  const linhas = [
    ['Usado na hora', { vale: n.B3.unica, fioB: 0, ecr: 0 }],
    ['Enviado à rede em 2026', n.creditoSolar(2026)],
    ['Enviado à rede em 2027', n.creditoSolar(2027)],
  ];
  const escala = LARGURA / n.B3.unica;
  const respiro = 4;
  const passo = 220;
  const barras = linhas
    .map(([nome, { vale, fioB, ecr }], i) => {
      const topo = i * passo;
      let x = 0;
      const partes = [[vale, COR.azul], [fioB, COR.ambar], [ecr, COR.vermelho]]
        .filter(([valor]) => valor > 0)
        .map(([valor, cor], indice, todas) => {
          const largura = valor * escala;
          const visivel = indice < todas.length - 1 ? largura - respiro : largura;
          const corDoRotulo = cor === COR.ambar ? COR.fundo : COR.texto;
          const rotulo = indice === 0 ? '' : texto(x + visivel / 2, topo + 140, n.numero(valor, 2), { ancora: 'middle', peso: 700, tamanho: 38, cor: corDoRotulo });
          const parte = `<rect x="${x}" y="${topo + 92}" width="${visivel}" height="68" rx="4" fill="${cor}"/>${rotulo}`;
          x += largura;
          return parte;
        });
      return `${texto(0, topo + 60, nome, { tamanho: 42, peso: 600 })}
        ${texto(LARGURA, topo + 66, reais(vale), { tamanho: 68, ancora: 'end', peso: 800 })}${partes.join('')}`;
    })
    .join('');
  const legenda = [
    [COR.azul, 'Vira economia', 'na conta de luz'],
    [COR.ambar, 'Fio B', 'fatia da rede: 60% em 2026, 75% em 2027'],
    [COR.vermelho, 'ECR', 'encargo novo: 52,9% do desconto restante'],
  ]
    .map(([cor, nome, detalhe]) => `<li><i style="background:${cor}"></i><b>${nome}</b><span>${detalhe}</span></li>`)
    .join('');
  return {
    titulo: 'Quanto vale 1 kWh solar para um comércio',
    subtitulo: 'Baixa tensão (B3) na Enel São Paulo, sem impostos',
    corpo: `${svg(linhas.length * passo - 40, barras)}<ul class="legenda">${legenda}</ul>`,
    fonte: 'Cálculo ElectROM com dados da Aneel',
  };
}

function curvaDaDemanda() {
  const altura = 620;
  const [minimoKw, maximoKw] = [230, 410];
  const [piso, teto] = [60000, 95000];
  const margem = 190;
  const x = (kw) => margem + ((kw - minimoKw) / (maximoKw - minimoKw)) * (LARGURA - margem - 20);
  const y = (custo) => altura - ((custo - piso) / (teto - piso)) * altura;
  const melhor = n.melhorDemanda();
  const pico = Math.max(...n.DEMANDAS_EXEMPLO);
  const pontos = [];
  for (let kw = minimoKw; kw <= maximoKw; kw += 1) pontos.push(`${x(kw).toFixed(1)},${y(n.custoAnualDeDemanda(kw)).toFixed(1)}`);
  const grade = [70, 80, 90]
    .map((mil) => `${linha(margem, y(mil * 1000), LARGURA, y(mil * 1000))}${texto(margem - 20, y(mil * 1000) + 12, `R$ ${mil} mil`, { cor: COR.texto2, ancora: 'end', tamanho: 34 })}`)
    .join('');
  const eixo = [250, 300, 350, 400].map((kw) => texto(x(kw), altura + 52, `${kw} kW`, { cor: COR.texto2, ancora: 'middle' })).join('');
  const ponto = (kw, raio, cor) =>
    `<circle cx="${x(kw)}" cy="${y(n.custoAnualDeDemanda(kw))}" r="${raio}" fill="${cor}" stroke="#0C1713" stroke-width="5"/>`;
  const custoEmMil = (kw) => `R$ ${n.numero(n.custoAnualDeDemanda(kw) / 1000, 1)} mil`;
  return {
    titulo: 'O contrato mais barato é menor que o maior pico do ano',
    subtitulo: 'Custo da demanda em 12 meses para cada valor de contrato, com as mesmas medições',
    corpo: svg(
      altura + 130,
      `${grade}
      ${linha(x(pico), 10, x(pico), altura, { cor: COR.texto2, largura: 3, tracejada: true })}
      ${texto(x(pico) - 20, 40, `Maior pico: ${pico} kW`, { cor: COR.texto2, ancora: 'end' })}
      ${linha(margem, altura, LARGURA, altura, { cor: COR.neutro })}
      <polyline points="${pontos.join(' ')}" fill="none" stroke="${COR.azul}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>
      ${ponto(250, 13, COR.azul)}${ponto(400, 13, COR.azul)}${ponto(melhor, 18, COR.texto)}
      ${texto(x(250) + 26, y(n.custoAnualDeDemanda(250)) - 14, custoEmMil(250), { tamanho: 44, peso: 700 })}
      ${texto(x(400) - 30, y(n.custoAnualDeDemanda(400)) - 6, custoEmMil(400), { tamanho: 44, peso: 700, ancora: 'end' })}
      ${texto(x(melhor) + 74, y(n.custoAnualDeDemanda(melhor)) + 80, custoEmMil(melhor), { tamanho: 52, peso: 800, ancora: 'end' })}
      ${texto(x(melhor) + 74, y(n.custoAnualDeDemanda(melhor)) + 126, `contrato de ${melhor} kW`, { cor: COR.texto2, ancora: 'end' })}
      ${eixo}
      ${texto(margem, altura + 116, '← paga multa', { cor: COR.texto2 })}
      ${texto(LARGURA, altura + 116, 'paga potência parada →', { cor: COR.texto2, ancora: 'end' })}`,
    ),
    fonte: 'Simulação ElectROM, tarifa verde da Enel SP',
  };
}

function custoDaReativa() {
  const altura = 640;
  const fatores = [0.92, 0.9, 0.88, 0.85, 0.8, 0.75, 0.7];
  const teto = 5600;
  const passo = LARGURA / fatores.length;
  const y = (valor) => altura - (valor / teto) * altura;
  const colunas = fatores
    .map((fator, i) => {
      const meio = passo * (i + 0.5);
      const valor = n.custoReativa(fator);
      const topo = y(valor);
      const coluna = valor > 0
        ? `<path d="M${meio - 34} ${altura}V${topo + 6}q0-6 6-6h56q6 0 6 6V${altura}z" fill="${COR.azul}"/>`
        : '';
      return `${coluna}
        ${texto(meio, topo - 22, valor > 0 ? n.numero(valor) : 'zero', { tamanho: 42, ancora: 'middle', peso: 700 })}
        ${texto(meio, altura + 54, n.numero(fator, 2), { tamanho: 38, cor: COR.texto2, ancora: 'middle' })}`;
    })
    .join('');
  return {
    titulo: 'Quanto a energia reativa custa por mês, em reais',
    subtitulo: 'Empresa com 50 mil kWh por mês na Enel São Paulo, sem impostos',
    corpo: svg(
      altura + 130,
      `${linha(0, altura, LARGURA, altura, { cor: COR.neutro })}${colunas}
      ${texto(LARGURA / 2, altura + 118, 'Fator de potência (o mínimo sem cobrança é 0,92)', { cor: COR.texto2, ancora: 'middle' })}`,
    ),
    fonte: 'Cálculo ElectROM, REN Aneel 1.000/2021',
  };
}

/** Ícones de traço simples, em caixas de 100 x 100. */
const ICONES = {
  poste: '<path d="M50 10v82M22 26h56M30 44h40M26 26v-8M74 26v-8M34 44v-8M66 44v-8"/>',
  chave: '<path d="M50 6v22M50 72v22M50 72 74 34M42 28h16"/><circle cx="50" cy="74" r="4"/><circle cx="50" cy="28" r="4"/>',
  medidor: '<circle cx="50" cy="50" r="38"/><path d="M50 54 68 36M28 62a26 26 0 1 1 44 0"/>',
  disjuntor: '<rect x="24" y="10" width="52" height="80" rx="6"/><path d="M50 10v20M50 70v20M50 70 64 40M38 30h24"/>',
  transformador: `<g stroke="${COR.ambar}"><circle cx="50" cy="34" r="24"/><path d="M50 2v8"/></g><circle cx="50" cy="64" r="24"/><path d="M50 88v10"/>`,
  quadro: '<rect x="18" y="8" width="64" height="84" rx="6"/><path d="M30 28h40M30 46h40M30 64h18M58 64h12M30 78h40"/>',
};

function caminhoNaCabine() {
  const etapas = [
    ['poste', 'Rede da rua', 'Chega em média tensão, em geral 13.800 volts'],
    ['chave', 'Para-raios e chave', 'Seguram o surto e isolam a cabine para manutenção'],
    ['medidor', 'Medição', 'A distribuidora registra consumo e demanda'],
    ['disjuntor', 'Disjuntor com relé', 'Desliga tudo em caso de sobrecorrente ou curto'],
    ['transformador', 'Transformador', 'Rebaixa a tensão para 380 e 220 volts'],
    ['quadro', 'Quadro geral', 'Distribui para máquinas, iluminação e tomadas'],
  ];
  const itens = etapas
    .map(([icone, nome, funcao], i) => {
      const cor = i < 4 ? COR.ambar : COR.azul;
      return `<li style="--cor:${cor}"><svg viewBox="0 0 100 100">${ICONES[icone]}</svg><div><b>${nome}</b><span>${funcao}</span></div></li>`;
    })
    .join('');
  return {
    titulo: 'O caminho da energia na cabine primária',
    subtitulo: 'Cabine convencional, com disjuntor de média tensão',
    corpo: `<ol class="etapas">${itens}</ol>
      <ul class="legenda"><li><i style="background:${COR.ambar}"></i><b>Média tensão</b></li><li><i style="background:${COR.azul}"></i><b>Baixa tensão</b></li></ul>`,
    fonte: 'Esquema simplificado, sem escala',
  };
}

function validadeDoLaudo() {
  const prazos = [
    ['1 ano', 'Locais de maior risco', 'Explosivos, inflamáveis, produtos tóxicos, corrosão severa e serviços essenciais'],
    ['3 anos', 'Demais edificações', 'Escritórios, galpões, comércio e indústrias sem essas condições'],
    ['Na hora', 'Depois de um evento', 'Reforma, ampliação, mudança no para\u2011raios ou suspeita de descarga'],
  ];
  return {
    titulo: 'De quanto em quanto tempo inspecionar o para\u2011raios',
    subtitulo: 'Prazo máximo entre inspeções completas do SPDA',
    corpo: `<ul class="prazos">${prazos
      .map(([prazo, onde, quais]) => `<li><strong>${prazo}</strong><div><b>${onde}</b><span>${quais}</span></div></li>`)
      .join('')}</ul>`,
    fonte: 'Fonte: ABNT NBR 5419, parte 3',
  };
}

/** Nome do arquivo, altura em pixels e desenho. A largura é sempre 1200. */
export const GRAFICOS = [
  ['tarifa-hora-certa-horarios', 1340, tarifaPorHorario],
  ['tarifa-hora-certa-negocios', 1350, negociosNaHoraCerta],
  ['energia-solar-credito-2027', 1300, creditoSolar],
  ['demanda-contratada-curva', 1270, curvaDaDemanda],
  ['energia-reativa-custo', 1290, custoDaReativa],
  ['cabine-primaria-caminho', 1420, caminhoNaCabine],
  ['laudo-spda-validade', 1230, validadeDoLaudo],
];
