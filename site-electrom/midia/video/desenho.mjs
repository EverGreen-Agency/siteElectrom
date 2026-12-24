/** Ferramentas de desenho dos vídeos verticais: cores, movimento, textos, cartões e mapa. */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createCanvas, GlobalFonts, loadImage } from '@napi-rs/canvas';

export const LARGURA = 1080;
export const ALTURA = 1920;
const PASTA = fileURLToPath(new URL('.', import.meta.url));

for (const [arquivo, nome] of [
  ['Inter-opsz-wght.ttf', 'Inter'],
  ['Anton-Regular.ttf', 'Anton'],
  ['BarlowCondensed-ExtraBold.ttf', 'Barlow'],
  ['BarlowCondensed-SemiBold.ttf', 'Barlow Leve'],
]) {
  if (!GlobalFonts.registerFromPath(`${PASTA}../fontes/${arquivo}`, nome)) throw new Error(`Fonte não carregada: ${arquivo}`);
}

/** As cores dos horários são as mesmas dos infográficos, mais claras para ler sobre o mapa. */
export const COR = {
  fundo: '#0C1713',
  branco: '#FFFFFF',
  cinza: '#B9C5D0',
  ciano: '#00F0FF',
  barato: '#3FA9F5',
  medio: '#FFB020',
  caro: '#FF4B3E',
  caroTexto: '#FF7268',
  painel: 'rgba(5, 17, 19, 0.88)',
  borda: 'rgba(122, 226, 236, 0.38)',
};

// ---------------------------------------------------------------- movimento

export const limitar = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const misturar = (a, b, x) => a + (b - a) * x;
export const constante = (x) => x;
export const freia = (x) => 1 - (1 - x) ** 3;
export const acelera = (x) => x ** 3;
export const suave = (x) => (x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2);
export const salta = (x) => 1 + 2.70158 * (x - 1) ** 3 + 1.70158 * (x - 1) ** 2;

/** Vai de 0 a 1 entre `inicio` e `inicio + duracao`. */
export const avanco = (t, inicio, duracao = 0.4, curva = freia) => curva(limitar((t - inicio) / duracao));

/** 1 enquanto o elemento está em cena, com entrada e saída suaves. */
export const presenca = (t, inicio, fim, entrada = 0.3, saida = 0.22) =>
  Math.min(avanco(t, inicio, entrada), 1 - avanco(t, fim - saida, saida, constante));

// ---------------------------------------------------------------- básicos

export function camada(ctx, { alfa = 1, x = 0, y = 0, escala = 1, giro = 0 }, desenhar) {
  if (alfa <= 0.004 || escala <= 0) return;
  ctx.save();
  ctx.globalAlpha *= alfa;
  ctx.translate(x, y);
  if (giro) ctx.rotate(giro);
  if (escala !== 1) ctx.scale(escala, escala);
  desenhar();
  ctx.restore();
}

export function definirFonte(ctx, { fonte = 'Inter', peso = 800, tamanho = 40, espaco = 0 } = {}) {
  ctx.font = `${tamanho}px "${fonte}"`;
  ctx.fontVariationSettings = fonte === 'Inter' ? `"wght" ${peso}` : 'normal';
  ctx.letterSpacing = `${espaco}px`;
}

export function medir(ctx, conteudo, estilo) {
  definirFonte(ctx, estilo);
  return ctx.measureText(conteudo).width - (estilo.espaco ?? 0);
}

export function texto(ctx, conteudo, x, y, estilo = {}) {
  definirFonte(ctx, estilo);
  ctx.fillStyle = estilo.cor ?? COR.branco;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  const largura = ctx.measureText(conteudo).width - (estilo.espaco ?? 0);
  const inicio = { centro: x - largura / 2, direita: x - largura }[estilo.alinhar] ?? x;
  ctx.fillText(conteudo, inicio, y);
  return largura;
}

