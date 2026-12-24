/** Cenas do vídeo "O kWh que quase dobra de preço às 17h30". */
import { createCanvas } from '@napi-rs/canvas';
import { B3, negociosNaHoraCerta, numero, PERFIS } from '../../numeros.mjs';
import {
  anguloDaHora, arco, avanco, camada, cartao, constante, contornoDoEstado, COR, etiqueta, horasDoRelogio,
  LARGURA, limitar, medir, misturar, painel, presenca, salta, suave, texto,
} from '../desenho.mjs';

const MEIO = LARGURA / 2;
const CIDADE_SP = [-46.63, -23.55];
const PONTA = [17.5, 20.5];
const reais = (valor) => `R$ ${numero(valor, 2)}`;
const porcento = (valor, casas = 0) => `${valor > 0 ? '+' : '−'}${numero(Math.abs(valor) * 100, casas)}%`;

export const titulo = ['TARIFA HORA CERTA', 'O QUE MUDA PARA EMPRESAS'];

/** Fonte de cada dado, sempre visível no rodapé. */
export const fontes = {
  gancho: 'Aneel: tarifas de dez/2026, comércio (B3), Enel São Paulo, sem impostos',
  norma: 'Resolução Normativa Aneel nº 1.192/2026. Reprodução ilustrativa da página',
  hoje: 'Aneel: tarifas de dez/2026, comércio (B3), Enel São Paulo, sem impostos',
  faixas: 'Aneel: tarifas de dez/2026, comércio (B3), Enel São Paulo, sem impostos. Os valores de 2028 serão outros',
  virada: 'Estudo da Aneel, dez/2026: consumidores abrangidos pela regra, sem geração própria',
  negocios: 'Simulação ElectROM: 3.000 kWh/mês, perfis típicos, tarifas atuais da Enel São Paulo',
  datas: 'REN Aneel 1.192/2026. Próximas etapas: abr/2029 (1.000 kWh) e abr/2031 (500 kWh)',
  solar: 'Aneel, dez/2026. Vale também para unidades que recebem os créditos da usina',
  acao: 'Regra prática da simulação ElectROM, com as tarifas atuais da Enel São Paulo',
  fim: 'Satélite: Nasa (Blue Marble e Black Marble). Limites: Natural Earth. Narração com voz sintética',
};

/** Movimento contínuo do mapa: posição, aproximação, noite (0 a 1) e quanto ele escurece. */
export function camera({ cena, marca }) {
  const em = (t, lon, lat, zoom, noite, escuro) => ({ t, lon, lat, zoom, noite, escuro });
  return [
    em(0, -48.6, -21.7, 1.12, 0, 0.12),
    em(0.7, -48.5, -21.8, 1.17, 0, 0.12),
    em(marca.dobro + 0.5, -47.6, -22.6, 1.6, 1, 0.12),
    em(cena.norma.inicio - 0.1, -47.4, -22.8, 1.72, 1, 0.2),
    em(cena.norma.inicio + 0.6, -47.2, -23.0, 1.95, 1, 0.4),
    em(cena.hoje.inicio - 0.1, -47.1, -23.1, 2.1, 1, 0.4),
    em(cena.hoje.inicio + 0.6, -48.2, -22.2, 1.35, 0, 0.42),
    em(marca.caro - 0.2, -48.0, -22.3, 1.5, 0, 0.42),
    em(marca.caro + 1.6, -47.6, -22.6, 1.62, 1, 0.3),
    em(cena.virada.inicio - 0.1, -47.5, -22.7, 1.7, 1, 0.3),
    em(cena.virada.inicio + 0.6, -48.4, -22.0, 1.5, 0, 0.66),
    em(cena.negocios.inicio, -48.2, -22.2, 1.62, 0, 0.66),
    em(cena.negocios.inicio + 0.8, -47.5, -22.9, 1.8, 1, 0.45),
    em(cena.datas.inicio, -47.2, -23.1, 2.05, 1, 0.5),
    em(cena.solar.inicio - 0.1, -47.0, -23.2, 2.2, 1, 0.5),
    em(cena.solar.inicio + 0.7, -49.0, -21.9, 1.45, 0, 0.16),
    em(cena.acao.inicio - 0.1, -48.9, -21.9, 1.62, 0, 0.16),
    em(cena.acao.inicio + 0.6, -48.0, -22.6, 1.8, 1, 0.5),
    em(cena.fim.inicio - 0.1, -47.8, -22.7, 1.95, 1, 0.5),
    em(cena.fim.inicio + 1.0, -48.2, -22.0, 1.35, 1, 0.3),
    em(cena.fim.fim, -48.2, -22.0, 1.22, 1, 0.3),
  ];
}

// ---------------------------------------------------------------- desenhos preparados uma vez

function icone(tamanho, desenhar) {
  const tela = createCanvas(tamanho, tamanho);
  const ctx = tela.getContext('2d');
  ctx.scale(tamanho / 100, tamanho / 100);
  desenhar(ctx);
  return tela;
}

function fabrica(cor) {
  return icone(72, (ctx) => {
    ctx.fillStyle = cor;
    ctx.beginPath();
    ctx.moveTo(6, 92);
    for (const [x, y] of [[6, 48], [30, 32], [30, 48], [54, 32], [54, 48], [70, 38], [72, 8], [88, 8], [92, 92]]) ctx.lineTo(x, y);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(5, 17, 19, 0.75)';
    for (const x of [18, 40, 62]) ctx.fillRect(x, 62, 12, 14);
  });
}
const FABRICA_APAGADA = fabrica('#46565C');
const FABRICA_ACESA = fabrica(COR.barato);

