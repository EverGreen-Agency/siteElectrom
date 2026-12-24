/** Regras editoriais do blog descritas no AGENTS.md, verificadas automaticamente. */
require('./carregar-ts.cjs');

const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const PUBLIC = path.resolve(__dirname, '..', 'public');
const { getAllBlogPosts, blogAliasesMap, getBlogPostBySlug, parsePostDate } = require('../src/data/blogPosts.ts');
const { getAllSolutions } = require('../src/data/solutions.ts');
const { getAllCases } = require('../src/data/cases.ts');
const { editorialCalendar } = require('../src/data/editorialCalendar.ts');

const posts = getAllBlogPosts();
/** Publicados ou reescritos a partir de dezembro de 2026. */
const novos = posts.filter((p) => parsePostDate(p.updatedAt ?? p.date) >= new Date('2026-12-01'));

/** Lê largura e altura direto do cabeçalho do arquivo (JPEG, PNG ou WebP). */
function dimensoes(arquivo) {
  const b = fs.readFileSync(arquivo);
  if (b.readUInt32BE(0) === 0x89504e47) return [b.readUInt32BE(16), b.readUInt32BE(20)];
  if (b.toString('ascii', 0, 4) === 'RIFF') {
    const tipo = b.toString('ascii', 12, 16);
    if (tipo === 'VP8X') return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
    if (tipo === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
    const bits = b.readUInt32LE(21);
    return [(bits & 0x3fff) + 1, ((bits >> 14) & 0x3fff) + 1];
  }
  for (let i = 2; i < b.length; ) {
    const marcador = b[i + 1];
    if (marcador >= 0xc0 && marcador <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marcador)) {
      return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)];
    }
    i += 2 + b.readUInt16BE(i + 2);
  }
  throw new Error(`Formato não reconhecido: ${arquivo}`);
}

/** Duração do MP4, em segundos, lida do cabeçalho "mvhd". */
function duracaoDoVideo(arquivo) {
  const b = fs.readFileSync(arquivo);
  const inicio = b.indexOf('mvhd') + 4;
  assert.ok(inicio > 3 && b[inicio] === 0, `cabeçalho não reconhecido: ${arquivo}`);
  return b.readUInt32BE(inicio + 16) / b.readUInt32BE(inicio + 12);
}

const naPasta = (url) => path.join(PUBLIC, decodeURIComponent(url));
const atributo = (tag, nome) => new RegExp(`\\s${nome}="([^"]*)"`).exec(tag)?.[1];

describe('capas', () => {
  it('são exclusivas: nenhum artigo repete a capa de outro', () => {
    const capas = posts.map((p) => p.image);
    assert.deepEqual(capas.filter((c, i) => capas.indexOf(c) !== i), []);
  });

  it('existem no projeto', () => {
    assert.deepEqual(posts.filter((p) => !fs.existsSync(naPasta(p.image))).map((p) => p.slug), []);
  });

  it('só levam crédito de foto da ElectROM quando estão identificadas como tal', () => {
    const fotosReais = posts.filter((p) => /foto/i.test(p.imageCredit ?? ''));
    assert.deepEqual(fotosReais.map((p) => p.image).sort(), [
      '/blog/energia-solar-vale-a-pena.jpg',
      '/obras/EstruturaTensao.jpeg',
      '/obras/UsinaCipoGuacu/IMG_20190714_112159631_HDR.jpg',
    ]);
  });

  it('dos artigos novos têm pelo menos 1200x630', () => {
    assert.ok(novos.length > 0, 'deveria haver artigos de dezembro de 2026');
    for (const post of novos) {
      const [largura, altura] = dimensoes(naPasta(post.image));
      assert.ok(largura >= 1200 && altura >= 630, `${post.slug}: ${largura}x${altura}`);
    }
  });
});

