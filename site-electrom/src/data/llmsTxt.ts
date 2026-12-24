import { getAllBlogPosts } from './blogPosts';
import { getAllCases } from './cases';
import { companyData } from './company';
import { homeFaq, type FaqEntry } from './homeFaq';
import { SITE_URL } from './site';
import { getAllSolutions } from './solutions';

/*
 * /llms.txt e /llms-full.txt, os resumos do site lidos por assistentes de IA.
 * São gerados dos mesmos dados das páginas: quando eram arquivos escritos à mão, guardaram
 * um endereço que já tinha sido retirado do site.
 */

const link = (titulo: string, caminho: string, resumo: string) => `- [${titulo}](${SITE_URL}${caminho}): ${resumo}`;
const lista = (itens: string[]) => itens.map((item) => `- ${item}`).join('\n');
const perguntas = (itens: FaqEntry[]) => itens.map((f) => `**${f.question}**\n${f.answer}`).join('\n\n');

function apresentacao(): string {
  const { name, address, phone, foundedYear, totalProjects, totalClients } = companyData;
  const cidade = `${address.city} - ${address.state}`;
  const milhares = (valor: number) => valor.toLocaleString('pt-BR');

  return `# ${name}

> Empresa de engenharia elétrica de ${cidade}, fundada em ${foundedYear}. Projeta, executa e mantém cabines primárias, instalações de média e baixa tensão e usinas solares, emite laudos de SPDA e NR-10 e presta consultoria em energia para empresas.

## Dados da empresa

- Nome: ${name} (também escrito "Electrom Engenharia")
- Sede: ${cidade}, Brasil. A empresa não divulga endereço de rua; o atendimento é agendado por telefone, WhatsApp ou e-mail.
- Fundação: março de ${foundedYear}
- Direção técnica: Eng. Rubens O. de Mattos, fundador
- Atuação: projetos e obras em todo o Brasil, com concentração no estado de São Paulo
- Histórico informado pela empresa: mais de ${milhares(totalProjects)} obras entregues e mais de ${milhares(totalClients)} clientes atendidos
- Responsabilidade técnica: projetos, obras e laudos com ART registrada no CREA-SP
- Site oficial: ${SITE_URL}

## Contato

- Telefone e WhatsApp: ${phone}
- E-mail: comercial@electrom.eng.br
- Horário: segunda a sexta, das 8h às 18h; sábado, das 9h às 13h`;
}

export function buildLlmsTxt(): string {
  return `${apresentacao()}

## Páginas principais

${link('Sobre a empresa', '/sobre', 'história desde 1996, direção técnica e estrutura')}
${link('Soluções', '/solucoes', 'visão geral dos serviços')}
${link('Cases', '/cases', 'obras realizadas, com escopo e números')}
${link('Sustentabilidade', '/sustentabilidade', 'resultados ambientais dos projetos')}
${link('Contato', '/contato', 'pedido de diagnóstico e orçamento')}

## Serviços

${getAllSolutions().map((s) => link(s.title, `/solucoes/${s.slug}`, s.description)).join('\n')}

## Obras

${getAllCases().map((c) => link(c.title, `/cases/${c.slug}`, c.description)).join('\n')}

## Artigos técnicos

${getAllBlogPosts().map((p) => link(p.title, `/blog/${p.slug}`, p.excerpt)).join('\n')}

## Mais detalhes

${link('Base técnica completa', '/llms-full.txt', 'escopos, normas atendidas, números das obras e perguntas frequentes')}
${link('Matriz de serviços', '/servicos.md', 'serviços, normas e modalidades de atendimento em Markdown')}
`;
}

/** Versão longa: escopo de cada serviço, números das obras e as respostas publicadas no blog. */
export function buildLlmsFullTxt(): string {
  const servicos = getAllSolutions().map(
    (s) => `### ${s.title}

${s.description}

${lista(s.detalhes)}
${s.normas ? `\nNormas e regras aplicáveis: ${s.normas.join(', ')}.\n` : ''}
Página: ${SITE_URL}/solucoes/${s.slug}`,
  );

  const obras = getAllCases().map(
    (c) => `### ${c.title} (${c.location})

${c.description}

${lista([...c.metrics.map((m) => `${m.label}: ${m.value}`), ...c.resultados])}

Página: ${SITE_URL}/cases/${c.slug}`,
  );

  const artigos = getAllBlogPosts().map(
    (p) => `### ${p.title}

${p.excerpt}

${lista(p.keyTakeaways ?? [])}
${p.faq ? `\n${perguntas(p.faq)}\n` : ''}
Publicado em ${p.date}${p.updatedAt ? `, revisado em ${p.updatedAt}` : ''}: ${SITE_URL}/blog/${p.slug}`,
  );

  return `${apresentacao()}

## Serviços em detalhe

${servicos.join('\n\n')}

## Obras de referência

${obras.join('\n\n')}

## Perguntas frequentes

${perguntas(homeFaq)}

## Artigos técnicos e respostas

${artigos.join('\n\n')}
`;
}
