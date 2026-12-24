/**
 * Números usados nos artigos, nos infográficos e no vídeo do blog.
 *
 * Valores em R$, sem impostos. Consulta em 24/12/2026 aos dados abertos da Aneel.
 * Enel São Paulo: Resolução Homologatória 3.596, vigente de 04/07/2026 a 03/07/2027.
 * Quando a tarifa mudar, atualize as constantes, rode `npm test` (ele aponta os textos
 * que ficaram desatualizados) e gere as imagens de novo.
 */

/** Comércio e pequena indústria em baixa tensão (B3), por kWh. */
export const B3 = { unica: 0.78938, foraPonta: 0.68501, intermediario: 1.03179, ponta: 1.55911 };

/** Média tensão, modalidade verde (A4): energia por kWh e demanda por kW. */
export const A4 = { foraPonta: 0.4525, ponta: 1.40483, demanda: 19.04 };

/** Parcelas da tarifa B3 que entram na conta do crédito solar, por kWh. */
const CREDITO_B3 = { base: 0.47242 + 0.03736, fioB: 0.212077 };
const CREDITO_B3_FORA_PONTA = { base: 0.3831 + 0.03736, fioB: 0.139971 };
const CREDITO_A4_FORA_PONTA = { base: 0.15062 + 0.03733 };

const FATOR_ECR_2027 = 0.529;
const FIO_B = { 2026: 0.6, 2027: 0.75, 2028: 0.9 };

/** Energia que 1 kWp produz por ano em São Paulo: 4,53 kWh/m² por dia e 22% de perdas. */
export const PRODUCAO_KWP = 1290;

/** Tarifa residencial de energia (B1), usada na cobrança da reativa excedente, por kWh. */
const TE_B1 = 0.31696;

/** Quanto vale 1 kWh enviado à rede e quanto fica no caminho. */
export function creditoSolar(ano, { tarifa = B3.unica, parcelas = CREDITO_B3 } = {}) {
  const fioB = parcelas.fioB * FIO_B[ano];
  const ecr = ano >= 2027 ? (parcelas.base - fioB) * FATOR_ECR_2027 : 0;
  return { fioB, ecr, vale: tarifa - fioB - ecr };
}

/** Economia no primeiro ano (2027) e retorno simples de uma usina em baixa tensão. */
export function usinaBaixaTensao({ kwp, precoPorWp, usadoNaHora, horaCerta = false }) {
  const tarifa = horaCerta ? B3.foraPonta : B3.unica;
  const parcelas = horaCerta ? CREDITO_B3_FORA_PONTA : CREDITO_B3;
  const { vale } = creditoSolar(2027, { tarifa, parcelas });
  const economia = kwp * PRODUCAO_KWP * (usadoNaHora * tarifa + (1 - usadoNaHora) * vale);
  return { economia, retorno: (kwp * 1000 * precoPorWp) / economia };
}

/** O mesmo em média tensão. O sol produz quase só fora do horário de ponta. */
export function usinaMediaTensao({ kwp, precoPorWp, usadoNaHora }) {
  const vale = A4.foraPonta - CREDITO_A4_FORA_PONTA.base * FATOR_ECR_2027;
  const economia = kwp * PRODUCAO_KWP * (usadoNaHora * A4.foraPonta + (1 - usadoNaHora) * vale);
  return { economia, retorno: (kwp * 1000 * precoPorWp) / economia };
}

/** Cobrança mensal de demanda: REN Aneel 1.000/2021, artigos 294 e 301. */
export function contaDeDemanda(contratada, medida) {
  const normal = Math.max(contratada, medida) * A4.demanda;
  const multa = medida > contratada * 1.05 ? (medida - contratada) * 2 * A4.demanda : 0;
  return { normal, multa, total: normal + multa };
}

/** Demandas medidas no exemplo do artigo, de janeiro a dezembro, em kW. */
export const DEMANDAS_EXEMPLO = [310, 318, 305, 280, 255, 240, 236, 248, 270, 292, 304, 296];

export function custoAnualDeDemanda(contratada, medidas = DEMANDAS_EXEMPLO) {
  return medidas.reduce((soma, medida) => soma + contaDeDemanda(contratada, medida).total, 0);
}

