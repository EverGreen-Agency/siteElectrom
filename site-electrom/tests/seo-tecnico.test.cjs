require('./carregar-ts.cjs');

const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const RAIZ = path.resolve(__dirname, '..');
const HOST_CANONICO = 'https://www.electrom.eng.br';

function listar(dir, extensoes) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((item) => {
    const caminho = path.join(dir, item.name);
    if (item.isDirectory()) return listar(caminho, extensoes);
    return extensoes.includes(path.extname(item.name)) ? [caminho] : [];
  });
}

describe('host canônico', () => {
  it('é o domínio com www, que é o que o servidor entrega sem redirecionar', () => {
    const { SITE_URL } = require('../src/data/site.ts');
    assert.equal(SITE_URL, HOST_CANONICO);
  });

  it('não deixa nenhuma URL sem www em código, manifestos ou configuração', () => {
    const arquivos = [
      ...listar(path.join(RAIZ, 'src'), ['.ts', '.tsx']),
      ...listar(path.join(RAIZ, 'public'), ['.txt', '.md']),
      path.join(RAIZ, 'next.config.js'),
    ];
    const comErro = arquivos
      .filter((a) => /https:\/\/electrom\.eng\.br/i.test(fs.readFileSync(a, 'utf8')))
      .map((a) => path.relative(RAIZ, a));
    assert.deepEqual(comErro, []);
  });
});

describe('WordPress antigo', () => {
  // O Google mostra wp.electrom.eng.br na frente da página inicial. Quando a HostGator redirecionar
  // o subdomínio para cá, cada endereço antigo precisa cair em uma página que existe.
  it('tem destino definitivo no site novo para cada endereço que o Google conhece', async () => {
    const redirecionamentos = await require('../next.config.js').redirects();
    const destinos = new Map(redirecionamentos.filter((r) => r.permanent).map((r) => [r.source, r.destination]));
    assert.equal(
      destinos.get('/2025/05/24/como-montar-sua-primeira-maquina-de-vendas-com-zero-equipe-eg-growth'),
      '/blog/energia-solar-vale-a-pena',
    );
    assert.equal(destinos.get('/sample-page'), '/');
    assert.equal(destinos.get('/author/:autor*'), '/sobre');
  });
});

describe('sitemap', () => {
  const entradas = () => require('../src/app/sitemap.ts').default();

  it('lista somente URLs do host canônico, sem repetição', () => {
    const urls = entradas().map((e) => e.url);
    assert.deepEqual(urls.filter((u) => !u.startsWith(HOST_CANONICO)), []);
    assert.equal(new Set(urls).size, urls.length);
  });

  it('não usa a data do build como data de modificação', () => {
    const agora = Date.now();
    const suspeitas = entradas()
      .filter((e) => e.lastModified && Math.abs(agora - new Date(e.lastModified).getTime()) < 60_000)
      .map((e) => e.url);
    assert.deepEqual(suspeitas, []);
  });

  it('inclui todos os artigos publicados e nenhum endereço antigo (alias)', () => {
    const { getAllBlogPosts, blogAliasesMap } = require('../src/data/blogPosts.ts');
    const urls = new Set(entradas().map((e) => e.url));
    const faltando = getAllBlogPosts().filter((p) => !urls.has(`${HOST_CANONICO}/blog/${p.slug}`));
    const antigos = Object.keys(blogAliasesMap).filter((a) => urls.has(`${HOST_CANONICO}/blog/${a}`));
    assert.deepEqual(faltando.map((p) => p.slug), []);
    assert.deepEqual(antigos, []);
  });

  it('só divulga página de cidade que tem obra de energia para mostrar', () => {
    const { getCityBySlug, countEnergyWorks } = require('../src/data/locationWorks.ts');
    const cidades = entradas()
      .map((e) => e.url.match(/\/obras\/([^/]+)$/)?.[1])
      .filter(Boolean);
    assert.ok(cidades.length > 0);
    assert.deepEqual(cidades.filter((slug) => countEnergyWorks(getCityBySlug(slug)) === 0), []);
  });
});

describe('robots', () => {
  it('aponta para o sitemap canônico e libera os robôs de busca por IA', () => {
    const { rules, sitemap } = require('../src/app/robots.ts').default();
    assert.equal(sitemap, `${HOST_CANONICO}/sitemap.xml`);
    const liberados = rules.filter((r) => r.allow === '/').flatMap((r) => r.userAgent);
    for (const robo of ['OAI-SearchBot', 'GPTBot', 'ClaudeBot', 'Claude-SearchBot', 'PerplexityBot', 'Google-Extended']) {
      assert.ok(liberados.includes(robo), `${robo} deveria estar liberado`);
    }
  });
});