const ICONES = {
  oficina: (ctx) => {
    ctx.fillStyle = COR.branco;
    ctx.beginPath();
    for (let i = 0; i < 8; i += 1) {
      const meio = (i / 8) * Math.PI * 2;
      for (const [desvio, raio] of [[-0.26, 32], [-0.17, 44], [0.17, 44], [0.26, 32]]) ctx.lineTo(50 + Math.cos(meio + desvio) * raio, 50 + Math.sin(meio + desvio) * raio);
    }
    ctx.closePath();
    ctx.arc(50, 50, 15, 0, Math.PI * 2, true);
    ctx.fill('evenodd');
  },
  restaurante: (ctx) => {
    ctx.fillStyle = COR.branco;
    for (const x of [20, 30, 40]) ctx.fillRect(x, 10, 5, 26);
    ctx.beginPath();
    ctx.roundRect(20, 32, 25, 14, [0, 0, 10, 10]);
    ctx.roundRect(28, 40, 9, 50, 4);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(62, 10);
    ctx.bezierCurveTo(84, 14, 84, 46, 76, 56);
    ctx.lineTo(71, 56);
    ctx.lineTo(71, 90);
    ctx.lineTo(62, 90);
    ctx.closePath();
    ctx.fill();
  },
  academia: (ctx) => {
    ctx.fillStyle = COR.branco;
    ctx.beginPath();
    for (const [x, y, w, h] of [[4, 40, 8, 20], [14, 26, 12, 48], [28, 34, 10, 32], [38, 45, 24, 10], [62, 34, 10, 32], [74, 26, 12, 48], [88, 40, 8, 20]]) ctx.roundRect(x, y, w, h, 3);
    ctx.fill();
  },
};

/** Curva de um dia útil em kW, com o consumo do mês igual para todos (3.000 kWh). */
function curvaDoDia(nome) {
  const [diaUtil, fimDeSemana] = PERFIS[nome];
  const horas = Array.from({ length: 24 }, (_, h) => h);
  const mes = horas.reduce((soma, h) => soma + diaUtil(h) * 21.5 + fimDeSemana(h) * 8.9, 0);
  return horas.map((h) => (diaUtil(h) * 3000) / mes);
}

const SIMULACAO = negociosNaHoraCerta();
const NEGOCIOS = [
  { id: 'oficina', chave: 'Oficina ou indústria, 7h às 17h', nome: 'OFICINA', rotina: 'fecha às 17h' },
  { id: 'restaurante', chave: 'Restaurante, almoço e jantar', nome: 'RESTAURANTE', rotina: 'almoço e jantar' },
  { id: 'academia', chave: 'Academia, 6h às 23h', nome: 'ACADEMIA', rotina: 'cheia à noite' },
].map((negocio) => ({
  ...negocio,
  ...SIMULACAO.find(({ nome }) => nome === negocio.chave),
  nome: negocio.nome,
  curva: curvaDoDia(negocio.chave),
  desenho: icone(72, ICONES[negocio.id]),
}));
const MAIOR_CONSUMO = Math.max(...NEGOCIOS.flatMap(({ curva }) => curva));

// ---------------------------------------------------------------- cenas

function gancho(ctx, t, { cena, marca }, { mapa, ponto }) {
  const { fim } = cena.gancho;
  const alfa = 1 - avanco(t, fim - 0.25, 0.25, constante);
  contornoDoEstado(ctx, mapa, ponto, { tracado: avanco(t, 0.1, 2.1, suave), preenchido: avanco(t, 1.4, 0.9), alfa });
  const [cx, cy] = ponto(...CIDADE_SP);
  const pulso = (t * 0.9) % 1;
  camada(ctx, { alfa: alfa * (1 - pulso) * 0.8 }, () => {
    ctx.strokeStyle = COR.medio;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(cx, cy, 10 + pulso * 46, 0, Math.PI * 2);
    ctx.stroke();
  });

  // Relógio digital: vira para 17:30 quando a narração diz a hora.
  const virou = t >= 0.72;
  const minutos = virou ? '30' : t >= 0.34 ? '29' : '28';
  const salto = virou ? 1 + 0.07 * (1 - avanco(t, 0.72, 0.35)) : 1;
  camada(ctx, { alfa, x: MEIO, y: 520, escala: salto }, () => {
    painel(ctx, -372, -214, 744, 330, { raio: 30, fundo: 'rgba(3, 11, 12, 0.84)' });
    texto(ctx, 'DIA ÚTIL, FIM DE TARDE', 0, -152, { peso: 700, tamanho: 28, espaco: 5, cor: COR.cinza, alinhar: 'centro' });
    const estilo = { fonte: 'Anton', tamanho: 236, espaco: 4 };
    const aceso = Math.floor(t * 2.6) % 2 === 0 || virou;
    const larguraHora = medir(ctx, '17', estilo);
    texto(ctx, '17', -44 - larguraHora, 82, estilo);
    if (aceso) texto(ctx, ':', 0, 62, { ...estilo, tamanho: 200, alinhar: 'centro' });
    texto(ctx, minutos, 44, 82, { ...estilo, cor: virou ? COR.medio : COR.branco });
  });

  // Preço subindo de 0,79 para 1,56.
  const subida = avanco(t, marca.dobro + 0.05, 0.95, suave);
  const preco = misturar(B3.unica, B3.ponta, subida);
  const entrada = avanco(t, 1.25, 0.45, salta);
  const tremor = t > marca.dobro && subida < 1 ? Math.sin(t * 95) * 5 : 0;
  camada(ctx, { alfa: alfa * limitar(entrada), x: MEIO + tremor, y: 900, escala: misturar(0.8, 1, entrada) }, () => {
    painel(ctx, -318, -186, 636, 72, { raio: 10, fundo: 'rgba(2, 8, 9, 0.93)', borda: null });
    texto(ctx, 'PREÇO DO kWh NO COMÉRCIO', 0, -138, { peso: 800, tamanho: 34, espaco: 2.5, alinhar: 'centro' });
    ctx.shadowColor = 'rgba(0, 0, 0, 0.7)';
    ctx.shadowBlur = 26;
    texto(ctx, reais(preco), 0, 96, { fonte: 'Anton', tamanho: 232, cor: subida > 0.35 ? COR.caro : COR.branco, alinhar: 'centro' });
  });
  const carimbo = marca.dobro + 0.92;
  camada(ctx, { alfa: alfa * avanco(t, carimbo, 0.12), x: MEIO, y: 1150, escala: misturar(1.9, 1, avanco(t, carimbo, 0.3, salta)), giro: -0.035 }, () => {
    painel(ctx, -216, -84, 432, 168, { raio: 20, fundo: COR.caro, borda: null });
    texto(ctx, porcento(B3.ponta / B3.unica - 1), 0, 58, { fonte: 'Anton', tamanho: 142, alinhar: 'centro' });
  });
}