/** Quebra em linhas que cabem em `maximo`, com comprimentos parecidos. */
export function quebrar(ctx, conteudo, maximo, estilo) {
  definirFonte(ctx, estilo);
  const montar = (limite) => {
    const linhas = [''];
    for (const palavra of conteudo.split(' ')) {
      const tentativa = linhas.at(-1) ? `${linhas.at(-1)} ${palavra}` : palavra;
      if (ctx.measureText(tentativa.replace(/[*!]/g, '')).width <= limite || !linhas.at(-1)) linhas[linhas.length - 1] = tentativa;
      else linhas.push(palavra);
    }
    return linhas;
  };
  let linhas = montar(maximo);
  for (let limite = maximo - 20; linhas.length > 1 && limite > maximo * 0.4; limite -= 20) {
    const tentativa = montar(limite);
    if (tentativa.length > linhas.length) break;
    linhas = tentativa;
  }
  return linhas;
}

export function painel(ctx, x, y, largura, altura, { raio = 18, fundo = COR.painel, borda = COR.borda, espessura = 2 } = {}) {
  ctx.beginPath();
  ctx.roundRect(x, y, largura, altura, raio);
  ctx.fillStyle = fundo;
  ctx.fill();
  if (borda) {
    ctx.strokeStyle = borda;
    ctx.lineWidth = espessura;
    ctx.stroke();
  }
}

// ---------------------------------------------------------------- peças

/** Cartão com uma linha pequena e um título grande e estreito. Entra com um leve salto. */
export function cartao(ctx, t, { inicio, fim, y, sobre, titulo, cor = COR.ciano, tamanho = 104, x = LARGURA / 2 }) {
  const alfa = presenca(t, inicio, fim);
  if (alfa <= 0) return;
  const pequeno = { peso: 700, tamanho: 27, espaco: 4 };
  const grande = { fonte: 'Anton', tamanho, espaco: 1 };
  const largura = Math.max(medir(ctx, sobre, pequeno), medir(ctx, titulo, grande)) + 84;
  const altura = tamanho + 104;
  camada(ctx, { alfa, x, y: y + altura / 2, escala: misturar(0.86, 1, avanco(t, inicio, 0.42, salta)) }, () => {
    painel(ctx, -largura / 2, -altura / 2, largura, altura);
    texto(ctx, sobre, 0, -altura / 2 + 52, { ...pequeno, cor: COR.cinza, alinhar: 'centro' });
    texto(ctx, titulo, 0, altura / 2 - 34, { ...grande, cor, alinhar: 'centro' });
  });
}

/** Etiqueta preta com uma barra colorida à esquerda, ancorada pelo centro. */
export function etiqueta(ctx, t, { inicio, fim, x = LARGURA / 2, y, conteudo, cor = COR.ciano, tamanho = 32 }) {
  const alfa = presenca(t, inicio, fim, 0.25);
  if (alfa <= 0) return;
  const estilo = { peso: 800, tamanho, espaco: 1.5 };
  const largura = medir(ctx, conteudo, estilo) + 56;
  const altura = tamanho * 2;
  const aberta = avanco(t, inicio, 0.35);
  camada(ctx, { alfa, x: x - largura / 2, y }, () => {
    ctx.fillStyle = 'rgba(2, 8, 9, 0.93)';
    ctx.fillRect(0, 0, largura * aberta, altura);
    ctx.fillStyle = cor;
    ctx.fillRect(0, 0, 9, altura);
    ctx.beginPath();
    ctx.rect(0, 0, largura * aberta, altura);
    ctx.clip();
    texto(ctx, conteudo, 32, altura / 2 + tamanho * 0.36, estilo);
  });
}

