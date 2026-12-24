# ElectROM Engenharia — Instruções do Repositório & Memória de Agente

> **Atenção Agente:** Este repositório (`siteElectrom-new`) é a versão oficial, moderna e em produção do site institucional da **ElectROM Engenharia**. A versão legada (`site-electrom-legacy`) foi totalmente descontinuada e arquivada. **Todo o desenvolvimento, novos posts, componentes e manutenção acontecem exclusivamente aqui.**

---

## 1. Estrutura do Repositório

```
siteElectrom-new/
├── AGENTS.md                  # Diretrizes e memória persistente para agentes de IA
├── docs/                      # Documentação técnica e especificações
└── site-electrom/             # Aplicação Web Next.js 15 (App Router)
    ├── package.json           # Scripts: dev, build, lint, typecheck, test, verificar
    ├── midia/                 # Gera infográficos, imagens de compartilhamento e vídeos
    ├── tests/                 # Fatos da empresa, regras do blog, contas e SEO técnico
    ├── public/                # Assets estáticos, imagens de obras e blog (/blog, /obras)
    ├── src/
    │   ├── app/               # Rotas Next.js App Router (home, sobre, solucoes, cases, sustentabilidade, blog, contato)
    │   │   ├── blog/          # Listagem do blog e páginas dinâmicas [slug]
    │   ├── components/        # Componentes reutilizáveis (Navbar, Footer, Hero, TrustBar, etc.)
    │   ├── data/              # Modelos de dados SRP (posts/, blogPosts.ts, solutions.ts, company.ts, cases.ts, structuredData.ts)
    │   └── styles/            # globals.css (incluindo .blog-content-body para tipografia técnica)
```

---

## 2. Comandos Principais

Ao executar comandos no terminal, **sempre utilize como diretório de trabalho (`Cwd`)**:
`d:\ElectROM\siteElectrom\siteElectrom-new\site-electrom`

- **Desenvolvimento Local:** `npm run dev` (disponível em `http://localhost:3000`)
- **Antes de entregar, os quatro têm de passar:** `npm run lint`, `npm run typecheck`, `npm test` e `npm run build`
- **Conferir um endereço no ar (local ou produção):** `npm run verificar -- https://www.electrom.eng.br`

---

## 3. Identidade da Empresa: o que pode e o que não pode ser publicado

- **Nome público:** ElectROM Engenharia. Fundada em março de 1996 (30 anos completos em 2026).
- **Local:** o site informa **somente "São Paulo, SP"**.
- **Core Business:** Engenharia elétrica de média e alta tensão, subestações e cabines primárias, usinas solares fotovoltaicas turn-key, armazenamento em baterias (BESS), migração para o Mercado Livre de Energia (ACL), laudos de SPDA (NBR 5419) e NR-10.
- **Números do site:** ficam em `src/data/company.ts` (mais de 550 projetos, mais de 1.800 clientes). Não use "451 obras" nem "100 MWp": são de textos antigos e não batem com os registros da empresa.

### ⛔ Nunca publique sem confirmação por escrito do dono da empresa

1. **Rua, número, CEP, coordenadas ou mapa com marcador de sede.** Isso inclui JSON-LD (`streetAddress`, `postalCode`, `geo`, `hasMap`), `llms.txt`, `servicos.md`, rodapé e página de contato.
2. **Razão social, tipo societário ("LTDA", "EIRELI") e CNPJ.** Já apareceram no site sem origem comprovada. Existe uma empresa homônima em outro estado, e os buscadores confundem as duas.
3. **Pessoa como autora ou responsável técnica** de um artigo, selo, prêmio, depoimento ou resultado de cliente que não esteja documentado.

> **Por que esta regra existe.** "Av. Paulista, 1000" era texto de exemplo do modelo original do site. O dono pediu a retirada, feita em 08/08/2026 (commit `ec787ba`). Em 17/09/2026 uma sessão de SEO colocou o endereço de volta "para consistência NAP" (commits `d5f042e` e `500d068`) e o Google passou a informar a sede errada para quem pesquisa a empresa. Falta de endereço **não** é erro de SEO a ser corrigido. O teste `tests/fatos-da-empresa.test.cjs` falha se ele voltar.

---

## 4. Design System & Padrões Visuais

- **Paleta de Cores:**
  - Fundo Principal: `bg-brand-petrol` (`#060c0a` / `#040807`)
  - Acentos Primários: `brand-blue` (`#7AA2E4`), `brand-cyan` (`#00F0FF`)
  - Acentos de Contraste: `white` (`#FFFFFF`), cinza suave (`#cbd5e1`, `#94a3b8`)
- **Efeitos de Interface:**
  - `blueprint-bg`: Grid técnico em linhas sutis.
  - `glass-card` / `glass-card-hover`: Cards com backdrop blur translúcido e bordas `border-white/5`.
  - `.blog-content-body`: Estilização tipográfica editorial para artigos técnicos (h2 com espaçamento amplo `mt-12 mb-5`, parágrafos `mb-6`, figuras inline `.blog-inline-figure` e tabelas responsivas).

---

## 5. Regras Editoriais do Blog

- **Imagens de Capa:** Cada artigo **deve ter uma capa 100% exclusiva e em alta resolução** (mínimo 1200x630, proporção 16:9), armazenada em `/public/blog/` ou `/public/obras/`. Nunca reutilizar a mesma capa em dois posts diferentes.
- **Imagens Inline:** Artigos longos devem conter figuras técnicas explicativas (`<figure class="blog-inline-figure">`) com diagramas, fotos de obras reais ou painéis elétricos acompanhadas de `<figcaption>`.
- **Compatibilidade de URLs:** Qualquer alteração de slug deve ser registrada em `blogAliasesMap`, em `src/data/blogPosts.ts`, para garantir redirecionamento transparente e integridade de SEO.
- **Onde ficam:** cada artigo novo é um arquivo em `src/data/posts/`, incluído na lista de `src/data/blogPosts.ts`. O calendário fica em `src/data/editorialCalendar.ts`.
- **Fontes e números:** todo número precisa de fonte em `sources` ou de conta reproduzível em `midia/numeros.mjs` (conferida por `tests/numeros.test.cjs`). Estimativa é apresentada como estimativa.
- **Autoria:** assine como "Equipe de Engenharia ElectROM" até um engenheiro real revisar e autorizar o uso do nome.
- **Data de revisão:** `updatedAt` só muda quando o conteúdo muda de verdade.
- **Infográficos e vídeos:** são gerados por código em `midia/`. Leia `midia/README.md` antes de criar ou atualizar.