function norma(ctx, t, { cena, marca }) {
  const { inicio, fim } = cena.norma;
  const alfa = presenca(t, inicio, fim, 0.35);
  const chegada = avanco(t, inicio, 0.75);
  camada(ctx, { alfa, x: MEIO, y: 780 + (1 - chegada) * 260, giro: misturar(-0.13, -0.035, chegada) + (t - inicio) * 0.004, escala: misturar(0.94, 1.03, avanco(t, inicio, fim - inicio, constante)) }, () => {
    ctx.shadowColor = 'rgba(0, 0, 0, 0.6)';
    ctx.shadowBlur = 50;
    ctx.shadowOffsetY = 24;
    painel(ctx, -410, -480, 820, 960, { raio: 8, fundo: '#F3F5F1', borda: null });
    ctx.shadowColor = 'transparent';
    const tinta = '#12201D';
    texto(ctx, 'DIÁRIO OFICIAL DA UNIÃO', 0, -374, { fonte: 'Barlow', tamanho: 78, cor: tinta, alinhar: 'centro' });
    ctx.fillStyle = tinta;
    ctx.fillRect(-350, -338, 700, 5);
    texto(ctx, 'Terça-feira, 22 de dezembro de 2026', -350, -290, { peso: 600, tamanho: 27, cor: '#33443F' });
    texto(ctx, 'Seção 1, p. 217', 350, -290, { peso: 600, tamanho: 27, cor: '#33443F', alinhar: 'direita' });
    ctx.fillRect(-350, -266, 700, 2);
    texto(ctx, 'RESOLUÇÃO NORMATIVA ANEEL', -350, -178, { fonte: 'Barlow', tamanho: 62, cor: tinta });
    texto(ctx, 'Nº 1.192', -350, -108, { fonte: 'Barlow', tamanho: 62, cor: tinta });
    const linhas = (x, y, larguras) => {
      ctx.fillStyle = '#C3CCC6';
      larguras.forEach((largura, i) => ctx.fillRect(x, y + i * 34, largura, 13));
    };
    linhas(-350, -58, [700, 664, 690]);
    const marcaTexto = avanco(t, marca.nome - 0.05, 0.7, suave);
    ctx.fillStyle = '#FFD23F';
    ctx.fillRect(-364, 74, 728 * marcaTexto, 136);
    texto(ctx, 'TARIFA HORA CERTA', 0, 180, { fonte: 'Anton', tamanho: 94, espaco: 1, cor: tinta, alinhar: 'centro' });
    linhas(-350, 250, [700, 676, 694, 652, 688, 420]);
  });
}

const RELOGIO = { x: MEIO, y: 800, raio: 268, espessura: 66 };