describe('dados estruturados da empresa', () => {
  const entidades = () => require('../src/data/structuredData.ts').siteJsonLd['@graph'];

  it('descreve a empresa uma única vez, com o identificador canônico', () => {
    const empresas = entidades().filter((n) => n['@id'] === `${HOST_CANONICO}/#organization`);
    assert.equal(empresas.length, 1);
    assert.equal(empresas[0].foundingDate, '1996-03');
    assert.deepEqual(empresas[0].address, {
      '@type': 'PostalAddress',
      addressLocality: 'São Paulo',
      addressRegion: 'SP',
      addressCountry: 'BR',
    });
  });

  it('não publica nota de avaliação própria nem razão social não confirmada', () => {
    const codigo = listar(path.join(RAIZ, 'src'), ['.ts', '.tsx']).concat(listar(path.join(RAIZ, 'public'), ['.txt', '.md']));
    const comErro = codigo
      .filter((a) => /aggregateRating|EIRELI|ENGENHARIA LTDA|CNPJ ATIVO/.test(fs.readFileSync(a, 'utf8')))
      .map((a) => path.relative(RAIZ, a));
    assert.deepEqual(comErro, []);
  });
});

describe('llms.txt', () => {
  it('é gerado dos mesmos dados do site e lista todos os artigos', () => {
    const { buildLlmsTxt } = require('../src/data/llmsTxt.ts');
    const { getAllBlogPosts } = require('../src/data/blogPosts.ts');
    const texto = buildLlmsTxt();
    for (const post of getAllBlogPosts()) assert.ok(texto.includes(`${HOST_CANONICO}/blog/${post.slug}`), post.slug);
    assert.match(texto, /São Paulo - SP/);
  });
});

describe('privacidade nas obras publicadas', () => {
  /** Empresas cujo nome pode aparecer. Qualquer outro cliente de obra de energia deve ser descrito sem identificação. */
  const EMPRESAS = [
    '8 Thom Participações',
    'Blog7 Serviços e Participações Ltda.',
    'Escola Patelli',
    'Smart Fit Embu Guaçu',
  ];
  const DESCRICOES = /^(Cliente residencial|Adega|Comércio|Escola estadual|Bar e restaurante)/;

  it('identifica pelo nome somente empresas; pessoa física aparece como "Cliente residencial"', () => {
    const obras = require('../src/data/works-data.json').flatMap((cidade) => cidade.notableWorks ?? []);
    const clientes = obras.filter((o) => ['Solar', 'Elétrica'].includes(o.category)).map((o) => o.client);
    assert.ok(clientes.length > 0);
    assert.deepEqual(clientes.filter((c) => !EMPRESAS.includes(c) && !DESCRICOES.test(c)), []);
  });
});

describe('imagem de compartilhamento', () => {
  const { DEFAULT_OG_IMAGE } = require('../src/data/site.ts');
  const { getAllCases } = require('../src/data/cases.ts');

  it('existe, mede 1200x630 e é leve o bastante para o WhatsApp mostrar a prévia', () => {
    const imagens = [DEFAULT_OG_IMAGE.url, ...getAllCases().map((c) => `/og/${c.slug}.jpg`)];
    const comErro = imagens.filter((url) => {
      const arquivo = path.join(RAIZ, 'public', url);
      return !fs.existsSync(arquivo) || fs.statSync(arquivo).size > 300 * 1024 || dimensoesJpeg(arquivo).join('x') !== '1200x630';
    });
    assert.deepEqual(comErro, []);
  });

  it('acompanha toda página que define os próprios dados de compartilhamento', () => {
    const semImagem = listar(path.join(RAIZ, 'src', 'app'), ['.tsx'])
      .filter((arquivo) => /openGraph: \{(?![\s\S]*images:)/.test(fs.readFileSync(arquivo, 'utf8')))
      .map((arquivo) => path.relative(RAIZ, arquivo));
    assert.deepEqual(semImagem, []);
  });

  it('não usa o logotipo no lugar da foto', () => {
    const comLogo = listar(path.join(RAIZ, 'src', 'app'), ['.tsx'])
      .filter((arquivo) => /url: ['"`][^'"`]*ElectROM - Horizontal/.test(fs.readFileSync(arquivo, 'utf8')))
      .map((arquivo) => path.relative(RAIZ, arquivo));
    assert.deepEqual(comLogo, []);
  });
});

function dimensoesJpeg(arquivo) {
  const b = fs.readFileSync(arquivo);
  for (let i = 2; i < b.length; i += 2 + b.readUInt16BE(i + 2)) {
    const marcador = b[i + 1];
    if (marcador >= 0xc0 && marcador <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marcador)) return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)];
  }
  throw new Error(`Não é um JPEG válido: ${arquivo}`);
}
