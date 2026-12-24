/**
 * Gera os infográficos do blog e a imagem de compartilhamento do site.
 *
 *   node midia/infograficos/gerar.mjs              gera todos
 *   node midia/infograficos/gerar.mjs demanda      gera só os que têm "demanda" no nome
 *
 * Usa o Microsoft Edge instalado no Windows. Em outro sistema, informe o caminho de um
 * navegador Chromium na variável de ambiente NAVEGADOR. O ffmpeg reduz o peso dos arquivos.
 */
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { GRAFICOS } from './graficos.mjs';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const NAVEGADOR = process.env.NAVEGADOR ?? 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const endereco = (...partes) => pathToFileURL(path.join(RAIZ, ...partes)).href;

const ESTILO = `
  @font-face{font-family:Inter;src:url("${endereco('midia', 'fontes', 'Inter-opsz-wght.ttf')}");font-weight:100 900}
  *{box-sizing:border-box;margin:0;padding:0}
  body{width:1200px;background:#0C1713;color:#fff;font-family:Inter,sans-serif;overflow:hidden}
  main{display:flex;flex-direction:column;padding:72px 72px 48px;height:100%}
  h1{font-size:64px;line-height:1.1;font-weight:800;letter-spacing:-.022em;text-wrap:balance}
  .subtitulo{margin:22px 0 48px;font-size:36px;line-height:1.35;color:#A9B6C2;text-wrap:pretty}
  svg{display:block}
  main>*{flex-shrink:0}
  ul,ol{list-style:none}
  .legenda{margin-top:34px;display:grid;gap:16px;font-size:36px;line-height:1.3}
  .legenda li{display:grid;grid-template-columns:28px 270px 1fr;align-items:center;gap:22px}
  .legenda i{width:28px;height:28px;border-radius:6px}
  .legenda b{font-weight:700}
  .legenda span{color:#A9B6C2}
  .etapas{display:grid;gap:22px}
  .etapas li{position:relative;display:grid;grid-template-columns:128px 1fr;align-items:center;gap:36px}
  .etapas li>svg{width:128px;height:128px;padding:18px;border-radius:24px;background:#13221D;fill:none;stroke:var(--cor);stroke-width:5;stroke-linecap:round;stroke-linejoin:round}
  .etapas li:not(:last-child)::after{content:"";position:absolute;left:61px;top:128px;width:6px;height:22px;background:var(--cor)}
  .etapas b{display:block;font-size:44px;font-weight:700;letter-spacing:-.01em}
  .etapas span{display:block;margin-top:6px;font-size:35px;line-height:1.3;color:#A9B6C2}
  .etapas+.legenda{grid-template-columns:auto auto;justify-content:start;column-gap:64px;margin-top:40px}
  .etapas+.legenda li{grid-template-columns:28px auto}
  .prazos{border-top:2px solid #24332D}
  .prazos li{display:grid;grid-template-columns:350px 1fr;gap:40px;align-items:center;padding:44px 0;border-bottom:2px solid #24332D}
  .prazos strong{font-size:88px;font-weight:800;letter-spacing:-.035em;white-space:nowrap}
  .prazos b{display:block;font-size:44px;font-weight:700}
  .prazos span{display:block;margin-top:10px;font-size:37px;line-height:1.32;color:#A9B6C2}
  footer{margin-top:auto;display:flex;justify-content:space-between;align-items:center;gap:40px;font-size:28px;color:#8A99A6}
  footer img{height:32px}
`;

function paginaDoGrafico(altura, { titulo, subtitulo, corpo, fonte }) {
  return `<!doctype html><html lang="pt-BR"><meta charset="utf-8"><style>${ESTILO}body{height:${altura}px}</style>
    <main><h1>${titulo}</h1><p class="subtitulo">${subtitulo}</p>${corpo}
    <footer><span>${fonte}</span><img src="${endereco('public', 'ElectROM - Horizontal.png')}" alt=""></footer></main></html>`;
}

const PAGINA_COMPARTILHAMENTO = `<!doctype html><html lang="pt-BR"><meta charset="utf-8"><style>${ESTILO}
  body{height:630px;position:relative}
  .foto{position:absolute;left:-400px;top:-105px;width:1600px;height:1000px}
  .veu{position:absolute;inset:0;background:linear-gradient(90deg,rgba(6,12,10,.96) 0%,rgba(6,12,10,.86) 48%,rgba(6,12,10,.25) 100%)}
  .conteudo{position:absolute;inset:0;padding:72px;display:flex;flex-direction:column}
  .conteudo img{height:50px;align-self:flex-start}
  .conteudo h1{margin-top:auto;max-width:760px;font-size:70px;line-height:1.06}
  .conteudo p{margin-top:26px;font-size:32px;color:#D5DEE6}
  </style><img class="foto" src="${endereco('public', 'obras', 'SmartFitSolar.png')}" alt=""><div class="veu"></div>
  <div class="conteudo"><img src="${endereco('public', 'ElectROM - Horizontal.png')}" alt="">
  <h1>Engenharia elétrica e energia para empresas</h1><p>São Paulo, desde 1996 · www.electrom.eng.br</p></div></html>`;

const temporaria = mkdtempSync(path.join(tmpdir(), 'infograficos-'));

function fotografar(nome, altura, html, destino) {
  const pagina = path.join(temporaria, `${nome}.html`);
  const bruta = path.join(temporaria, `${nome}.png`);
  writeFileSync(pagina, html);
  execFileSync(NAVEGADOR, [
    '--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1', '--allow-file-access-from-files',
    `--user-data-dir=${path.join(temporaria, 'perfil')}`, `--window-size=1200,${altura}`, '--virtual-time-budget=4000',
    `--screenshot=${bruta}`, pathToFileURL(pagina).href,
  ], { stdio: 'ignore' });
  const compactar = destino.endsWith('.png')
    ? ['-vf', 'split[a][b];[a]palettegen=max_colors=200:stats_mode=full[p];[b][p]paletteuse=dither=none']
    : ['-q:v', '3'];
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', bruta, ...compactar, destino]);
  const cabecalho = readFileSync(bruta);
  const medida = `${cabecalho.readUInt32BE(16)}x${cabecalho.readUInt32BE(20)}`;
  console.log(`${path.relative(RAIZ, destino)}  ${medida}  ${Math.round(statSync(destino).size / 1024)} KB`);
}

try {
  const filtro = process.argv[2] ?? '';
  for (const [nome, altura, desenhar] of GRAFICOS) {
    if (!nome.includes(filtro)) continue;
    fotografar(nome, altura, paginaDoGrafico(altura, desenhar()), path.join(RAIZ, 'public', 'blog', 'infograficos', `${nome}.png`));
  }
  if ('og-electrom'.includes(filtro)) fotografar('og-electrom', 630, PAGINA_COMPARTILHAMENTO, path.join(RAIZ, 'public', 'og-electrom.jpg'));
} finally {
  rmSync(temporaria, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
