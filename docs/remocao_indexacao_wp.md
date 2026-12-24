# Como tirar o WordPress antigo do Google

## Por que ele aparece e o site novo não

Situação conferida em 24/12/2026, buscando "electrom" sem personalização: o WordPress aparece na 2ª posição, a página de Contato na 3ª, e a página inicial do site novo não aparece entre os primeiros resultados.

| | WordPress antigo | Site novo, na versão que estava no ar |
|---|---|---|
| Endereço oficial que informa ao Google | O próprio | Um endereço **sem www**, que redireciona de volta para o www |
| Sitemap | Endereços que abrem | Só endereços que redirecionam |
| Nome "ElectROM" no título principal | Sim | Não |
| Pede para ser indexado | Sim | Sim |

O site novo está no índice do Google, mas dava sinais contraditórios sobre qual é o endereço certo. Isso foi corrigido no código em 24/12/2026: canônico, sitemap e dados estruturados usam sempre `https://www.electrom.eng.br`, e o nome da empresa entrou no título principal da página inicial.

Falta tirar o concorrente do caminho. O site novo **não depende** do WordPress: blog, cases e parceiros vêm de arquivos do próprio projeto.

## Solução definitiva: redirecionar na HostGator (5 minutos)

Transfere para o site novo a posição que o endereço antigo já tem.

1. Entre no cPanel da HostGator e abra o **Gerenciador de Arquivos**.
2. Abra a pasta do subdomínio `wp`. Em **Configurações**, marque **Mostrar arquivos ocultos**.
3. Baixe uma cópia do arquivo `.htaccess`.
4. Edite o `.htaccess` e cole estas linhas **no topo**, antes de `# BEGIN WordPress`:

```apache
RewriteEngine On
RewriteCond %{HTTP_HOST} ^wp\.electrom\.eng\.br$ [NC]
RewriteRule ^(.*?)/?$ https://www.electrom.eng.br/$1 [R=301,L]
```

5. Confira. As duas respostas precisam mostrar `301` e o endereço com `www`:

```bash
curl -sI https://wp.electrom.eng.br/ | grep -iE "^HTTP|^location"
curl -sI https://wp.electrom.eng.br/sample-page/ | grep -iE "^HTTP|^location"
```

O artigo antigo, a página de exemplo e a página de autor já têm destino certo no site novo (`next.config.js`). O painel do WordPress deixa de abrir por esse endereço. Para voltar atrás, apague as três linhas. Mantenha o redirecionamento por pelo menos um ano.

## Solução rápida: pedir para não ser indexado (2 minutos)

Serve se não for possível redirecionar agora.

1. No painel do WordPress, abra **Configurações → Leitura**.
2. Marque **"Evitar que mecanismos de busca indexem este site"** e salve.
3. Confira: a resposta precisa conter `noindex`.

```bash
curl -s https://wp.electrom.eng.br/ | grep -i 'name="robots"'
```

> **Não bloqueie o site no `robots.txt`.** A versão anterior deste guia recomendava `Disallow: /`. Com esse bloqueio, o Google não consegue abrir a página para ler o `noindex` nem o redirecionamento, e o endereço pode continuar aparecendo.

## Acelerar no Google Search Console

O DNS do domínio já tem um código de verificação do Google, então alguém já criou a propriedade. Descubra qual é a conta. Se não encontrar, adicione uma propriedade do tipo **Domínio** para `electrom.eng.br`, que cobre o www e o `wp`.

1. **Sitemaps**: envie `https://www.electrom.eng.br/sitemap.xml`.
2. **Inspeção de URL**: cole `https://www.electrom.eng.br/`, confira se o canônico escolhido pelo Google é esse mesmo endereço e clique em **Solicitar indexação**. Repita com `/sobre` e `/contato`.
3. **Remoções** (opcional): peça a remoção de `https://wp.electrom.eng.br/`. Dura cerca de seis meses, então só serve junto com uma das soluções acima.

A troca nos resultados costuma levar de alguns dias a algumas semanas.