/** Anel de 24 horas: um preço hoje, três preços na regra nova. */
function relogio(ctx, t, { cena, marca }) {
  const alfa = presenca(t, cena.hoje.inicio, cena.faixas.fim, 0.35);
  const { x, y, raio } = RELOGIO;
  camada(ctx, { alfa }, () => {
    ctx.fillStyle = 'rgba(4, 14, 16, 0.72)';
    ctx.beginPath();
    ctx.arc(x, y, raio + 52, 0, Math.PI * 2);
    ctx.fill();
    const pintura = 24 * avanco(t, marca.tresPrecos - 0.1, 1.5, suave);
    arco(ctx, { ...RELOGIO, de: pintura, ate: 24 * avanco(t, cena.hoje.inicio + 0.15, 1.9, suave), cor: '#DCE6EA', brilho: 0.6 });
    const pulso = t > marca.caro ? 0.5 + 0.5 * Math.sin((t - marca.caro) * 6) : 0;
    for (const [de, ate, cor] of [[0, 16.5, COR.barato], [16.5, 17.5, COR.medio], [17.5, 20.5, COR.caro], [20.5, 21.5, COR.medio], [21.5, 24, COR.barato]]) {
      const ehPonta = cor === COR.caro;
      const apagado = (t > marca.caro && !ehPonta) || (t > marca.barato && t < marca.caro && cor !== COR.barato);
      const intensidade = apagado ? 0.38 : 1;
      camada(ctx, { alfa: misturar(1, intensidade, avanco(t, t > marca.caro ? marca.caro : marca.barato, 0.4)) }, () => {
        arco(ctx, { ...RELOGIO, espessura: RELOGIO.espessura + (ehPonta ? pulso * 8 : 0), de: de + 0.05, ate: Math.min(pintura, ate - 0.05), cor, brilho: ehPonta ? 1 + pulso : 1 });
      });
    }
    horasDoRelogio(ctx, { x, y, raio: raio - 72 });

    // Ponteiro que percorre as horas baratas e para na ponta.
    const passeio = t < marca.caro ? misturar(6, 14.5, avanco(t, marca.barato, marca.caro - marca.barato, suave)) : misturar(14.5, 19, avanco(t, marca.caro, 1.1, suave));
    const visivel = avanco(t, marca.barato, 0.3);
    const angulo = anguloDaHora(passeio);
    camada(ctx, { alfa: visivel, x: x + Math.cos(angulo) * (raio + 50), y: y + Math.sin(angulo) * (raio + 50), giro: angulo + Math.PI / 2 }, () => {
      ctx.fillStyle = COR.branco;
      ctx.beginPath();
      ctx.moveTo(0, 14);
      ctx.lineTo(-17, -20);
      ctx.lineTo(17, -20);
      ctx.closePath();
      ctx.fill();
    });

    // Preço no centro.
    const estados = [
      { de: marca.precoUnico - 0.1, ate: marca.tresPrecos, valor: B3.unica, cor: COR.branco },
      { de: marca.precoBarato - 0.1, ate: marca.caro, valor: B3.foraPonta, cor: COR.barato },
      { de: marca.precoPonta - 0.1, ate: cena.faixas.fim, valor: B3.ponta, cor: COR.caro },
    ];
    for (const { de, ate, valor, cor } of estados) {
      camada(ctx, { alfa: presenca(t, de, ate, 0.2, 0.15), x, y, escala: misturar(0.7, 1, avanco(t, de, 0.4, salta)) }, () => {
        texto(ctx, reais(valor), 0, 38, { fonte: 'Anton', tamanho: 102, cor, alinhar: 'centro' });
        texto(ctx, 'por kWh', 0, 88, { peso: 600, tamanho: 32, cor: COR.cinza, alinhar: 'centro' });
      });
    }
  });
}

function hoje(ctx, t, { cena, marca }) {
  cartao(ctx, t, { inicio: marca.anel - 0.3, fim: cena.hoje.fim, y: 236, sobre: 'HOJE, O DIA INTEIRO', titulo: 'UM PREÇO SÓ', cor: COR.branco });
  etiqueta(ctx, t, { inicio: marca.precoUnico - 1.1, fim: cena.hoje.fim, y: 1206, conteudo: 'ENEL SÃO PAULO · COMÉRCIO', cor: COR.ciano });
}

function faixas(ctx, t, { cena, marca }) {
  const { inicio, fim } = cena.faixas;
  cartao(ctx, t, { inicio, fim: marca.barato, y: 236, sobre: 'REGRA NOVA, EM DIA ÚTIL', titulo: '3 PREÇOS POR DIA', cor: COR.ciano });
  cartao(ctx, t, { inicio: marca.barato, fim: marca.caro, y: 236, sobre: 'NO RESTO DO DIA E NO FIM DE SEMANA', titulo: 'MAIS BARATO', cor: COR.barato });
  cartao(ctx, t, { inicio: marca.caro, fim, y: 236, sobre: 'HORÁRIO DE PONTA', titulo: '17H30 ÀS 20H30', cor: COR.caro });
  const fichas = [
    { de: marca.tresPrecos, nome: 'HOJE', valor: B3.unica, cor: COR.branco },
    { de: marca.precoBarato, nome: 'FORA DE PONTA', valor: B3.foraPonta, cor: COR.barato },
    { de: marca.precoPonta, nome: 'NA PONTA', valor: B3.ponta, cor: COR.caro },
  ];
  fichas.forEach(({ de, nome, valor, cor }, i) => {
    const x = MEIO + (i - 1) * 316;
    camada(ctx, { alfa: presenca(t, de, fim, 0.25), x, y: 1262, escala: misturar(0.85, 1, avanco(t, de, 0.4, salta)) }, () => {
      painel(ctx, -146, -74, 292, 148, { raio: 14 });
      ctx.fillStyle = cor;
      ctx.fillRect(-146 + 20, -52, 8, 104);
      texto(ctx, nome, -100, -22, { peso: 700, tamanho: 24, espaco: 0.5, cor: COR.cinza });
      texto(ctx, reais(valor), -100, 46, { fonte: 'Anton', tamanho: 60, cor });
    });
  });
}

