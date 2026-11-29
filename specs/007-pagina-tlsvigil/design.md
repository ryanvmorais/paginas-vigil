---
feature: Página do TLSVigil — site novo, em português e em inglês, com marca, hospedagem e publicação
status: concluído
date: 2026-11-28
related: [002-tema, 003-medicao, 004-pagina-webvigil, 005-pagina-mailvigil, 006-hospedagem]
origin: conception
---

# 007 — Página do TLSVigil: design

## Visão geral da abordagem

O site do TLSVigil é o terceiro `apps/<ferramenta>` do workspace e repete a montagem dos outros dois: um
`Vitrine.astro` que compõe os blocos do tema, dicionários `pt` e `en` em `textos.ts`, a saída real do terminal
em `terminais.ts` e a marca em `public/`. O que muda é pouco e fica em três lugares: o tema passa a conhecer
três produtos (uma lista única, o acento violeta e o rodapé que lista os outros dois), a seção do relatório
vira a seção do aviso, com a issue que a ferramenta abre escrita como texto da página, e a publicação ganha o
terceiro site só depois de o texto ser aprovado.

A ordem segue a dependência: primeiro o tema (que mexe nos dois sites no ar e entra sozinho), depois o site
completo fora do deploy, então os textos aprovados bloco a bloco, a publicação e, por fim, a verificação
final e a documentação. Os fatos que a página pode citar já estão no [`fatos.md`](fatos.md), conferidos contra
a 1.0.0.

## Mockup aprovado

Mockup aprovado em 2026-11-28, a 390 e a 1280 px, claro e escuro, feito sobre o build real do site do
MailVigil com o conteúdo do TLSVigil injetado só na página aberta, cada decisão mudando um eixo e o resto
igual. As decisões e os motivos:

### Cor de acento

**Decisão: violeta, `#6d28d9` no claro e `#a78bfa` no escuro.** Foram comparados o azul da marca da
ferramenta, o violeta e um verde-azulado. O azul da marca é o mesmo acento do MailVigil, e com ele as duas
páginas só se distinguiriam pelo logo e pelo nome. O verde-azulado fica perto do verde que o terminal e os
estados usam para "OK", e o botão principal poderia ser lido como "tudo certo". O violeta não se confunde com
nenhuma cor de estado (OK verde, VENCENDO âmbar, INVÁLIDO vermelho) nem com os outros dois sites. O logo, que
segue o acento, sai violeta no site, como o do WebVigil sai grafite; a marca da ferramenta continua azul no
repositório dela.

| Uso                          | Claro                           | Escuro                           |
| ---------------------------- | ------------------------------- | -------------------------------- |
| `--acc-tls` / `--on-acc-tls` | `#6d28d9` / `#ffffff` (7,10:1)  | `#a78bfa` / `#0b1220` (6,88:1)   |
| `--link-tls`                 | `#6d28d9` (6,79:1 sobre `--bg`) | `#c4b5fd` (10,14:1 sobre `--bg`) |
| Acento sobre `--bg`          | 6,79:1                          | 6,88:1                           |

### A seção do aviso

**Decisão: a issue como texto da página, num bloco novo.** Foram comparados esse bloco e uma captura da issue
no GitHub, no bloco de figura das outras páginas. O bloco de texto mostra o título e o corpo exatos da issue
que a ferramenta abriu, segue o tema claro e escuro sozinho, tem leitura nítida em qualquer largura, chega ao
leitor de tela como texto e pesa quase nada. A captura exigiria um repositório público de teste e uma execução
por idioma, transformaria o texto em imagem, pesaria oito imagens e envelheceria quando a interface do GitHub
mudasse. Uma terceira forma, só o terminal do topo sem a seção, foi descartada: a issue é o resultado que o
visitante recebe e o que distingue a ferramenta.

O bloco tem uma cabeça (o selo "Aberta" no acento, a linha "issue no seu repositório · github-actions[bot]" e
o título da issue em Sora) e um corpo (a frase de abertura, a lista das entradas com o rótulo do estado em
fonte de código e o host em `code`, e a nota final em texto de apoio). O rótulo `INVÁLIDO` usa `--bad` sobre
`--bad-bg`; um rótulo de outro estado usa `--text` com borda. Os hosts não quebram no meio (`white-space:
nowrap`). A legenda abaixo do bloco diz que é a issue que a ferramenta abriria, com o título e o texto saídos da
própria ferramenta (nada foi enviado ao GitHub).

