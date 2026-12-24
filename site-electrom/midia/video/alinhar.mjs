/**
 * Descobre quando cada trecho do roteiro é falado na narração.
 *
 * Uso:   node alinhar.mjs tarifa-hora-certa
 * Lê:    roteiros/<nome>.json e narracao/<nome>.mp3
 * Grava: narracao/<nome>.tempos.json, uma dupla [início, fim] por trecho, em segundos.
 *
 * O transcritor roda no computador, sem enviar o áudio a ninguém. Na primeira vez ele
 * baixa cerca de 200 MB para a pasta .modelos.
 */
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { env, pipeline } from '@huggingface/transformers';

const PASTA = fileURLToPath(new URL('.', import.meta.url));
const TAXA = 16000;
const MAIOR_PEDACO = 12;

/** Áudio mono em 16 kHz, o formato que o transcritor espera. */
function lerAudio(caminho) {
  const bruto = execFileSync('ffmpeg', ['-v', 'error', '-i', caminho, '-ac', '1', '-ar', String(TAXA), '-f', 'f32le', '-'], { maxBuffer: 1 << 28 });
  return new Float32Array(bruto.buffer.slice(bruto.byteOffset, bruto.byteOffset + bruto.byteLength));
}

/** Pausas da fala, em segundos: [início, fim]. */
export function pausas(audio, { limiar = 0.012, minima = 0.12 } = {}) {
  const passo = TAXA / 100;
  const lista = [];
  let inicio = null;
  for (let i = 0; i + passo <= audio.length; i += passo) {
    let energia = 0;
    for (let k = i; k < i + passo; k += 1) energia += audio[k] ** 2;
    const quieto = Math.sqrt(energia / passo) < limiar;
    if (quieto && inicio === null) inicio = i / TAXA;
    if (!quieto && inicio !== null) {
      if (i / TAXA - inicio >= minima) lista.push([inicio, i / TAXA]);
      inicio = null;
    }
  }
  return lista;
}

/** Corta nas pausas. Pedaços curtos evitam que o transcritor repita frases. */
function pedacos(duracao, silencios) {
  const cortes = [0];
  for (const [i, [inicio, fim]] of silencios.entries()) {
    const proxima = silencios[i + 1]?.[1] ?? duracao;
    if (proxima - cortes.at(-1) > MAIOR_PEDACO) cortes.push((inicio + fim) / 2);
  }
  return cortes.map((corte, i) => [corte, cortes[i + 1] ?? duracao]);
}

const simples = (texto) => texto.normalize('NFD').replace(/[^a-zA-Z0-9]/g, '').toLowerCase();

function semelhanca(a, b) {
  const linha = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i += 1) {
    let diagonal = linha[0];
    linha[0] = i;
    for (let j = 1; j <= b.length; j += 1) {
      const acima = linha[j];
      linha[j] = Math.min(linha[j] + 1, linha[j - 1] + 1, diagonal + (a[i - 1] === b[j - 1] ? 0 : 1));
      diagonal = acima;
    }
  }
  return 1 - linha[b.length] / Math.max(a.length, b.length, 1);
}

/** Casa as palavras do roteiro com as ouvidas, na ordem. Devolve o índice ouvido ou null. */
export function casar(roteiro, ouvidas) {
  const [n, m] = [roteiro.length, ouvidas.length];
  const pontos = Array.from({ length: n + 1 }, () => new Float64Array(m + 1));
  const valor = (i, j) => {
    const s = semelhanca(roteiro[i], ouvidas[j]);
    return s >= 0.6 ? s * 2 : -2;
  };
  for (let i = n - 1; i >= 0; i -= 1) {
    for (let j = m - 1; j >= 0; j -= 1) {
      pontos[i][j] = Math.max(pontos[i + 1][j], pontos[i][j + 1], pontos[i + 1][j + 1] + valor(i, j));
    }
  }
  const pares = Array(n).fill(null);
  for (let i = 0, j = 0; i < n && j < m; ) {
    if (pontos[i][j] === pontos[i + 1][j + 1] + valor(i, j) && valor(i, j) > 0) pares[i++] = j++;
    else if (pontos[i][j] === pontos[i + 1][j]) i += 1;
    else j += 1;
  }
  return pares;
}

