/**
 * Percorre todas as páginas do sitemap e confere o que buscadores e leitores recebem.
 *
 *   npm run verificar                                    site local, em http://localhost:3000
 *   npm run verificar -- https://www.electrom.eng.br     site no ar
 *
 * Erros encerram com código 1. Avisos são só recomendações.
 */
const BASE = new URL(process.argv[2] ?? 'http://localhost:3000').origin;
const NO_AR = !['localhost', '127.0.0.1'].includes(new URL(BASE).hostname);
const SIMULTANEOS = 6;
const TITULO_MAXIMO = 65;
/** O Google mostra cerca de 160 caracteres. O que passa disso é cortado, mas não prejudica a posição. */
const DESCRICAO = { minimo: 70, maximo: 200 };

const erros = [];
const avisos = [];

const decodificar = (texto) =>
  texto.replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16))).replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const buscar = (caminho, opcoes) => fetch(new URL(caminho, BASE), { redirect: 'manual', signal: AbortSignal.timeout(30000), ...opcoes });
/** Leva um endereço oficial (www.electrom.eng.br) para o servidor que está sendo conferido. */
const local = (url) => { const { pathname, search } = new URL(url, BASE); return pathname + search; };

async function emParalelo(itens, tarefa) {
  const fila = [...itens];
  await Promise.all(Array.from({ length: SIMULTANEOS }, async () => {
    while (fila.length > 0) await tarefa(fila.shift());
  }));
}

/** Todos os objetos com @type dentro de um JSON-LD, em qualquer profundidade. */
function objetos(valor) {
  if (Array.isArray(valor)) return valor.flatMap(objetos);
  if (valor === null || typeof valor !== 'object') return [];
  return [...(valor['@type'] ? [valor] : []), ...Object.values(valor).flatMap(objetos)];
}

function conferirDadosEstruturados(caminho, html) {
  const blocos = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  if (blocos.length === 0) erros.push(`${caminho}: sem dados estruturados`);
  const conhecidos = new Map();
  for (const bloco of blocos) {
    let dados;
    try {
      dados = JSON.parse(bloco);
    } catch (erro) {
      erros.push(`${caminho}: dados estruturados inválidos (${erro.message})`);
      continue;
    }
    for (const objeto of objetos(dados)) {
      if (objeto.streetAddress || objeto.postalCode || objeto.hasMap) erros.push(`${caminho}: endereço de rua nos dados estruturados`);
      for (const [campo, conteudo] of Object.entries(objeto)) {
        if (conteudo === '' || conteudo === null) avisos.push(`${caminho}: campo vazio "${campo}" em ${objeto['@type']}`);
        if (!objeto['@id'] || campo === '@type') continue;
        const chave = `${objeto['@id']} ${campo}`;
        const texto = JSON.stringify(conteudo);
        if (conhecidos.has(chave) && conhecidos.get(chave) !== texto) erros.push(`${caminho}: "${campo}" de ${objeto['@id']} tem dois valores: ${conhecidos.get(chave).slice(0, 60)} e ${texto.slice(0, 60)}`);
        conhecidos.set(chave, texto);
      }
    }
  }
}

const titulos = new Map();
const descricoes = new Map();
const links = new Map();
const arquivos = new Map();
const anotar = (mapa, chave, caminho) => mapa.set(chave, [...(mapa.get(chave) ?? []), caminho]);