**Adendo (Etapa 2): os canais extras num quadro `Aviso`, abaixo da issue.** Telegram e e-mail ganham uma
explicação curta (o que chega, quando chega e como ligar), no quadro `Aviso` do tema, com a etiqueta "Opcional" e
um link para a seção de notificações do README no idioma da página. É a montagem que o WebVigil já usa abaixo da
figura do relatório (grade com 24 px entre os blocos), sem desenho novo. O passo 3 continua curto e aponta para a
seção. O calendário dos lembretes não entra, porque pode mudar numa versão menor (`docs/stability.md`).

### Rodapé

**Decisão: cada site lista os outros dois, na ordem WebVigil, MailVigil, TLSVigil, sem o próprio.** O resto do
rodapé fica como está. É a mudança mínima do tema, sem alternativa. Com o link a mais, o rodapé em português, perto
de 390 px, passa de duas para três linhas (projetos, links legais e idioma), o arranjo que a 360 px já tinha; do
tablet ao desktop continua numa linha. Decisão de projeto (2026-11-28): fica assim, sem encurtar os rótulos, porque
separar projetos de links legais deixa o rodapé mais claro e a diferença é de 50 px no fim da página.

## Estrutura

A página segue a ordem das outras duas, com a seção do aviso no lugar da do relatório:

| Ordem | Bloco do tema      | `id`            | Conteúdo                                                               |
| ----- | ------------------ | --------------- | ---------------------------------------------------------------------- |
| 1     | `Topo`             | `instalar`      | título, apoio, linha fina, botões e o comando `pipx install tlsvigil`  |
| 2     | `Terminal`         | —               | a saída real de `tlsvigil check` (ADR-3)                               |
| 3     | `Secao` + `Passos` | `como-funciona` | os três passos do modelo (ADR-2)                                       |
| 4     | `Secao` + `Issue`  | `aviso`         | a issue da mesma conferência do terminal (ADR-4) e o quadro dos canais |
| 5     | `Secao` + `Grupos` | `o-que-faz`     | o que ele confere e em que se pode confiar                             |
| 6     | `Limites`          | —               | o que ele não confere, como limite factual (RF-03)                     |
| 7     | `ChamadaFinal`     | —               | os botões finais                                                       |

O menu lista "Como funciona", "O aviso", "O que ele faz" e "Instalar" (em inglês, os rótulos aprovados na
revisão do texto), na ordem da página.

## Layout de módulos

| Arquivo                                             | Muda   | O quê                                                                                           |
| --------------------------------------------------- | ------ | ----------------------------------------------------------------------------------------------- |
| `packages/tema/src/produtos.ts` (e `.test.ts`)      | nasce  | `PRODUTOS`, a lista única dos três sites, e `outrosProdutos` (ADR-1)                            |
| `packages/tema/src/layouts/Pagina.astro`            | muda   | o tipo de `produto` vem de `PRODUTOS`                                                           |
| `packages/tema/src/estilos/tokens.css`              | muda   | `--acc-tls`, `--on-acc-tls`, `--link-tls` nos dois esquemas e o bloco `data-produto="tlsvigil"` |
| `packages/tema/src/componentes/Rodape.astro`        | muda   | recebe `produto` e lista `outrosProdutos`, no lugar de `outroProduto`                           |
| `apps/webvigil` e `apps/mailvigil`, `Vitrine.astro` | muda   | passam `produto` ao rodapé; a constante `OUTRO_PRODUTO` sai                                     |
| `apps/tlsvigil/`                                    | nasce  | o site: `package.json`, `astro.config.mjs`, `tsconfig.json`, `wrangler.json`, `src/`, `public/` |
| `apps/tlsvigil/src/componentes/Issue.astro`         | nasce  | o bloco da issue (só este site o usa, então mora no app)                                        |
| `apps/tlsvigil/src/issue.ts`                        | nasce  | o título e as entradas da issue real, por idioma                                                |
| `apps/tlsvigil/src/terminais.ts`, `textos.ts`       | nascem | a saída real e os dicionários, com o teste de paridade                                          |
| `.github/lighthouse/tlsvigil-*.json`                | nascem | os limites do build, celular e desktop                                                          |
| `.github/lighthouse/producao-tlsvigil-*.json`       | nascem | os limites de produção (na etapa da publicação)                                                 |
| `.github/workflows/lighthouse.yml`, `deploy.yml`    | muda   | o site entra na matriz: no Lighthouse com o site, no deploy só na publicação (ADR-6)            |
| `test/*.test.ts`                                    | muda   | as listas `SITES` e `APPS` passam a vir de `PRODUTOS` ou ganham o terceiro site                 |
| `.github/ISSUE_TEMPLATE/bug_report.yml`             | muda   | o TLSVigil entre os sites                                                                       |