function virada(ctx, t, { cena, marca }) {
  const { fim } = cena.virada;
  cartao(ctx, t, { inicio: cena.virada.inicio, fim: marca.industrias - 0.05, y: 236, sobre: 'SÓ QUE', titulo: 'NÃO É RUIM PARA TODOS', cor: COR.branco, tamanho: 92 });
  const acesas = Math.round(62 * avanco(t, marca.industrias, 1.7, suave));
  cartao(ctx, t, { inicio: marca.industrias - 0.05, fim, y: 236, sobre: 'DE CADA 100 PEQUENAS INDÚSTRIAS', titulo: `${acesas} PAGARIAM MENOS`, cor: COR.barato, tamanho: 92 });
  const chegada = cena.virada.inicio + 0.35;
  const alfa = presenca(t, chegada, fim);
  for (let i = 0; i < 100; i += 1) {
    const [coluna, linha] = [i % 10, Math.floor(i / 10)];
    const aparece = avanco(t, chegada + (coluna + linha) * 0.05, 0.35);
    camada(ctx, { alfa: alfa * aparece, x: 122 + coluna * 93, y: 512 + linha * 85 }, () => {
      ctx.drawImage(i < acesas ? FABRICA_ACESA : FABRICA_APAGADA, -34, -34, 68, 68);
    });
  }
}

function negocios(ctx, t, { cena, marca }) {
  const { inicio, fim } = cena.negocios;
  cartao(ctx, t, { inicio, fim: marca.diferenca, y: 236, sobre: 'SIMULAÇÃO COM O MESMO CONSUMO', titulo: '3.000 kWh POR MÊS', cor: COR.branco, tamanho: 88 });
  cartao(ctx, t, { inicio: marca.diferenca, fim, y: 236, sobre: 'O QUE DECIDE A CONTA', titulo: 'USO DAS 17H30 ÀS 20H30', cor: COR.caro, tamanho: 88 });
  const foco = avanco(t, marca.diferenca + 0.2, 0.5);

  // Os sete perfis simulados, antes de detalhar três deles.
  ['OFICINA', 'ESCRITÓRIO', 'PADARIA', 'MERCADO', 'LOJA DE RUA', 'RESTAURANTE', 'ACADEMIA'].forEach((perfil, i) => {
    const de = inicio + 0.35 + i * 0.14;
    const sozinho = i === 6;
    camada(ctx, { alfa: presenca(t, de, marca.oficina - 0.05), x: sozinho ? MEIO : 298 + (i % 2) * 484, y: 566 + Math.floor(i / 2) * 154, escala: misturar(0.8, 1, avanco(t, de, 0.4, salta)) }, () => {
      painel(ctx, -226, -62, 452, 124);
      texto(ctx, perfil, 0, 25, { fonte: 'Barlow', tamanho: 70, espaco: 1, alinhar: 'centro' });
    });
  });
  NEGOCIOS.forEach(({ id, nome, rotina, variacao, naPonta, curva, desenho }, i) => {
    const de = marca[id] - 0.1;
    const y = 470 + i * 288;
    camada(ctx, { alfa: presenca(t, de, fim, 0.3), x: (1 - avanco(t, de, 0.5)) * -90, y }, () => {
      painel(ctx, 72, 0, 936, 262);
      ctx.drawImage(desenho, 104, 24, 62, 62);
      texto(ctx, nome, 188, 74, { fonte: 'Barlow', tamanho: 60, espaco: 1 });
      texto(ctx, rotina, 188 + medir(ctx, nome, { fonte: 'Barlow', tamanho: 60, espaco: 1 }) + 20, 72, { peso: 500, tamanho: 28, cor: COR.cinza });

      // Consumo ao longo de um dia útil, com a ponta em vermelho. Mesma escala nas três.
      const [gx, base, largura, altura] = [104, 222, 520, 112];
      const revela = avanco(t, de + 0.2, 0.9, suave);
      const barra = largura / 48;
      for (let meia = 0; meia < 48; meia += 1) {
        const hora = meia / 2;
        const naHora = hora >= PONTA[0] && hora < PONTA[1];
        const h = (curva[Math.floor(hora)] / MAIOR_CONSUMO) * altura * limitar(revela * 1.6 - meia / 80);
        ctx.fillStyle = naHora ? COR.caro : '#6F8A94';
        camada(ctx, { alfa: naHora ? 1 : misturar(0.9, 0.42, foco) }, () => ctx.fillRect(gx + meia * barra, base - h, barra - 1.5, h));
      }
      ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
      ctx.fillRect(gx, base, largura, 2);
      for (const hora of [0, 12, 24]) texto(ctx, `${hora}h`, gx + (hora / 24) * largura, base + 28, { peso: 500, tamanho: 21, cor: COR.cinza, alinhar: hora === 0 ? 'left' : hora === 24 ? 'direita' : 'centro' });

      const conta = marca[`${id}Conta`] - 0.05;
      const cor = variacao < 0 ? COR.barato : COR.caro;
      camada(ctx, { alfa: avanco(t, conta, 0.2), x: 816, y: 152, escala: misturar(1.5, 1, avanco(t, conta, 0.35, salta)) }, () => {
        texto(ctx, porcento(variacao), 0, 44, { fonte: 'Anton', tamanho: 126, cor, alinhar: 'centro' });
      });
      camada(ctx, { alfa: avanco(t, conta, 0.2) * (1 - foco) }, () => texto(ctx, 'na conta de energia', 816, 234, { peso: 600, tamanho: 26, cor: COR.cinza, alinhar: 'centro' }));
      camada(ctx, { alfa: foco }, () => texto(ctx, `${numero(naPonta * 100, 1)}% da energia na ponta`, 816, 234, { peso: 700, tamanho: 26, cor: COR.caroTexto, alinhar: 'centro' }));
    });
  });
}

/** Doze contas de exemplo, com média acima da linha de corte. */
const CONTAS = [1720, 1850, 1900, 1780, 1690, 1640, 1700, 1820, 1950, 2010, 1930, 2050];

