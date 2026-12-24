# Mídia do blog: contas, infográficos e vídeos

Tudo aqui é gerado por código. Nada desta pasta vai para o site: os arquivos prontos são gravados em `public/`.

| Pasta | O que faz | Resultado |
|---|---|---|
| `numeros.mjs` | Contas e tarifas citadas nos artigos, conferidas por `npm test` | |
| `infograficos/` | Gráficos dos artigos e imagem de compartilhamento | `public/blog/infograficos/` e `public/og-electrom.jpg` |
| `video/` | Vídeos verticais, do roteiro ao arquivo final | `public/videos/` |
| `fontes/` | Inter, Barlow Condensed e Anton (licença em `OFL.txt`) | |

É preciso ter o Node 20 ou mais novo e o `ffmpeg`. Os infográficos usam também o Microsoft Edge.

## Quando a tarifa mudar

A da Enel São Paulo muda todo dia 4 de julho.

1. Atualize as constantes no início de `numeros.mjs`, com os [dados abertos da Aneel](https://dadosabertos.aneel.gov.br/dataset/tarifas-distribuidoras-energia-eletrica).
2. Rode `npm test`. Os testes apontam cada número desatualizado nos artigos.
3. Corrija os textos, troque a data em `updatedAt` e gere as imagens de novo: `node midia/infograficos/gerar.mjs`.
4. O vídeo cita preços na narração. Se eles mudarem, regrave ou tire o vídeo do artigo.

## Infográficos

```bash
node midia/infograficos/gerar.mjs            # todos
node midia/infograficos/gerar.mjs demanda    # só os que têm "demanda" no nome
```

O conteúdo fica em `infograficos/graficos.mjs`. Cores: azul para barato, âmbar para intermediário e vermelho para caro. Foram testadas para daltonismo, então não troque sem testar de novo.

## Vídeos

Na primeira vez: `cd midia/video && npm install`.

1. **Roteiro**, em `roteiros/<nome>.json`. Cada trecho tem a fala e a legenda. Na legenda, `*texto*` sai em ciano e `!texto!` em vermelho. Escreva os números por extenso na fala. Um `id` marca o instante em que algo aparece na tela.
2. **Narração**, em `narracao/<nome>.mp3`. Pode ser a gravação de uma pessoa lendo o roteiro, que costuma passar mais confiança do que voz sintética.
3. **Tempos**: `node alinhar.mjs <nome>` descobre quando cada trecho é falado. Roda no computador, sem enviar o áudio.
4. **Cenas**, em `cenas/<nome>.mjs`. Use `tarifa-hora-certa.mjs` como modelo.
5. **Conferência**: `node gerar.mjs <nome> --folha` cria uma imagem com 40 quadros em segundos.
6. **Final**: `node gerar.mjs <nome>` leva cerca de 3 minutos e grava:
   - `video/saida/<nome>.mp4`, em 1080x1920, para Shorts, Reels, TikTok e LinkedIn (fora do git);
   - `public/videos/<nome>.mp4` e `.jpg`, em 720x1280, para o artigo.
7. No artigo, preencha o campo `video`, com a transcrição. Os testes conferem a duração e o tamanho.

### Créditos

- Imagens de satélite: Nasa, Blue Marble e Black Marble 2016 (GIBS).
- Contorno do estado: Natural Earth, domínio público.
- Narração de `tarifa-hora-certa`: voz sintética da ElevenLabs, indicada no fim do vídeo.
- Trilha e efeitos: criados por `video/som.mjs`, sem direitos de terceiros.