/** Legenda: *destaque* em ciano e !alerta! em vermelho. */
export function legenda(ctx, conteudo, y, alfa) {
  const estilo = { peso: 800, tamanho: 60, espaco: 0 };
  const linhas = quebrar(ctx, conteudo, 900, estilo);
  const altura = 74;
  let marca = null;
  camada(ctx, { alfa, y: y - ((linhas.length - 1) * altura) / 2 + (1 - alfa) * 10 }, () => {
    linhas.forEach((linha, i) => {
      definirFonte(ctx, estilo);
      let x = LARGURA / 2 - ctx.measureText(linha.replace(/[*!]/g, '')).width / 2;
      ctx.shadowColor = 'rgba(0, 0, 0, 0.85)';
      ctx.shadowBlur = 14;
      ctx.shadowOffsetY = 3;
      for (const parte of linha.split(/([*!])/)) {
        if (parte === '*' || parte === '!') {
          marca = marca === parte ? null : parte;
          continue;
        }
        if (!parte) continue;
        x += texto(ctx, parte, x, i * altura, { ...estilo, cor: { '*': COR.ciano, '!': COR.caroTexto }[marca] ?? COR.branco });
      }
    });
  });
}

// ---------------------------------------------------------------- relógio de 24 horas

export const anguloDaHora = (hora) => (hora / 24) * Math.PI * 2 - Math.PI / 2;

/** Arco do relógio entre duas horas, com brilho. */
export function arco(ctx, { x, y, raio, espessura, de, ate, cor, brilho = 1 }) {
  if (ate <= de) return;
  ctx.lineCap = 'butt';
  ctx.strokeStyle = cor;
  for (const [extra, alfa] of [[44, 0.07], [24, 0.13], [0, 1]]) {
    camada(ctx, { alfa: extra ? alfa * brilho : 1 }, () => {
      ctx.lineWidth = espessura + extra;
      ctx.beginPath();
      ctx.arc(x, y, raio, anguloDaHora(de), anguloDaHora(Math.min(ate, de + 23.995)));
      ctx.stroke();
    });
  }
}

export function horasDoRelogio(ctx, { x, y, raio }) {
  for (const hora of [0, 6, 12, 18]) {
    const angulo = anguloDaHora(hora);
    texto(ctx, `${hora}h`, x + Math.cos(angulo) * raio, y + Math.sin(angulo) * raio + 11, { peso: 700, tamanho: 30, cor: COR.branco, alinhar: 'centro' });
  }
}

// ---------------------------------------------------------------- mapa

/** Recorte das imagens de satélite, em metros (Mercator): oeste, sul, leste, norte. */
const RECORTE = [-6456530, -4466543, -4230141, -508517];
const mercator = (lon, lat) => [lon * 111319.490793, Math.log(Math.tan(((90 + lat) * Math.PI) / 360)) * 6378137];

function repintar(imagem, cor) {
  const tela = createCanvas(imagem.width, imagem.height);
  const ctx = tela.getContext('2d');
  ctx.drawImage(imagem, 0, 0);
  const quadro = ctx.getImageData(0, 0, tela.width, tela.height);
  const { data } = quadro;
  for (let i = 0; i < data.length; i += 4) {
    const [r, g, b] = cor(data[i], data[i + 1], data[i + 2]);
    data[i] = r;
    data[i + 1] = g;
    data[i + 2] = b;
  }
  ctx.putImageData(quadro, 0, 0);
  return tela;
}

/** Troca o roxo da imagem noturna pelo petróleo da marca e doura as luzes. */
const noitePetroleo = (r, g, b) => {
  const luz = r * 0.4 + g * 0.5 + b * 0.1;
  const brilho = limitar((luz - 46) / 80) ** 0.8;
  const chao = limitar((luz - 4) / 30) * 1.15;
  return [misturar(5 + chao * 13, 255, brilho), misturar(15 + chao * 38, 204, brilho), misturar(22 + chao * 40, 96, brilho)];
};
const diaClaro = (r, g, b) => [r * 1.42 + 4, g * 1.38 + 6, b * 1.3 + 8].map((v) => Math.min(v, 255));