function datas(ctx, t, { cena, marca }) {
  const { inicio, fim } = cena.datas;
  cartao(ctx, t, { inicio, fim: marca.comeca, y: 236, sobre: 'PRESTE ATENÇÃO', titulo: 'DUAS DATAS', cor: COR.branco });
  cartao(ctx, t, { inicio: marca.comeca, fim: marca.quem, y: 236, sobre: 'A COBRANÇA COMEÇA EM', titulo: 'ABRIL DE 2028', cor: COR.caro });
  cartao(ctx, t, { inicio: marca.quem, fim: marca.corte, y: 236, sobre: 'MAS O ANO QUE DECIDE É', titulo: '2026', cor: COR.medio, tamanho: 120 });
  cartao(ctx, t, { inicio: marca.corte, fim: marca.dentro, y: 236, sobre: 'LINHA DE CORTE, MÉDIA POR MÊS', titulo: '1.800 kWh', cor: COR.medio, tamanho: 116 });
  cartao(ctx, t, { inicio: marca.dentro, fim, y: 236, sobre: 'MÉDIA IGUAL OU MAIOR', titulo: 'ENTRA EM ABRIL DE 2028', cor: COR.caro, tamanho: 88 });

  // Linha do tempo.
  const alfa = presenca(t, inicio + 0.1, fim);
  const y = 660 + 200 * (1 - avanco(t, marca.ano26 - 0.2, 0.7, suave));
  const [x0, passoAno] = [150, 300];
  const naLinha = (ano) => x0 + (ano - 2026) * passoAno;
  camada(ctx, { alfa }, () => {
    const comprimento = avanco(t, inicio + 0.1, 0.9, suave);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.fillRect(x0, y - 3, 780 * comprimento, 6);
    for (const ano of [2026, 2027, 2028]) {
      const visivel = avanco(t, inicio + 0.2 + (ano - 2026) * 0.2, 0.3);
      camada(ctx, { alfa: visivel }, () => {
        ctx.fillStyle = COR.branco;
        ctx.fillRect(naLinha(ano) - 2, y - 18, 4, 36);
        texto(ctx, String(ano), naLinha(ano) + 12, y + 58, { fonte: 'Barlow', tamanho: 50, cor: ano === 2026 && t > marca.quem ? COR.medio : COR.branco });
      });
    }
    // Abril de 2028.
    const cobra = avanco(t, marca.abril28 - 0.3, 0.45, salta);
    const xAbril = naLinha(2028.25);
    camada(ctx, { alfa: limitar(cobra), x: xAbril, y, escala: cobra }, () => {
      ctx.fillStyle = COR.caro;
      ctx.beginPath();
      ctx.arc(0, 0, 21, 0, Math.PI * 2);
      ctx.fill();
      texto(ctx, 'COBRANÇA', 0, -48, { peso: 800, tamanho: 28, espaco: 1, cor: COR.caroTexto, alinhar: 'centro' });
    });
    // 2026 inteiro e a seta até a cobrança.
    const decide = avanco(t, marca.quem + 0.1, 0.8, suave);
    ctx.fillStyle = COR.medio;
    ctx.fillRect(x0, y - 9, passoAno * decide, 18);
    const seta = avanco(t, marca.ano26 - 0.1, 0.9, suave);
    if (seta > 0) {
      const [sx, ex, topo] = [naLinha(2026.5), xAbril, y - 170];
      ctx.save();
      ctx.beginPath();
      ctx.rect(sx - 10, topo - 60, (ex - sx + 20) * seta, 300);
      ctx.clip();
      ctx.strokeStyle = COR.medio;
      ctx.lineWidth = 6;
      ctx.setLineDash([18, 12]);
      ctx.beginPath();
      ctx.moveTo(sx, y - 24);
      ctx.bezierCurveTo(sx + 60, topo - 10, ex - 60, topo - 10, ex, y - 86);
      ctx.stroke();
      ctx.restore();
    }
  });

  // Contas do ano de exemplo e a média.
  const contas = presenca(t, marca.ano26, fim);
  camada(ctx, { alfa: contas }, () => {
    const [gx, base, largura, altura] = [130, 1290, 820, 330];
    painel(ctx, 72, 800, 936, 560);
    texto(ctx, 'EXEMPLO: AS 12 CONTAS DE 2026, EM kWh', gx, 862, { peso: 700, tamanho: 28, espaco: 1.5, cor: COR.cinza });
    const escala = altura / 2300;
    CONTAS.forEach((kwh, i) => {
      const cresce = avanco(t, marca.ano26 + 0.15 + i * 0.09, 0.45);
      const h = kwh * escala * cresce;
      ctx.fillStyle = COR.medio;
      ctx.beginPath();
      ctx.roundRect(gx + (i * largura) / 12, base - h, largura / 12 - 12, h, [6, 6, 0, 0]);
      ctx.fill();
      texto(ctx, 'JFMAMJJASOND'[i], gx + (i * largura) / 12 + (largura / 12 - 12) / 2, base + 38, { peso: 600, tamanho: 26, cor: COR.cinza, alinhar: 'centro' });
    });
    const linha = avanco(t, marca.corte + 0.2, 0.8, suave);
    const yCorte = base - 1800 * escala;
    ctx.fillStyle = COR.branco;
    ctx.fillRect(gx - 14, yCorte - 3, (largura + 16) * linha, 6);
    camada(ctx, { alfa: avanco(t, marca.corteValor, 0.3) }, () => {
      const media = CONTAS.reduce((soma, kwh) => soma + kwh, 0) / CONTAS.length;
      texto(ctx, 'corte: 1.800', gx - 12, yCorte - 60, { peso: 700, tamanho: 30, cor: COR.branco });
      texto(ctx, `média: ${numero(media)}`, gx + largura, yCorte - 60, { peso: 800, tamanho: 34, cor: COR.medio, alinhar: 'direita' });
    });
  });
}

