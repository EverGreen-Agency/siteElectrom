/**
 * Fatos públicos da ElectROM.
 *
 * O endereço "Av. Paulista, 1000" era um dado fictício de template. Ele foi removido a pedido
 * da empresa em 08/08/2026, voltou em 17/09/2026 durante um ajuste de SEO e acabou citado pelo
 * Google como sede. Estes testes existem para que isso não se repita.
 */
require('./carregar-ts.cjs');

const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const RAIZ = path.resolve(__dirname, '..');
const EXTENSOES = new Set(['.ts', '.tsx', '.js', '.json', '.txt', '.md', '.html']);

function listarArquivos(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((item) => {
    const caminho = path.join(dir, item.name);
    if (item.isDirectory()) return listarArquivos(caminho);
    return EXTENSOES.has(path.extname(item.name)) ? [caminho] : [];
  });
}

const arquivosPublicados = ['src', 'public'].flatMap((d) => listarArquivos(path.join(RAIZ, d)));

function arquivosCom(padrao) {
  return arquivosPublicados
    .filter((arquivo) => padrao.test(fs.readFileSync(arquivo, 'utf8')))
    .map((arquivo) => path.relative(RAIZ, arquivo));
}

describe('números públicos', () => {
  it('divulga o mesmo total de projetos em todas as páginas', () => {
    const { companyData } = require('../src/data/company.ts');
    const totais = arquivosPublicados.flatMap((arquivo) =>
      [...fs.readFileSync(arquivo, 'utf8').matchAll(/mais de ([\d.]+) (?:obras|projetos)/gi)].map((m) => ({
        arquivo: path.relative(RAIZ, arquivo),
        total: Number(m[1].replace('.', '')),
      })),
    );
    assert.ok(totais.length > 0);
    assert.deepEqual(totais.filter(({ total }) => total !== companyData.totalProjects), []);
  });
});

describe('endereço público', () => {
  it('não publica o endereço fictício da Av. Paulista em nenhum arquivo', () => {
    assert.deepEqual(arquivosCom(/Paulista(,|\+|\s)*(n[º°.]\s*)?1\.?000\b/i), []);
  });

  it('não publica o CEP nem as coordenadas da Av. Paulista', () => {
    assert.deepEqual(arquivosCom(/01310-?100|-23\.5657|-46\.6514/), []);
  });

  it('informa somente cidade e estado enquanto não houver endereço confirmado', () => {
    const { companyData } = require('../src/data/company.ts');
    assert.deepEqual(companyData.address, { city: 'São Paulo', state: 'SP' });
  });

  it('não declara rua, CEP, coordenadas ou mapa nos dados estruturados', () => {
    assert.deepEqual(arquivosCom(/['"]?(streetAddress|postalCode|hasMap)['"]?\s*:/), []);
  });
});