async function ouvir(audio, silencios) {
  env.cacheDir = process.env.MODELOS ?? `${PASTA}.modelos`;
  const transcritor = await pipeline('automatic-speech-recognition', 'onnx-community/whisper-base_timestamped', {
    dtype: { encoder_model: 'fp32', decoder_model_merged: 'q4' },
    device: 'cpu',
  });
  const palavras = [];
  for (const [de, ate] of pedacos(audio.length / TAXA, silencios)) {
    const parte = audio.slice(Math.round(de * TAXA), Math.round(ate * TAXA));
    const { chunks } = await transcritor(parte, { language: 'pt', task: 'transcribe', return_timestamps: 'word' });
    for (const { text, timestamp } of chunks) {
      palavras.push({ texto: text.trim(), inicio: de + timestamp[0], fim: de + (timestamp[1] ?? timestamp[0]) });
    }
  }
  return palavras;
}

async function principal(nome) {
  const { trechos } = JSON.parse(readFileSync(`${PASTA}roteiros/${nome}.json`, 'utf8'));
  const audio = lerAudio(`${PASTA}narracao/${nome}.mp3`);
  const duracao = audio.length / TAXA;
  const silencios = pausas(audio);
  const ouvidas = await ouvir(audio, silencios);

  const roteiro = trechos.flatMap(({ fala }, trecho) => fala.split(/\s+/).map((texto) => ({ texto, trecho })));
  const pares = casar(roteiro.map((p) => simples(p.texto)), ouvidas.map((p) => simples(p.texto)));

  // Palavra não reconhecida (números, por exemplo): estima pela posição entre as vizinhas.
  const letras = [0];
  for (const { texto } of roteiro) letras.push(letras.at(-1) + texto.length + 1);
  const ancoras = [[0, silencios[0]?.[0] < 0.2 ? silencios[0][1] : 0]];
  pares.forEach((j, i) => j !== null && ancoras.push([letras[i], ouvidas[j].inicio]));
  ancoras.push([letras.at(-1), duracao]);
  const instante = (posicao) => {
    const depois = ancoras.findIndex(([p]) => p >= posicao);
    const [p1, t1] = ancoras[Math.max(depois, 0)];
    const [p0, t0] = ancoras[Math.max(depois - 1, 0)];
    return p1 === p0 ? t1 : t0 + ((t1 - t0) * (posicao - p0)) / (p1 - p0);
  };

  const inicios = trechos.map((_, trecho) => {
    const primeira = roteiro.findIndex((p) => p.trecho === trecho);
    const estimado = instante(letras[primeira]);
    // Trechos quase sempre começam depois de uma pausa: encosta na mais próxima.
    const pausa = silencios.map(([, fim]) => fim).sort((a, b) => Math.abs(a - estimado) - Math.abs(b - estimado))[0];
    return Math.abs(pausa - estimado) <= 0.35 ? pausa : estimado;
  });
  const tempos = inicios.map((inicio, i) => {
    const limite = inicios[i + 1] ?? duracao;
    const pausa = silencios.find(([de, ate]) => de > inicio + 0.2 && Math.abs(ate - limite) < 0.05);
    return [inicio, pausa ? pausa[0] : limite].map((t) => Number(t.toFixed(3)));
  });

  writeFileSync(`${PASTA}narracao/${nome}.tempos.json`, `${JSON.stringify(tempos).replaceAll('],[', '],\n[')}\n`);
  const reconhecidas = pares.filter((j) => j !== null).length;
  console.log(`${reconhecidas} de ${roteiro.length} palavras reconhecidas, ${duracao.toFixed(1)} s`);
  tempos.forEach(([de, ate], i) => console.log(`${de.toFixed(2).padStart(6)} ${ate.toFixed(2).padStart(6)}  ${trechos[i].fala}`));
  console.log(`\nOuvido: ${ouvidas.map((p) => p.texto).join(' ')}`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await principal(process.argv[2]);