Nada muda em `scripts/csp.mjs`, `scripts/hospedagem.mjs` nem no `verificar-dist`: eles leem o site do
`astro.config.mjs` de cada app e já tratam qualquer número de sites.

## Modelo de dados

Não há banco nem formato novo de arquivo. Os tipos novos são de TypeScript:

- **`Produto`** (`produtos.ts`): a união dos identificadores de `PRODUTOS` (`"webvigil" | "mailvigil" |
"tlsvigil"`); cada item tem `id`, `nome` e `endereco` (a URL do site, sem barra final).
- **A issue** (`issue.ts`): por idioma, `titulo: string`, `abertura: string`, `entradas: { rotulo: string;
host: string; texto: string }[]` e `nota: string`, com os textos da ferramenta.

## Componentes

### `produtos.ts`

```ts
export const PRODUTOS = [
  { id: "webvigil", nome: "WebVigil", endereco: "https://webvigil.ryanmorais.com.br" },
  { id: "mailvigil", nome: "MailVigil", endereco: "https://mailvigil.ryanmorais.com.br" },
  { id: "tlsvigil", nome: "TLSVigil", endereco: "https://tlsvigil.ryanmorais.com.br" },
] as const;

export type Produto = (typeof PRODUTOS)[number]["id"];

/** Os outros produtos, na ordem de PRODUTOS, com o endereço da versão do idioma. */
export function outrosProdutos(produto: Produto, idioma: Idioma): { nome: string; href: string }[];
```

O endereço de cada produto é o mesmo valor do `site` do `astro.config.mjs` dele; um teste confere que os dois
batem, para o endereço não divergir entre o rodapé e o build. Os `import` de `produtos.ts` levam a extensão `.ts`
(`allowImportingTsExtensions` no `tsconfig.base.json`): a regra 9 do `verificar-dist`, que confere o rodapé no HTML
gerado, carrega a lista direto no Node, sem bundler, e o Node só resolve um caminho relativo com a extensão. A
outra saída, repetir a lista num `.mjs`, desfaria a lista única do ADR-1.

### `Rodape.astro`

Recebe `produto` no lugar de `outroProduto` e escreve um `<a>` por item de `outrosProdutos`, dentro do mesmo
`<nav aria-label>` de hoje, antes do `slot`. O CSS não muda: os links já quebram linha com `flex-wrap`.

### `Issue.astro`

Recebe a issue de `issue.ts` e o idioma. Marcação: um `<figure>` com um `<div>` de cabeça (o selo, a linha de
origem e o título como `<p>` em destaque, não como cabeçalho, para não entrar no esquema de títulos da página)
e um corpo com `<p>`, `<ul>` e a nota; a legenda é o `<figcaption>`. O estilo usa só os tokens do tema e a
escala `--fs-*`; nenhum `style=`. A linha do selo fica em fluxo de texto (blocos em linha), não em flex: num
flex o espaço entre o selo e a origem some do desenho, e o leitor de tela lia as duas como uma palavra só.

### `issue.ts`

Título e entradas da issue, em `pt` e `en`, copiados da saída da ferramenta para a mesma conferência do
terminal (ADR-3). O rótulo de cada entrada é o que a issue mostra (`INVÁLIDO`, `INVALID`). O texto é da
ferramenta: muda só se a conferência for refeita.

## Interfaces e URLs

| Destino                                                                         | Onde                                    |
| ------------------------------------------------------------------------------- | --------------------------------------- |
| `https://tlsvigil.ryanmorais.com.br/`                                           | o site (português); `/en/` em inglês    |
| O repositório-modelo do TLSVigil                                                | botão primário do topo e do fim (ADR-5) |
| O README da ferramenta no idioma da página (`README.pt-BR.md` ou o `README.md`) | botão secundário do fim                 |
| A listagem do GitHub Marketplace                                                | link no texto do passo do modelo        |
| Os outros dois sites                                                            | rodapé                                  |

O cookie de escolha, a CSP e o identificador de medição são os mesmos dos outros dois sites
([`003-medicao`](../003-medicao/design.md)); nada muda neles.

## ADRs

### ADR-1 — A lista dos produtos mora no tema, num só lugar