function solar(ctx, t, { cena, marca }) {
  const { inicio, fim } = cena.solar;
  const alfa = presenca(t, inicio, fim, 0.35);
  // Sol.
  camada(ctx, { alfa, x: 800, y: 590, giro: t * 0.35, escala: avanco(t, inicio + 0.1, 0.6, salta) }, () => {
    const brilho = ctx.createRadialGradient(0, 0, 30, 0, 0, 230);
    brilho.addColorStop(0, 'rgba(255, 196, 40, 0.55)');
    brilho.addColorStop(1, 'rgba(255, 196, 40, 0)');
    ctx.fillStyle = brilho;
    ctx.fillRect(-230, -230, 460, 460);
    ctx.fillStyle = '#FFC428';
    for (let i = 0; i < 12; i += 1) {
      ctx.rotate(Math.PI / 6);
      ctx.beginPath();
      ctx.roundRect(-8, -126, 16, 38, 8);
      ctx.fill();
    }
    ctx.beginPath();
    ctx.arc(0, 0, 70, 0, Math.PI * 2);
    ctx.fill();
  });
  // Painéis em perspectiva, montados fileira por fileira.
  const canto = (u, v) => [misturar(misturar(232, 852, u), misturar(108, 912, u), v), misturar(730, 1040, v)];
  camada(ctx, { alfa }, () => {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
    ctx.beginPath();
    ctx.ellipse(510, 1092, 430, 34, 0, 0, Math.PI * 2);
    ctx.fill();
    for (let v = 0; v < 3; v += 1) {
      for (let u = 0; u < 6; u += 1) {
        const chega = avanco(t, inicio + 0.25 + (u + v * 1.5) * 0.06, 0.35, salta);
        if (chega <= 0) continue;
        const vaos = [[u + 0.03, v + 0.04], [u + 0.97, v + 0.04], [u + 0.97, v + 0.96], [u + 0.03, v + 0.96]].map(([a, b]) => canto(a / 6, b / 3));
        ctx.globalAlpha = alfa * limitar(chega);
        const tinta = ctx.createLinearGradient(vaos[0][0], vaos[0][1], vaos[2][0], vaos[2][1]);
        tinta.addColorStop(0, '#3E7FD8');
        tinta.addColorStop(1, '#143C86');
        ctx.fillStyle = tinta;
        ctx.beginPath();
        vaos.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = 'rgba(214, 232, 255, 0.85)';
        ctx.lineWidth = 3;
        ctx.stroke();
      }
    }
    ctx.globalAlpha = alfa;
  });
  cartao(ctx, t, { inicio, fim: marca.abril27, y: 236, sobre: 'VAI INSTALAR?', titulo: 'ENERGIA SOLAR', cor: '#FFC428' });
  cartao(ctx, t, { inicio: marca.abril27, fim, y: 236, sobre: 'USINAS LIGADAS A PARTIR DE', titulo: '5 DE ABRIL DE 2027', cor: '#FFC428' });
  etiqueta(ctx, t, { inicio: marca.direto - 0.1, fim, y: 1160, conteudo: 'DIRETO NA TARIFA HORA CERTA', cor: COR.caro, tamanho: 36 });
  etiqueta(ctx, t, { inicio: marca.direto + 0.9, fim, y: 1252, conteudo: 'SEM CONSUMO MÍNIMO', cor: COR.caro, tamanho: 36 });
}

/** Régua com uma linha de corte: um lado de cada cor. */
function regua(ctx, t, { de, y, divisa, esquerda, direita, corEsquerda, corDireita, valorDivisa, pontos = [] }) {
  const [x, largura] = [122, 836];
  const abre = avanco(t, de, 0.8, suave);
  const corte = x + largura * divisa;
  ctx.fillStyle = corEsquerda;
  ctx.fillRect(x, y, Math.min(largura * abre, largura * divisa - 3), 38);
  ctx.fillStyle = corDireita;
  if (abre > divisa) ctx.fillRect(corte + 3, y, largura * (abre - divisa), 38);
  camada(ctx, { alfa: avanco(t, de + 0.5, 0.3) }, () => {
    ctx.fillStyle = COR.branco;
    ctx.fillRect(corte - 3, y - 20, 6, 78);
    texto(ctx, valorDivisa, corte, y - 34, { fonte: 'Anton', tamanho: 50, alinhar: 'centro' });
    texto(ctx, esquerda, x, y + 92, { peso: 800, tamanho: 30, cor: COR.branco });
    texto(ctx, direita, x + largura, y + 92, { peso: 800, tamanho: 30, cor: COR.branco, alinhar: 'direita' });
  });
  pontos.forEach(({ lugar, nome }, i) => camada(ctx, { alfa: avanco(t, de + 0.8 + i * 0.15, 0.3) }, () => {
    ctx.fillStyle = COR.branco;
    ctx.beginPath();
    ctx.arc(x + largura * lugar, y + 19, 11, 0, Math.PI * 2);
    ctx.fill();
    texto(ctx, nome, x + largura * lugar, y - 14, { peso: 600, tamanho: 22, cor: COR.cinza, alinhar: 'centro' });
  }));
}