export function melhorDemanda(medidas = DEMANDAS_EXEMPLO) {
  const opcoes = Array.from({ length: Math.max(...medidas) }, (_, i) => i + 1);
  return opcoes.reduce((melhor, c) => (custoAnualDeDemanda(c, medidas) < custoAnualDeDemanda(melhor, medidas) ? c : melhor));
}

/** Custo mensal da reativa excedente para um consumo de energia ativa, em kWh. */
export function custoReativa(fatorDePotencia, kwh = 50000) {
  return fatorDePotencia >= 0.92 ? 0 : kwh * (0.92 / fatorDePotencia - 1) * TE_B1;
}

/** Capacitores necessários por kW de carga para mudar o fator de potência. */
export function kvarPorKw(atual, desejado) {
  return Math.tan(Math.acos(atual)) - Math.tan(Math.acos(desejado));
}

/** Conta mensal em média tensão, modalidade verde. */
export function contaMediaTensao({ kwh, naPonta, demanda }) {
  return kwh * ((1 - naPonta) * A4.foraPonta + naPonta * A4.ponta) + demanda * A4.demanda;
}

/**
 * Consumo por hora de cada negócio, em unidades relativas: [dia útil, fim de semana].
 * São perfis simulados. A conta real depende da medição de cada empresa.
 */
const entre = (inicio, fim) => (hora) => hora >= inicio && hora < fim;
export const PERFIS = {
  'Oficina ou indústria, 7h às 17h': [(h) => (entre(7, 17)(h) ? 10 : 0.6), () => 0.6],
  'Escritório, 8h às 18h': [(h) => (entre(8, 18)(h) ? 10 : 1), () => 1],
  'Padaria, 5h às 21h': [(h) => (entre(4, 21)(h) ? 10 : 4), (h) => (entre(4, 21)(h) ? 10 : 4)],
  'Mercado com frio 24 horas': [(h) => (entre(7, 22)(h) ? 12 : 7), (h) => (entre(7, 22)(h) ? 12 : 7)],
  'Loja de rua, 9h às 19h': [(h) => (entre(9, 19)(h) ? 10 : 1.2), (h) => (entre(9, 17)(h) ? 8 : 1.2)],
  'Restaurante, almoço e jantar': [
    (h) => (entre(10, 15)(h) ? 10 : entre(17, 23)(h) ? 11 : 3),
    (h) => (entre(10, 23)(h) ? 11 : 3),
  ],
  'Academia, 6h às 23h': [
    (h) => (entre(6, 10)(h) ? 9 : entre(17, 22)(h) ? 12 : entre(10, 17)(h) ? 6 : 1),
    (h) => (entre(8, 16)(h) ? 6 : 1),
  ],
};
const DIAS_UTEIS = 21.5;
const FINS_DE_SEMANA = 8.9;

/** Horários da Enel São Paulo em dia útil: ponta das 17h30 às 20h30. */
export function postoTarifario(hora) {
  if (hora >= 17.5 && hora < 20.5) return 'ponta';
  if (hora >= 16.5 && hora < 21.5) return 'intermediario';
  return 'foraPonta';
}

/** Conta com a Tarifa Hora Certa, comparada com a tarifa única, para cada negócio. */
export function negociosNaHoraCerta(kwhPorMes = 3000) {
  return Object.entries(PERFIS).map(([nome, [diaUtil, fimDeSemana]]) => {
    const kwh = { ponta: 0, intermediario: 0, foraPonta: 0 };
    for (let meia = 0; meia < 48; meia += 1) {
      const hora = Math.floor(meia / 2);
      kwh[postoTarifario(meia / 2)] += (diaUtil(hora) / 2) * DIAS_UTEIS;
      kwh.foraPonta += (fimDeSemana(hora) / 2) * FINS_DE_SEMANA;
    }
    const total = kwh.ponta + kwh.intermediario + kwh.foraPonta;
    const precoMedio = (kwh.ponta * B3.ponta + kwh.intermediario * B3.intermediario + kwh.foraPonta * B3.foraPonta) / total;
    return {
      nome,
      naPonta: kwh.ponta / total,
      conta: precoMedio * kwhPorMes,
      variacao: precoMedio / B3.unica - 1,
    };
  });
}

/** Formata em português: 1234.5 vira "1.234,50". */
export function numero(valor, casas = 0) {
  return valor.toLocaleString('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas });
}