async function conferirPagina(url) {
  const caminho = local(url);
  const resposta = await buscar(caminho);
  if (resposta.status !== 200) return erros.push(`${caminho}: respondeu ${resposta.status}`);
  const html = await resposta.text();
  const meta = (nome) => decodificar(new RegExp(`<meta (?:name|property)="${nome}" content="([^"]*)"`).exec(html)?.[1] ?? '');

  const titulo = decodificar(/<title>([^<]*)<\/title>/.exec(html)?.[1] ?? '');
  if (!titulo) erros.push(`${caminho}: sem título`);
  if ((titulo.match(/ElectROM Engenharia/g) ?? []).length > 1) erros.push(`${caminho}: marca repetida no título "${titulo}"`);
  if (titulo.length > TITULO_MAXIMO) erros.push(`${caminho}: título com ${titulo.length} caracteres: "${titulo}"`);
  anotar(titulos, titulo, caminho);

  const descricao = meta('description');
  if (!descricao) erros.push(`${caminho}: sem descrição`);
  else if (descricao.length < DESCRICAO.minimo || descricao.length > DESCRICAO.maximo) avisos.push(`${caminho}: descrição com ${descricao.length} caracteres`);
  anotar(descricoes, descricao, caminho);

  // Endereço oficial em um host que redireciona (com e sem www) faz o Google hesitar entre os dois.
  const oficial = new URL(url).origin;
  if (NO_AR && oficial !== BASE) erros.push(`${caminho}: o endereço oficial é ${oficial}, mas o site responde em ${BASE}`);
  const canonico = /<link rel="canonical" href="([^"]*)"/.exec(html)?.[1];
  if (canonico?.replace(/\/$/, '') !== url.replace(/\/$/, '')) erros.push(`${caminho}: canônico é "${canonico}"`);
  if (/<meta name="robots" content="[^"]*noindex/.test(html)) erros.push(`${caminho}: está no sitemap, mas pede para não ser indexada`);
  const h1 = [...html.matchAll(/<h1[\s>][\s\S]*?<\/h1>/g)].map((m) => decodificar(m[0].replace(/<[^>]+>/g, ' ')));
  if (h1.length !== 1) erros.push(`${caminho}: ${h1.length} títulos h1`);
  if (caminho === '/' && !/ElectROM/.test(h1[0] ?? '')) erros.push('/: o título principal não traz o nome da empresa');

  const imagem = meta('og:image');
  if (!imagem) erros.push(`${caminho}: sem imagem de compartilhamento`);
  else anotar(arquivos, local(imagem), caminho);
  if (/Paulista,?\s*(n[º°.]?\s*)?1\.?000\b|01310-?100/i.test(html)) erros.push(`${caminho}: publica o endereço fictício`);

  conferirDadosEstruturados(caminho, html);
  const corpo = html.replace(/<script[\s\S]*?<\/script>/g, '');
  for (const [, destino] of corpo.matchAll(/<a\s[^>]*href="(\/[^"#]*)/g)) anotar(links, decodificar(destino), caminho);
  for (const [, origem] of corpo.matchAll(/\s(?:src|poster)="(\/[^"]+)"/g)) {
    const endereco = decodificar(origem);
    anotar(arquivos, endereco.startsWith('/_next/image') ? new URL(endereco, BASE).searchParams.get('url') : endereco, caminho);
  }
}

const sitemap = await (await buscar('/sitemap.xml')).text();
const paginas = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => decodificar(m[1]));
if (paginas.length === 0) erros.push('/sitemap.xml: nenhuma página');
await emParalelo(paginas, conferirPagina);

for (const [mapa, nome] of [[titulos, 'título'], [descricoes, 'descrição']]) {
  for (const [texto, onde] of mapa) if (onde.length > 1) erros.push(`${nome} repetido em ${onde.join(', ')}: "${texto.slice(0, 80)}"`);
}
await emParalelo([...links], async ([destino, origens]) => {
  const { status } = await buscar(destino, { method: 'HEAD' });
  if (status >= 400) erros.push(`${destino}: link quebrado (${status}) em ${origens[0]}`);
  else if (status >= 300) avisos.push(`${destino}: link passa por redirecionamento (${status}) em ${origens[0]}`);
});
await emParalelo([...arquivos], async ([arquivo, origens]) => {
  const { status } = await buscar(arquivo, { method: 'HEAD' });
  if (status !== 200) erros.push(`${arquivo}: arquivo respondeu ${status} em ${origens[0]}`);
});
for (const caminho of ['/robots.txt', '/llms.txt', '/llms-full.txt']) {
  const resposta = await buscar(caminho);
  if (resposta.status !== 200) erros.push(`${caminho}: respondeu ${resposta.status}`);
  if (/Paulista,?\s*1\.?000\b/i.test(await resposta.text())) erros.push(`${caminho}: publica o endereço fictício`);
}
const inexistente = await buscar('/pagina-que-nao-existe');
if (inexistente.status !== 404) erros.push(`página inexistente respondeu ${inexistente.status} em vez de 404`);

console.log(`${BASE}: ${paginas.length} páginas, ${links.size} links internos e ${arquivos.size} arquivos conferidos.`);
for (const [nome, lista] of [['Erros', erros], ['Avisos', avisos]]) console.log(`\n${nome}: ${lista.length}${lista.sort().map((item) => `\n  - ${item}`).join('')}`);
process.exitCode = erros.length > 0 ? 1 : 0;
