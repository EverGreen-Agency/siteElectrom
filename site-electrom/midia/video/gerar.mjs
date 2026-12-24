/**
 * Monta um vídeo vertical a partir do roteiro, da narração e das cenas.
 *
 *   node gerar.mjs tarifa-hora-certa                  vídeo completo
 *   node gerar.mjs tarifa-hora-certa --folha          folha de conferência com 40 quadros
 *   node gerar.mjs tarifa-hora-certa --quadro 4.3     um quadro só, em PNG
 *
 * Saídas: saida/<nome>.mp4 (1080x1920, para as redes) e public/videos/<nome>.mp4 e .jpg (para o site).
 */
import { spawn, spawnSync } from 'node:child_process';
import { once } from 'node:events';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createCanvas, loadImage } from '@napi-rs/canvas';
import { ALTURA, avanco, camada, carregarMapa, constante, COR, desenharMapa, LARGURA, legenda, misturar, quebrar, suave, texto } from './desenho.mjs';
import { gravarTrilha } from './som.mjs';

const PASTA = fileURLToPath(new URL('.', import.meta.url));
const PUBLICO = fileURLToPath(new URL('../../public/', import.meta.url));
const QUADROS_POR_SEGUNDO = 30;
const FOLGA_FINAL = 1.6;
const PARTES = 3;

const [, , nome, opcao, valor] = process.argv;
if (!nome) throw new Error('Diga o nome do roteiro, por exemplo: node gerar.mjs tarifa-hora-certa');

function rodar(programa, argumentos) {
  const { status, stderr } = spawnSync(programa, argumentos, { maxBuffer: 1 << 28 });
  if (status !== 0) throw new Error(`${programa} falhou:\n${stderr}`);
}

const roteiro = JSON.parse(readFileSync(`${PASTA}roteiros/${nome}.json`, 'utf8'));
const falas = JSON.parse(readFileSync(`${PASTA}narracao/${nome}.tempos.json`, 'utf8'));
if (falas.length !== roteiro.trechos.length) throw new Error('Roteiro e tempos não combinam. Rode: node alinhar.mjs ' + nome);
const cenas = await import(`./cenas/${nome}.mjs`);

/** Início e fim de cada cena e o instante de cada marca do roteiro. */
function montarTempo() {
  const total = falas.at(-1)[1] + FOLGA_FINAL;
  const cena = {};
  const marca = {};
  roteiro.trechos.forEach((trecho, i) => {
    const inicio = falas[i][0];
    if (trecho.id) marca[trecho.id] = inicio;
    if (!cena[trecho.cena]) {
      const comeco = i === 0 ? 0 : inicio - 0.12;
      if (i > 0) cena[roteiro.trechos[i - 1].cena].fim = comeco;
      cena[trecho.cena] = { inicio: comeco, fim: total };
    }
  });
  return { cena, marca, total };
}
const tempo = montarTempo();
const cameras = cenas.camera(tempo);

function posicaoDaCamera(t) {
  const i = Math.max(cameras.findLastIndex((quadro) => quadro.t <= t), 0);
  const [a, b] = [cameras[i], cameras[i + 1] ?? cameras[i]];
  const x = b.t > a.t ? suave(Math.min((t - a.t) / (b.t - a.t), 1)) : 0;
  return Object.fromEntries(['lon', 'lat', 'zoom', 'noite', 'escuro'].map((campo) => [campo, misturar(a[campo], b[campo], x)]));
}

function legendaDoInstante(ctx, t) {
  const i = falas.findLastIndex(([inicio]) => inicio - 0.05 <= t);
  if (i < 0) return;
  const inicio = falas[i][0] - 0.05;
  const fim = Math.min(falas[i][1] + 0.35, (falas[i + 1]?.[0] ?? tempo.total) - 0.05);
  const alfa = Math.min(avanco(t, inicio, 0.1), 1 - avanco(t, fim - 0.07, 0.07, constante));
  legenda(ctx, roteiro.trechos[i].legenda, 1512, alfa);
}