function vinheta() {
  const tela = createCanvas(LARGURA, ALTURA);
  const ctx = tela.getContext('2d');
  const centro = ctx.createRadialGradient(540, 820, 420, 540, 860, 1180);
  centro.addColorStop(0, 'rgba(3, 10, 11, 0)');
  centro.addColorStop(1, 'rgba(3, 10, 11, 0.82)');
  ctx.fillStyle = centro;
  ctx.fillRect(0, 0, LARGURA, ALTURA);
  for (const [de, ate, forca] of [[0, 260, 0.72], [ALTURA, 1230, 0.86]]) {
    const faixa = ctx.createLinearGradient(0, de, 0, ate);
    faixa.addColorStop(0, `rgba(3, 10, 11, ${forca})`);
    faixa.addColorStop(0.45, `rgba(3, 10, 11, ${forca * 0.72})`);
    faixa.addColorStop(1, 'rgba(3, 10, 11, 0)');
    ctx.fillStyle = faixa;
    ctx.fillRect(0, Math.min(de, ate), LARGURA, Math.abs(ate - de));
  }
  return tela;
}

export async function carregarMapa() {
  const dia = repintar(await loadImage(`${PASTA}mapas/sudeste_dia.jpg`), diaClaro);
  const noite = repintar(await loadImage(`${PASTA}mapas/sudeste_noite.jpg`), noitePetroleo);
  const estado = JSON.parse(readFileSync(`${PASTA}mapas/sao-paulo.json`, 'utf8'));
  return { dia, noite, estado, vinheta: vinheta() };
}

/** Desenha o mapa e devolve a função que converte longitude e latitude em pontos da tela. */
export function desenharMapa(ctx, mapa, { lon, lat, zoom, noite, escuro }) {
  const { width: w, height: h } = mapa.dia;
  const naImagem = (lo, la) => {
    const [mx, my] = mercator(lo, la);
    return [((mx - RECORTE[0]) / (RECORTE[2] - RECORTE[0])) * w, ((RECORTE[3] - my) / (RECORTE[3] - RECORTE[1])) * h];
  };
  const [cx, cy] = naImagem(lon, lat);
  const [sw, sh] = [w / zoom, h / zoom];
  const sx = limitar(cx - sw / 2, 0, w - sw);
  const sy = limitar(cy - sh / 2, 0, h - sh);
  if (noite < 0.999) ctx.drawImage(mapa.dia, sx, sy, sw, sh, 0, 0, LARGURA, ALTURA);
  if (noite > 0.001) camada(ctx, { alfa: noite }, () => ctx.drawImage(mapa.noite, sx, sy, sw, sh, 0, 0, LARGURA, ALTURA));
  ctx.fillStyle = `rgba(5, 17, 18, ${escuro})`;
  ctx.fillRect(0, 0, LARGURA, ALTURA);
  ctx.drawImage(mapa.vinheta, 0, 0);
  return (lo, la) => {
    const [ix, iy] = naImagem(lo, la);
    return [((ix - sx) / sw) * LARGURA, ((iy - sy) / sh) * ALTURA];
  };
}

/** Contorno do estado de São Paulo sendo traçado, com preenchimento opcional. */
export function contornoDoEstado(ctx, mapa, ponto, { tracado, cor = COR.ciano, preenchido = 0, alfa = 1 }) {
  if (tracado <= 0 || alfa <= 0) return;
  for (const poligono of mapa.estado) {
    const pontos = poligono.map(([lo, la]) => ponto(lo, la));
    ctx.beginPath();
    pontos.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    const total = pontos.reduce((soma, [x, y], i) => (i ? soma + Math.hypot(x - pontos[i - 1][0], y - pontos[i - 1][1]) : 0), 0);
    if (preenchido > 0) {
      camada(ctx, { alfa: alfa * preenchido * 0.24 }, () => {
        ctx.fillStyle = cor;
        ctx.fill();
      });
    }
    ctx.save();
    ctx.setLineDash([total * tracado, total]);
    ctx.lineJoin = 'round';
    ctx.strokeStyle = cor;
    for (const [largura, forca] of [[22, 0.09], [12, 0.2], [4.5, 1]]) {
      ctx.globalAlpha = alfa * forca;
      ctx.lineWidth = largura;
      ctx.stroke();
    }
    ctx.restore();
  }
}