**Decisão.** `packages/tema/src/produtos.ts` lista os três sites (identificador, nome e endereço); o tipo do
produto do layout, o rodapé e os testes que percorrem os sites leem essa lista.
**Alternativas.** (a) Cada app passar ao rodapé a lista dos outros, como hoje passa um. (b) Repetir os três nomes
em cada teste e workflow.
**Porquê.** Com três sites, a alternativa (a) repete a mesma lista em três arquivos e deixa a ordem divergir; uma
lista só garante a mesma ordem nos três rodapés e faz um site novo entrar num lugar só.
**Trade-off.** Os workflows (YAML) não leem TypeScript e continuam com a matriz escrita; o teste do workflow
confere que ela bate com a lista.

### ADR-2 — Passos pelo repositório-modelo, comando no topo

**Decisão.** Os três passos são: criar o repositório a partir do modelo (**Use this template** → **Create a new
repository**, não como fork), listar os hosts e os domínios no `tlsvigil.toml` com um commit na `main`, e
acompanhar o repositório para receber a issue. O passo 2 cita as listas do `tlsvigil.toml` (`hosts` e `names`)
em `code` no próprio texto, sem bloco de código: o bloco dos passos é feito para um comando de uma linha. O
comando `pipx install tlsvigil` fica no bloco `#instalar` do topo, e um exemplo de `tlsvigil check` aparece no
terminal.
**Alternativas.** (a) Passos pelo comando, como nas outras páginas. (b) Os dois caminhos lado a lado.
**Porquê.** Decisão resolvida da spec (2026-11-28): o público cuida de alguns sites sem servidor, e o que
distingue a ferramenta é avisar sozinha; o comando continua a um clique, no topo.
**Trade-off.** Os rótulos dos botões do GitHub ficam em inglês também na página em português, como no README da
ferramenta.

### ADR-3 — O exemplo: defeitos reais, limites padrão

**Decisão.** O terminal e a issue vêm de uma conferência real com os limites padrão, contra `example.com`
(certificado e domínio) e dois hosts de teste do badssl.com, `expired` e `wrong.host`: duas linhas `OK` com os
dias que faltam, duas `INVÁLIDO` e "4 verificados: 2 precisam de atenção.", saída 1. O comando mostrado é
`tlsvigil check --lang pt-BR` (em inglês, `tlsvigil check`), que lê o `tlsvigil.toml` do passo 2.
**Alternativas.** (a) Limite de domínio de 400 dias para mostrar `VENCENDO`. (b) Incluir o `self-signed`. (c) O
comando com `--host` e `--domain` na linha, sem arquivo.
**Porquê.** Nenhum alvo de teste permitido vence dentro do limite padrão; forçar o limite faria "vence em 257
dias" aparecer como aviso, o que contradiz o texto da página. Os dois defeitos mostram o aviso na hora, e as
linhas `OK` mostram a contagem de dias. Sem o `self-signed`, a linha mais longa cabe no terminal do desktop. O
comando curto casa com o passo 2.
**Trade-off.** O exemplo não mostra um `VENCENDO`; a página o descreve no texto, com o limite padrão. Os dias das
linhas `OK` são os do dia da conferência e mudam quando ela é refeita.

### ADR-4 — A issue como texto, num bloco do site

**Decisão.** A seção do aviso mostra a issue num bloco `Issue.astro`, com o texto exato da ferramenta, em vez de
uma captura do GitHub (ver "Mockup aprovado").
**Alternativas.** (a) Captura da issue no GitHub, em oito imagens. (b) Sem seção, só o terminal.
**Porquê.** Texto real, nos dois temas e em qualquer largura, legível por leitor de tela e sem peso de imagem;
não depende de repositório de teste nem da interface do GitHub.
**Trade-off.** O visitante não vê a aparência exata do GitHub; a cabeça do bloco e a legenda dizem o que é.

### ADR-5 — O botão primário leva ao modelo

**Decisão.** O botão primário do topo e o do fim levam ao repositório-modelo; o botão secundário do fim leva ao
README da ferramenta no idioma da página. A repetição do primário no topo e no fim é a que o `verificar-dist`
aceita.
**Alternativas.** "Ver no GitHub" como primário, como nas outras páginas.
**Porquê.** O primeiro passo é usar o modelo; o botão principal faz o que a página pede ao visitante.
**Trade-off.** As três páginas deixam de ter o mesmo rótulo no botão primário; o rótulo é decidido na revisão do
texto.

### ADR-6 — O site fica fora do deploy até o texto ser aprovado