function moldura(ctx, t, logo) {
  const largura = 268;
  camada(ctx, { alfa: 1 - avanco(t, tempo.cena.fim.inicio, 0.3) }, () => ctx.drawImage(logo, 72, 96, largura, (largura * logo.height) / logo.width));
  const [principal, apoio] = cenas.titulo;
  const estilo = { peso: 800, tamanho: 27, espaco: 1.5 };
  const w = texto(ctx, principal, LARGURA - 72, 116, { ...estilo, alinhar: 'direita' });
  camada(ctx, { alfa: 0.35 + 0.65 * (0.5 + 0.5 * Math.cos(t * 4)) }, () => {
    ctx.fillStyle = COR.caro;
    ctx.beginPath();
    ctx.arc(LARGURA - 72 - w - 22, 107, 8, 0, Math.PI * 2);
    ctx.fill();
  });
  texto(ctx, apoio, LARGURA - 72, 150, { peso: 600, tamanho: 21, espaco: 1.6, cor: COR.cinza, alinhar: 'direita' });

  const cena = Object.keys(tempo.cena).findLast((chave) => tempo.cena[chave].inicio <= t);
  const fonte = { peso: 500, tamanho: 25, cor: COR.cinza };
  quebrar(ctx, cenas.fontes[cena], 936, fonte).forEach((linha, i) => texto(ctx, linha, LARGURA / 2, 1690 + i * 34, { ...fonte, alinhar: 'centro' }));
}

const [mapa, logo] = await Promise.all([carregarMapa(), loadImage(`${PUBLICO}ElectROM - Horizontal.png`)]);
const tela = createCanvas(LARGURA, ALTURA);
const ctx = tela.getContext('2d');

function desenhar(t) {
  ctx.reset();
  const ponto = desenharMapa(ctx, mapa, posicaoDaCamera(t));
  cenas.desenharCenas(ctx, t, tempo, { mapa, ponto, logo });
  moldura(ctx, t, logo);
  legendaDoInstante(ctx, t);
}

const VIDEO = `${PASTA}saida/${nome}.mp4`;
const parteDe = (i) => `${PASTA}saida/${nome}.parte${i}.mp4`;
const totalDeQuadros = Math.round(tempo.total * QUADROS_POR_SEGUNDO);

/** Desenha uma parte do vídeo e entrega os quadros ao ffmpeg. */
async function renderizarParte(i) {
  const ffmpeg = spawn('ffmpeg', [
    '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${LARGURA}x${ALTURA}`, '-r', String(QUADROS_POR_SEGUNDO), '-i', '-',
    '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709',
    '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '17', '-threads', '2', parteDe(i),
  ], { stdio: ['pipe', 'inherit', 'inherit'] });
  const [de, ate] = [i, i + 1].map((n) => Math.round((totalDeQuadros * n) / PARTES));
  for (let quadro = de; quadro < ate; quadro += 1) {
    desenhar(quadro / QUADROS_POR_SEGUNDO);
    if (!ffmpeg.stdin.write(Buffer.from(tela.data()))) await once(ffmpeg.stdin, 'drain');
    if ((quadro - de) % 150 === 0) console.log(`parte ${i + 1}: ${Math.round(((quadro - de) / (ate - de)) * 100)}%`);
  }
  ffmpeg.stdin.end();
  const [codigo] = await once(ffmpeg, 'close');
  if (codigo !== 0) throw new Error(`ffmpeg falhou na parte ${i + 1}`);
}