function acao(ctx, t, { cena, marca }) {
  const { inicio, fim } = cena.acao;
  cartao(ctx, t, { inicio, fim, y: 226, sobre: 'O QUE FAZER AGORA', titulo: '2 CONTAS', cor: COR.ciano, tamanho: 96 });
  const quadro = (de, y, ordem, tituloDoQuadro, conteudo) => camada(ctx, { alfa: presenca(t, de, fim), y: y + (1 - avanco(t, de, 0.5)) * 60 }, () => {
    painel(ctx, 72, 0, 936, 420);
    ctx.fillStyle = COR.ciano;
    ctx.beginPath();
    ctx.arc(150, 84, 42, 0, Math.PI * 2);
    ctx.fill();
    texto(ctx, String(ordem), 150, 108, { fonte: 'Anton', tamanho: 58, cor: COR.fundo, alinhar: 'centro' });
    tituloDoQuadro.forEach((linha, i) => texto(ctx, linha, 216, 78 + i * 52, { fonte: 'Barlow', tamanho: 56, espaco: 0.5 }));
    conteudo();
  });
  quadro(inicio + 0.3, 470, 1, ['MÉDIA MENSAL', 'DAS CONTAS DE 2026'], () => regua(ctx, t, {
    de: marca.conta1 + 0.3, y: 272, divisa: 0.55, valorDivisa: '1.800 kWh', esquerda: 'FORA DA 1ª ETAPA', direita: 'ENTRA EM 2028', corEsquerda: '#6F8A94', corDireita: COR.medio,
  }));
  quadro(inicio + 0.55, 920, 2, ['ENERGIA USADA', 'DAS 17H30 ÀS 20H30'], () => regua(ctx, t, {
    de: marca.conta2 + 0.3, y: 272, divisa: 0.36, valorDivisa: '9%', esquerda: 'TENDE A PAGAR MENOS', direita: 'TENDE A PAGAR MAIS', corEsquerda: COR.barato, corDireita: COR.caro,
  }));
}

function fim(ctx, t, { cena }, { logo }) {
  const { inicio } = cena.fim;
  const chega = avanco(t, inicio + 0.1, 0.7);
  camada(ctx, { alfa: chega, x: MEIO, y: 640, escala: misturar(0.92, 1, chega) }, () => {
    const largura = 760;
    ctx.drawImage(logo, -largura / 2, -60, largura, (largura * logo.height) / logo.width);
    texto(ctx, 'ENGENHARIA ELÉTRICA DESDE 1996', 0, 128, { peso: 600, tamanho: 32, espaco: 5, cor: COR.cinza, alinhar: 'centro' });
  });
  camada(ctx, { alfa: avanco(t, inicio + 0.7, 0.4), x: MEIO, y: 1010, escala: misturar(0.9, 1, avanco(t, inicio + 0.7, 0.5, salta)) }, () => {
    painel(ctx, -400, -96, 800, 216, { raio: 24, borda: COR.ciano, espessura: 3 });
    texto(ctx, 'PASSO A PASSO E SIMULAÇÃO', 0, -28, { peso: 700, tamanho: 30, espaco: 3, cor: COR.cinza, alinhar: 'centro' });
    texto(ctx, 'electrom.eng.br/blog', 0, 68, { fonte: 'Barlow', tamanho: 88, cor: COR.ciano, alinhar: 'centro' });
  });
}

const CENAS = { gancho, norma, hoje, faixas, virada, negocios, datas, solar, acao, fim };

export function desenharCenas(ctx, t, tempo, recursos) {
  if (t >= tempo.cena.hoje.inicio && t <= tempo.cena.faixas.fim) relogio(ctx, t, tempo);
  for (const [nome, desenhar] of Object.entries(CENAS)) {
    const { inicio, fim: termina } = tempo.cena[nome];
    if (t >= inicio - 0.05 && t <= termina) desenhar(ctx, t, tempo, recursos);
  }
}

/** Sons de apoio: [instante, tipo, volume]. */
export function sons({ cena, marca }) {
  return [
    [0.0, 'tique', 0.5], [0.34, 'tique', 0.5], [0.72, 'toque', 0.9],
    [marca.dobro - 1.0, 'subida', 0.6], [marca.dobro + 0.92, 'impacto', 1],
    ...['norma', 'hoje', 'faixas', 'virada', 'negocios', 'datas', 'solar', 'acao', 'fim'].map((nome) => [cena[nome].inicio - 0.18, 'sopro', 0.7]),
    [marca.nome, 'risco', 0.5], [marca.precoUnico, 'toque', 0.5], [marca.precoBarato, 'toque', 0.6], [marca.precoPonta, 'impacto', 0.55],
    [marca.industrias + 1.7, 'acerto', 0.7],
    [marca.oficinaConta, 'acerto', 0.6], [marca.restauranteConta, 'toque', 0.6], [marca.academiaConta, 'impacto', 0.4],
    [marca.abril28, 'toque', 0.6], [marca.ano26, 'sopro', 0.4], [marca.dentro, 'impacto', 0.45],
    [marca.abril27, 'toque', 0.6], [marca.direto, 'toque', 0.6],
    [marca.conta1, 'toque', 0.5], [marca.conta2, 'toque', 0.5], [cena.fim.inicio + 0.7, 'acerto', 0.7],
  ];
}
