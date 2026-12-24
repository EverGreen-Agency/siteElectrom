/** Os números escritos nos artigos precisam sair dos cálculos de midia/numeros.mjs. */
require('./carregar-ts.cjs');

const { before, describe, it } = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { getBlogPostBySlug } = require('../src/data/blogPosts.ts');

let n;
before(async () => {
  n = await import(pathToFileURL(path.resolve(__dirname, '..', 'midia', 'numeros.mjs')).href);
});

function cita(slug, valores) {
  const post = getBlogPostBySlug(slug);
  const texto = JSON.stringify([post.content, post.metrics, post.keyTakeaways, post.faq, post.excerpt, post.title]);
  assert.deepEqual(valores.filter((v) => !texto.includes(v)), [], `valores ausentes em ${slug}`);
}
const reais = (v, casas = 0) => `R$ ${n.numero(v, casas)}`;

describe('números dos artigos', () => {
  it('Tarifa Hora Certa: preços por horário e conta de cada negócio', () => {
    const negocios = n.negociosNaHoraCerta();
    cita('tarifa-hora-certa-empresas', [
      ...[n.B3.unica, n.B3.foraPonta, n.B3.intermediario, n.B3.ponta].map((v) => `<td>${n.numero(v, 3)}</td>`),
      ...negocios.map((x) => reais(x.conta)),
      ...negocios.map((x) => `${n.numero(x.naPonta * 100, 1)}%`),
    ]);
  });

  it('energia solar: valor do crédito, economia e retorno', () => {
    const usina = (usadoNaHora) => n.usinaBaixaTensao({ kwp: 50, precoPorWp: 2.02, usadoNaHora });
    cita('energia-solar-vale-a-pena', [
      reais(n.B3.unica, 2),
      reais(n.creditoSolar(2026).vale, 2),
      reais(n.creditoSolar(2027).vale, 2),
      ...[0.8, 0.5, 0.3, 0].flatMap((u) => [reais(usina(u).economia), `${n.numero(usina(u).retorno, 1)} anos`]),
      reais(usina(0.8).economia - usina(0).economia),
      `${n.numero(n.usinaMediaTensao({ kwp: 300, precoPorWp: 2.4, usadoNaHora: 0.8 }).retorno, 1)} anos`,
    ]);
    const comHoraCerta = n.usinaBaixaTensao({ kwp: 50, precoPorWp: 2.02, usadoNaHora: 0.5, horaCerta: true });
    assert.equal(Math.round(comHoraCerta.economia / 100) * 100, 35400);
  });

  it('demanda contratada: degrau da multa e melhor contrato', () => {
    const conta = (medida) => n.contaDeDemanda(300, medida);
    const melhor = n.melhorDemanda();
    cita('demanda-contratada-como-calcular', [
      ...[200, 315, 316, 340].map((m) => reais(conta(m).total)),
      reais(conta(316).total - conta(315).total),
      `${melhor} kW`,
      ...[250, 280, melhor, 320, 340, 400].map((c) => reais(n.custoAnualDeDemanda(c))),
      ...[250, 280, 320, 340, 400].map((c) => reais(n.custoAnualDeDemanda(c) - n.custoAnualDeDemanda(melhor))),
    ]);
  });

  it('energia reativa: custo por mês e tabela de capacitores', () => {
    cita('energia-reativa-excedente-banco-de-capacitores', [
      reais(n.custoReativa(0.8)),
      reais(n.custoReativa(0.8) * 12),
      ...[0.7, 0.75, 0.8, 0.85, 0.88, 0.9].flatMap((fp) => [0.92, 0.95].map((alvo) => `<td>${n.numero(n.kvarPorKw(fp, alvo), 2)}</td>`)),
      `${n.numero(150 * n.kvarPorKw(0.8, 0.95))} kvar`,
    ]);
  });

  it('cabine primária: comparação entre baixa e média tensão', () => {
    const media = n.contaMediaTensao({ kwh: 20000, naPonta: 0.1, demanda: 90 });
    const baixa = 20000 * n.B3.unica;
    cita('cabine-primaria-o-que-e', [reais(media), reais(baixa)]);
    assert.ok(Math.abs(n.contaMediaTensao({ kwh: 20000, naPonta: 0.264, demanda: 90 }) - baixa) < 20, 'empate em 26% na ponta');
  });
});