function misturarSom() {
  const trilha = `${PASTA}saida/${nome}.trilha.wav`;
  gravarTrilha(trilha, tempo, cenas.sons(tempo));
  const som = `${PASTA}saida/${nome}.som.wav`;
  // A trilha abaixa quando a voz entra. Volume final no padrão das redes: -14 LUFS.
  rodar('ffmpeg', ['-v', 'error', '-y', '-i', `${PASTA}narracao/${nome}.mp3`, '-i', trilha, '-filter_complex',
    `[0:a]aresample=48000,apad=whole_dur=${tempo.total},pan=stereo|c0=c0|c1=c0,asplit=2[voz][chave];`
    + '[1:a]aresample=48000[fundo];[fundo][chave]sidechaincompress=threshold=0.03:ratio=4:attack=25:release=320[baixo];'
    + '[voz][baixo]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=9[s]',
    '-map', '[s]', '-ar', '48000', '-t', String(tempo.total), som]);
  return som;
}

async function gerarTudo() {
  const inicio = Date.now();
  const processos = Array.from({ length: PARTES }, (_, i) => spawn(process.execPath, [fileURLToPath(import.meta.url), nome, '--parte', String(i)], { stdio: 'inherit' }));
  const codigos = await Promise.all(processos.map((processo) => once(processo, 'close').then(([codigo]) => codigo)));
  if (codigos.some((codigo) => codigo !== 0)) throw new Error('Uma das partes do vídeo falhou.');

  const lista = `${PASTA}saida/${nome}.partes.txt`;
  writeFileSync(lista, Array.from({ length: PARTES }, (_, i) => `file '${parteDe(i)}'`).join('\n'));
  rodar('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', lista, '-i', misturarSom(), '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', VIDEO]);

  mkdirSync(`${PUBLICO}videos`, { recursive: true });
  const web = `${PUBLICO}videos/${nome}`;
  rodar('ffmpeg', ['-v', 'error', '-y', '-i', VIDEO, '-vf', 'scale=720:1280:flags=lanczos', '-c:v', 'libx264', '-profile:v', 'high', '-preset', 'slow', '-crf', '27', '-maxrate', '1100k', '-bufsize', '2200k', '-g', '60', '-c:a', 'aac', '-b:a', '112k', '-movflags', '+faststart', `${web}.mp4`]);
  desenhar(roteiro.capa);
  writeFileSync(`${PASTA}saida/${nome}.capa.png`, await tela.encode('png'));
  rodar('ffmpeg', ['-v', 'error', '-y', '-i', `${PASTA}saida/${nome}.capa.png`, '-vf', 'scale=720:1280:flags=lanczos', '-q:v', '4', `${web}.jpg`]);
  console.log(`Pronto em ${Math.round((Date.now() - inicio) / 1000)} s: ${tempo.total.toFixed(1)} s de vídeo.`);
}

async function folhaDeConferencia() {
  const instantes = valor ? valor.split(',').map(Number) : Array.from({ length: 40 }, (_, i) => ((i + 0.5) * tempo.total) / 40);
  const [colunas, escala] = [Math.min(8, instantes.length), 0.25];
  const [w, h] = [LARGURA * escala, ALTURA * escala];
  const folha = createCanvas(colunas * w, Math.ceil(instantes.length / colunas) * h);
  const pintor = folha.getContext('2d');
  instantes.forEach((t, i) => {
    desenhar(t);
    const [x, y] = [(i % colunas) * w, Math.floor(i / colunas) * h];
    pintor.drawImage(tela, x, y, w, h);
    pintor.fillStyle = '#FFE14D';
    pintor.font = '700 15px Inter';
    pintor.fillText(t.toFixed(1), x + 6, y + 16);
  });
  writeFileSync(`${PASTA}saida/${nome}.folha.jpg`, await folha.encode('jpeg', 88));
}

mkdirSync(`${PASTA}saida`, { recursive: true });
if (opcao === '--parte') await renderizarParte(Number(valor));
else if (opcao === '--folha') await folhaDeConferencia();
else if (opcao === '--som') misturarSom();
else if (opcao === '--quadro') {
  desenhar(Number(valor));
  writeFileSync(`${PASTA}saida/${nome}.quadro.png`, await tela.encode('png'));
} else await gerarTudo();