describe('conteúdo dos artigos', () => {
  for (const post of posts) {
    it(`${post.slug}: sumário, figuras e links internos funcionam`, () => {
      const ids = new Set([...post.content.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
      assert.deepEqual((post.tableOfContents ?? []).filter((t) => !ids.has(t.id)).map((t) => t.id), [], 'âncoras do sumário');

      const midias = [...post.content.matchAll(/(?:src|poster)="(\/[^"]+)"/g)].map((m) => m[1]);
      assert.deepEqual(midias.filter((m) => !fs.existsSync(naPasta(m))), [], 'arquivos de mídia');

      const figuras = post.content.match(/<figure[\s\S]*?<\/figure>/g) ?? [];
      assert.equal(figuras.filter((f) => !f.includes('<figcaption>')).length, 0, 'legenda nas figuras');
      const imagens = post.content.match(/<img[^>]*>/g) ?? [];
      assert.deepEqual(imagens.filter((i) => !/alt="[^"]{10,}"/.test(i)), [], 'texto alternativo');

      const rotas = new Set([
        '/', '/blog', '/contato', '/solucoes', '/cases', '/sobre', '/sustentabilidade',
        ...posts.map((p) => `/blog/${p.slug}`),
        ...getAllSolutions().map((s) => `/solucoes/${s.slug}`),
        ...getAllCases().map((c) => `/cases/${c.slug}`),
      ]);
      const links = [...post.content.matchAll(/href="(\/[^"#]*)/g)].map((m) => m[1]);
      assert.deepEqual(links.filter((l) => !rotas.has(l)), [], 'links internos');
    });
  }

  it('declara o tamanho real dos infográficos, para a página não pular ao carregar', () => {
    for (const post of posts) {
      for (const tag of post.content.match(/<img[^>]*infograficos[^>]*>/g) ?? []) {
        const declarado = [Number(atributo(tag, 'width')), Number(atributo(tag, 'height'))];
        assert.deepEqual(declarado, dimensoes(naPasta(atributo(tag, 'src'))), atributo(tag, 'src'));
      }
    }
  });

  it('dos artigos novos trazem fontes, perguntas frequentes e ao menos uma figura', () => {
    for (const post of novos) {
      assert.ok(post.sources?.length >= 3, `${post.slug}: fontes`);
      assert.ok(post.faq?.length >= 3, `${post.slug}: perguntas frequentes`);
      assert.match(post.content, /class="blog-inline-figure[ "]/, `${post.slug}: figura`);
      assert.ok((post.seoTitle ?? post.title).length <= 60, `${post.slug}: título de busca com mais de 60 caracteres`);
      assert.ok(post.excerpt.length <= 200, `${post.slug}: resumo com ${post.excerpt.length} caracteres`);
    }
  });
});

describe('vídeos', () => {
  const videos = posts.filter((p) => p.video).map((p) => p.video);

  it('existem no projeto, com imagem de capa do mesmo tamanho do vídeo da página', () => {
    assert.ok(videos.length > 0, 'deveria haver ao menos um artigo com vídeo');
    for (const { src, poster } of videos) {
      assert.ok(fs.existsSync(naPasta(src)), src);
      assert.deepEqual(dimensoes(naPasta(poster)), [720, 1280], poster);
    }
  });

  it('declaram a duração real do arquivo', () => {
    for (const { src, duration } of videos) {
      const [, minutos, segundos] = /^PT(?:(\d+)M)?(\d+)S$/.exec(duration);
      const declarada = Number(minutos ?? 0) * 60 + Number(segundos);
      assert.ok(Math.abs(declarada - duracaoDoVideo(naPasta(src))) <= 1, `${src}: ${duration}`);
    }
  });

  it('são leves o bastante para abrir no celular', () => {
    for (const { src } of videos) assert.ok(fs.statSync(naPasta(src)).size < 12 * 1024 * 1024, src);
  });

  it('trazem a transcrição do que é falado, para quem não ouve e para os buscadores', () => {
    for (const { src, transcript } of videos) assert.ok(transcript?.join(' ').length > 600, src);
  });
});

describe('autoria e datas', () => {
  it('não assina artigos com pessoa inexistente', () => {
    assert.deepEqual(posts.filter((p) => /Roberto Moreira/.test(JSON.stringify(p))).map((p) => p.slug), []);
  });

  it('usa datas válidas e nunca futuras', () => {
    const amanha = Date.now() + 24 * 3600 * 1000;
    for (const post of posts) {
      const publicado = parsePostDate(post.date);
      assert.ok(publicado.getTime() < amanha, `${post.slug}: ${post.date}`);
      if (post.updatedAt) assert.ok(parsePostDate(post.updatedAt) >= publicado, `${post.slug}: atualização antes da publicação`);
    }
  });
});

describe('calendário editorial', () => {
  const doStatus = (status) => editorialCalendar.filter((item) => item.status === status);

  it('lista todos os artigos no ar, com a data da próxima revisão', () => {
    assert.deepEqual(doStatus('published').map((item) => item.slug).sort(), posts.map((p) => p.slug).sort());
    for (const item of doStatus('published')) assert.ok(parsePostDate(item.reviewBy) > new Date('2026-12-24'), item.slug);
  });

  it('só agenda assuntos novos, em datas válidas', () => {
    const slugs = new Set([...posts.map((p) => p.slug), ...Object.keys(blogAliasesMap)]);
    assert.ok(doStatus('scheduled').length > 0, 'deveria haver artigos planejados');
    for (const item of doStatus('scheduled')) {
      assert.ok(!slugs.has(item.slug), `${item.slug} já existe`);
      assert.doesNotThrow(() => parsePostDate(item.targetDate), item.slug);
    }
  });
});

describe('endereços antigos', () => {
  it('levam sempre a um artigo que existe e não escondem um artigo ativo', () => {
    const slugs = new Set(posts.map((p) => p.slug));
    for (const [antigo, atual] of Object.entries(blogAliasesMap)) {
      assert.ok(slugs.has(atual), `${antigo} -> ${atual}`);
      assert.ok(!slugs.has(antigo), `${antigo} também é um artigo ativo`);
    }
  });

  it('mantêm no ar o artigo de 2025 sobre energia solar, já indexado pelo Google', () => {
    assert.ok(getBlogPostBySlug('energia-solar-vale-a-pena-2025-numeros-reais'));
  });
});