**Decisão.** O site entra no `lighthouse.yml` e no CI quando nasce, mas só entra na matriz do `deploy.yml` (e
ganha os limites de produção) na etapa da publicação, depois do texto aprovado nos dois idiomas.
**Alternativas.** Entrar no deploy junto com o app.
**Porquê.** Cada merge na `main` publica; o site nasce com texto em rascunho, que não pode ir ao ar (RF-13).
**Trade-off.** Um PR a mais, só com a publicação.

## Impacto no código existente

- **Os dois sites no ar:** o rodapé de cada um ganha o link do TLSVigil; nada mais muda na página. A troca de
  `outroProduto` por `produto` muda a chamada do `Rodape` nos dois `Vitrine.astro`.
- **Testes que listam os sites** (`hospedagem`, `marca`, `terminal`, `lighthouse-producao`, `workflow-deploy`)
  passam a cobrir três; cada um continua falhando se um dos três quebrar.
- **CI:** o build do workspace já constrói todo app; o job `qualidade` passa a construir três sites, com e sem
  medição, e fica mais longo.

## Riscos

- **Borda da Cloudflare no primeiro deploy:** o domínio próprio é criado pelo deploy, e o certificado pode
  levar minutos; a conferência no ar repete a leitura, como nos outros dois.
- **Permissão do deploy:** se a criação do domínio próprio pedir uma permissão que o ambiente `producao` ainda
  não dá, o primeiro deploy do site falha sem publicar nada, e os outros dois sites seguem no ar.
- **Hosts de teste:** o badssl.com pode estar fora do ar ou mudar um certificado; a conferência é refeita, e
  uma execução com erro de rede não entra na página.

## Estratégia de testes

- **`produtos.test.ts`:** `outrosProdutos` devolve os outros dois, na ordem da lista, sem o próprio, com o
  caminho do idioma; controle positivo: o próprio produto, se não for filtrado, aparece (vista falhando ao tirar
  o filtro). Os endereços batem com o `site` de cada `astro.config.mjs`.
- **Rodapé no HTML:** o `verificar-dist` ou um teste do repositório confere, no build de cada site, que o rodapé
  tem os links dos outros dois e não o do próprio; vista falhando ao trocar a lista.
- **Paridade** de `textos.ts` do site novo nas duas direções, como nos outros dois.
- **`issue.ts` e `terminais.ts`:** a issue e o terminal contam a mesma história (os mesmos hosts e estados), num
  teste que compara as duas fontes; vista falhando ao trocar um estado.
- **`terminal.test.ts`, `marca.test.ts`, `hospedagem.test.ts`:** passam a incluir o site novo (saída sem recorte e
  só as classes do `terminal.css`, traçado do logo igual no cabeçalho e no favicon, `wrangler.json`).
- **`workflow-deploy.test.ts` e `lighthouse-producao.test.ts`:** a matriz do deploy e os limites de produção
  ganham o site na etapa da publicação, e o teste confere que a matriz bate com `PRODUTOS`.
- Nenhum teste fala com a rede: a conferência real da ferramenta é manual e fica no `fatos.md`.

## Desvios

1. **RF-04, ADR-2:** o exemplo de `tlsvigil check` sem arquivo de configuração, que o RF-04 pede na instalação,
   entrou como um item de "O que ele confere" ("Também no terminal"), com `--host` e `--domain` em `code` no
   texto: o bloco do topo é feito para um comando de uma linha, e o comando completo passaria da largura do
   celular. O lugar do item é revisto com o texto, no bloco 4 da Etapa 2.
2. **RF-10:** a imagem social de rascunho recorta o terminal nas colunas do rótulo e do host, mais o resumo: o
   detalhe de cada linha não cabe na largura do terminal da imagem. O ladrilho do logo usa o acento do site
   (violeta), como o do MailVigil usa o dele. A imagem é refeita na Etapa 2.
3. **RF-15:** no formulário de bug, a opção "Os dois" virou "Mais de um", que continua certa com três sites.

## Notas de implementação

- **Etapa 1:** o site constrói e passa no `verificar-dist` com e sem medição, inclusive a regra 9 (o rodapé dele
  lista o WebVigil e o MailVigil). O `Issue.astro` decide a cor do rótulo pelo texto (`INVÁLIDO` e `INVALID` levam
  `--bad`), sem campo novo no modelo da issue. O logo tem 30 x 33 px no cabeçalho, porque o cadeado é mais alto
  que largo. O terminal mostra a saída real sem recorte e cabe inteiro a 1280 px; abaixo disso, rola para o lado.
