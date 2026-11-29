---
feature: Página do TLSVigil — site novo, em português e em inglês, com marca, hospedagem e publicação
status: em andamento
date: 2026-11-28
related: [002-tema, 003-medicao, 004-pagina-webvigil, 005-pagina-mailvigil, 006-hospedagem]
origin: conception
---

# 007 — Página do TLSVigil

## Contexto e problema

O [TLSVigil](https://github.com/ryanvmorais/tlsvigil) é um monitor de vencimento de certificado TLS e de
domínio, sem dependências em tempo de execução: uma ferramenta de linha de comando e uma GitHub Action que
avisam, antes que aconteça, que o certificado de um site ou o registro de um domínio está para vencer. A
versão **1.0.0** é a primeira estável, publicada no PyPI (Python 3.12 ou mais novo) e no GitHub Marketplace,
com contrato de estabilidade. O repositório ainda não tem site para ela.

Este repositório tem um site por ferramenta em `apps/<ferramenta>`, e os dois que existem passaram pelo mesmo
método: a [`004-pagina-webvigil`](../004-pagina-webvigil/requirements.md) e a
[`005-pagina-mailvigil`](../005-pagina-mailvigil/requirements.md) conferiram cada afirmação contra a versão
publicada, regeraram a saída e as capturas pela ferramenta e aprovaram o texto bloco a bloco, nos dois
idiomas; a [`006-hospedagem`](../006-hospedagem/requirements.md) os pôs no ar, cada um no seu subdomínio.
Esta spec faz o mesmo para o TLSVigil, desta vez **do zero**: a página, a marca, a hospedagem em
`tlsvigil.ryanmorais.com.br` e a publicação.

Uma leitura da ferramenta e do tema achou diferenças que impedem copiar a página do MailVigil como está:

- **Não há relatório HTML.** As duas páginas têm a seção "Relatório", com capturas do relatório em dois
  temas e duas larguras. O TLSVigil entrega o resultado no terminal (texto ou JSON) e numa issue do GitHub
  que ele abre, atualiza e fecha sozinho; Telegram e e-mail são canais opcionais. A seção precisa mostrar
  o que a ferramenta entrega de fato.
- **Há dois caminhos de uso.** O repositório-modelo com a Action confere a lista todo dia, nos minutos
  gratuitos do GitHub Actions, sem servidor; o comando `tlsvigil check` faz a mesma conferência na máquina
  de quem o roda. As outras duas páginas começam pelo `pipx install`.
- **O azul da marca é o acento do MailVigil.** As cores da marca do TLSVigil (`#2563eb` no claro, `#60a5fa`
  no escuro) são as mesmas de `--acc-mail` em `packages/tema/src/estilos/tokens.css`; com elas, as duas
  páginas ficariam iguais na cor.
- **O tema supõe dois produtos.** O layout aceita só `"webvigil" | "mailvigil"`, o rodapé tem um único link
  para "o outro produto", e os testes e os workflows listam os dois sites por nome.
- **Fatos novos para conferir:** as duas verificações (certificado e domínio), os limites de aviso, os
  códigos de saída, o que usa a rede (conexão TLS com cada host e consulta RDAP), os domínios de topo sem
  RDAP, o que ela não detecta (revogação, portas com STARTTLS) e as afirmações de contexto (o fim dos
  e-mails de aviso do Let's Encrypt, a redução da validade dos certificados).

## Objetivos

- **O site do TLSVigil no ar**, no próprio subdomínio, em português e em inglês, com o mesmo tema, as mesmas
  garantias de build e os mesmos cabeçalhos de segurança dos outros dois.
- **Cada afirmação factual tem fonte e confere** com a versão publicada da ferramenta, e o resultado fica
  registrado na spec.
- **Os passos funcionam na ordem em que aparecem**: quem segue o caminho do modelo chega à issue de aviso, e
  quem copia o comando chega à saída mostrada.
- **A página não promete mais do que a ferramenta entrega**: o que usa a rede, o que roda onde e o que a
  ferramenta não verifica estão ditos como limite factual, sem promessa.
- **Texto aprovado bloco a bloco**, em português e em inglês, pelo mantenedor; o inglês diz o mesmo e lê
  como inglês natural.
- **Os três sites se reconhecem e se distinguem**: cada um tem cor e logo próprios, e o rodapé de cada um
  leva aos outros dois.
- **Nada regride** nos dois sites que já estão no ar: paridade de idiomas, ausência de inline, CSP,
  acessibilidade, desempenho e o portão de qualidade.

## Não-objetivos

- Verificação hospedada: a página é estática e não confere certificado nem domínio do visitante; não há
  formulário, chamada de rede para alvo dele nem instância do TLSVigil rodando pelo site.
- Tabela comparativa com outras ferramentas, como nas outras duas páginas.
- Mudar a ferramenta, o repositório-modelo ou a documentação deles: se a conferência achar erro lá, o assunto
  é do repositório da ferramenta.
- Redesenhar o tema além do que um terceiro produto exige (o tipo do produto, o acento, o rodapé). A
  estrutura que a 004 fechou (menu do celular, escala tipográfica, bloco do comando, banner sem reserva de
  rolagem) é herdada.
- Mudar a medição ou o banner de consentimento: ficam como na [`003-medicao`](../003-medicao/requirements.md).
- Mudar o texto ou as imagens das páginas do WebVigil e do MailVigil, salvo o rodapé (RF-11).

## Personas

- Como **dono de site, pequena empresa ou freelancer que cuida de alguns sites**, quero saber, em poucos
  segundos, que o TLSVigil me avisa antes de o certificado ou o domínio vencer, sem servidor e sem custo, e o
  que preciso fazer para começar.
- Como **desenvolvedor que já tem CI e scripts**, quero o comando, as flags, a saída em JSON e o código de
  saída, para encaixar a conferência no que já roda.
- Como **visitante que lê em inglês**, quero a mesma informação de quem lê em português, em texto que não
  pareça traduzido.
- Como **visitante que copia um comando ou segue um link**, quero que funcione como está e me leve ao que o
  rótulo promete.
- Como **visitante de celular, teclado ou leitor de tela**, quero a mesma página sem cortes, sobreposições
  nem armadilhas.
- Como **mantenedor**, quero aprovar cada trecho de texto e cada decisão de interface, e saber que cada
  afirmação foi conferida, para publicar a página sem medo de desmentido.

## Requisitos funcionais

### RF-01 — Site novo no workspace, bilíngue

- **Given** o workspace com um site por ferramenta
  **When** o site do TLSVigil é criado
  **Then** existe `apps/tlsvigil`, com a página em português em `/`, a em inglês em `/en/` e uma 404 em cada
  idioma, montadas com os blocos e o layout do tema, sem framework de interface, Tailwind nem biblioteca de
  i18n.
- **Given** as duas versões da página
  **When** o HTML é gerado
  **Then** cada uma aponta a outra com link real e `hreflang`, o `x-default` aponta para `/en/`, e não há
  redirecionamento automático pelo idioma do navegador.
- **Given** o `build` do site
  **When** ele roda
  **Then** passa pelas mesmas guardas dos outros dois: CSS em arquivo, nenhum script inline e o
  `verificar-dist` com todas as regras.

### RF-02 — Afirmações factuais conferidas contra a ferramenta

- **Given** o texto da página e a saída do terminal mostrada
  **When** o conteúdo é escrito
  **Then** existe um inventário das afirmações factuais sobre a ferramenta (pré-requisito de Python,
  instalação, comandos e flags, as duas verificações, os limites de aviso padrão, os estados e os códigos de
  saída, os canais de aviso, o que usa a rede, o tratamento dos segredos, o contrato de estabilidade, o que
  ela não faz), cada uma com a fonte consultada e o resultado: confere, corrigida ou removida.
- **Given** uma afirmação de contexto que não é da ferramenta (por exemplo, sobre autoridades certificadoras
  ou a validade dos certificados)
  **When** ela aparece na página
  **Then** tem fonte pública registrada no inventário, ou sai da página.
- **Given** a versão publicada da ferramenta no momento da conferência
  **When** o inventário é registrado
  **Then** ele traz a versão consultada, e o registro fica num arquivo de apoio da spec (`fatos.md`).

### RF-03 — O que usa a rede, onde roda e o que não cobre, dito como é

- **Given** o topo, os passos e os grupos de "O que ele faz"
  **When** a página descreve o funcionamento
  **Then** diz uma coisa só, sem contradição: a conferência roda no repositório do visitante (ou na máquina
  dele, pelo comando), abre uma conexão TLS com cada host da lista e consulta o registro público do domínio;
  nada passa por um servidor do projeto.
- **Given** o resultado da conferência
  **When** a página o descreve
  **Then** diz o que ele mede (dias até vencer, falha na verificação do certificado), quando um nome entra no
  aviso e o que significa cada estado; nada sugere que a ferramenta monitora se o site está no ar.
- **Given** os limites da ferramenta (domínios de topo sem registro consultável, revogação, portas com
  STARTTLS, só o que a internet pública enxerga, agendamento do GitHub Actions sem hora garantida)
  **When** a página os cita
  **Then** os diz como limite factual, sem promessa de que virão.

### RF-04 — Passos pelo repositório-modelo, comando na instalação

- **Given** a seção "Como funciona"
  **When** a página é montada
  **Then** os passos seguem o caminho do repositório-modelo com a Action: criar o repositório a partir do
  modelo, listar os hosts e os domínios no `tlsvigil.toml` e receber o aviso na issue; o que cada passo usa
  foi apresentado antes ou está dito no próprio passo.
- **Given** a seção de instalação
  **When** a página é montada
  **Then** mostra o comando (`pipx install tlsvigil`, com o `uv` como alternativa, e o pré-requisito de
  Python) e um exemplo de `tlsvigil check` que roda sem arquivo de configuração.
- **Given** os comandos copiáveis e as ações dos passos
  **When** são executados em ordem, na versão consultada
  **Then** funcionam: o pacote existe com esse nome, cada flag existe, o modelo existe no endereço do botão,
  e o passo que fala do resultado diz que o código de saída muda quando algo pede atenção.
- **Given** o workflow que o modelo traz
  **When** a página fala dele
  **Then** não transcreve o arquivo nem fixa versão ou SHA da Action no texto: quem mantém o workflow
  atualizado é o modelo.
- **Given** cada comando copiável
  **When** o botão de copiar é usado
  **Then** coloca na área de transferência exatamente o que está visível; sem `navigator.clipboard` ou sem
  JavaScript, o bloco continua com boa aparência e seleciona o comando com um clique ou toque, como na 004.

### RF-05 — O resultado que a ferramenta entrega, mostrado como é

- **Given** a seção que, nas outras páginas, mostra o relatório HTML
  **When** a página do TLSVigil é montada
  **Then** a seção mostra o que a ferramenta entrega de fato (a issue de aviso, o resumo da execução no
  GitHub Actions ou a saída do terminal), na forma decidida no `design.md`, com o item do menu nomeado pelo
  que ela mostra.
- **Given** cada imagem da seção
  **When** ela é produzida
  **Then** vem de uma execução real da versão consultada contra alvos de exemplo (domínios reservados para
  documentação e hosts de teste públicos feitos para isso, nunca o site de um terceiro), em cada idioma da
  página, sem dado pessoal, conta, token ou endereço privado visível.
- **Given** a imagem e o terminal da página
  **When** são comparados
  **Then** contam a mesma história (os mesmos nomes, estados e dias), e o texto alternativo e a legenda
  batem com o que a imagem mostra.
- **Given** uma imagem da seção
  **When** é aberta de 360 a 1280 px, nos dois temas
  **Then** o texto dela chega ao leitor com cerca de 14 px ou mais, o recorte não corta um bloco no meio e,
  se o tema da imagem não acompanha o da página, isso é decisão registrada no design.

### RF-06 — Saída do terminal real

- **Given** o comando mostrado no terminal da página
  **When** ele é executado na versão consultada, contra os mesmos alvos de exemplo, num terminal UTF-8
  **Then** a saída mostrada é a que a ferramenta produz, em português na página em português
  (`--lang pt-BR`) e em inglês na página em inglês, com os acentos e o alinhamento das colunas.
- **Given** a saída no celular
  **When** a página é aberta em 360 a 430 px
  **Then** segue como a ferramenta a emite e o bloco rola para o lado com a pista que o tema já traz, sem
  recorte de linha.
- **Given** qualquer número na página
  **When** a origem dele é perguntada
  **Then** vem da saída real da ferramenta ou de uma fonte registrada no `fatos.md`; a página não traz
  contagem de usuários, versão fixa nem depoimento.

### RF-07 — Texto em português aprovado e consistente

- **Given** cada bloco de texto da página (título e descrição, topo, passos, a seção do resultado, os grupos
  de "O que ele faz", instalação, limites e chamada final)
  **When** o mantenedor o revisa
  **Then** o bloco fica aprovado, ou é reescrito e aprovado, antes de a página ir ao ar.
- **Given** os termos técnicos da página
  **When** o texto é revisado
  **Then** cada conceito tem um único nome em toda a página, a regra de quais termos ficam em inglês é uma só
  e coerente com a das outras duas páginas, e os estados que a saída mostra aparecem no texto como a
  ferramenta os emite no idioma da página.
- **Given** um texto de qualquer bloco
  **When** ele aparece na página
  **Then** é claro para quem cuida de um site mas nunca ouviu falar de RDAP ou de cadeia de certificado, sem
  promessa ("em breve", "nesta versão", "planejado") e sem comparação não demonstrada.

### RF-08 — Texto em inglês equivalente

- **Given** o texto aprovado em português
  **When** o texto em inglês é revisado
  **Then** diz o mesmo, nada a mais e nada a menos, e foi aprovado pelo mantenedor como inglês natural.
- **Given** os dois dicionários do site
  **When** o teste de paridade roda
  **Then** `pt` e `en` têm as mesmas chaves, nas duas direções, inclusive a quantidade de itens de cada
  lista.
- **Given** um destino que só existe em inglês
  **When** a página em português aponta para ele
  **Then** isso é dito no rótulo ou no texto ao lado.

### RF-09 — Botões, links e menu com função e destino certos

- **Given** cada botão e link da página (menu, topo, passos, chamada final, rodapé)
  **When** o inventário de ações é feito
  **Then** cada um tem uma função distinta, nenhum repete outro da mesma tela sem motivo (salvo a repetição
  aceita de "Ver no GitHub" no topo e no fim, como na 004), e o rótulo diz o que acontece ao ativá-lo.
- **Given** o menu do cabeçalho no desktop e o painel do celular
  **When** a página é montada
  **Then** listam as seções na ordem da página, e cada item leva à seção certa, visível abaixo do cabeçalho.
- **Given** um link para fora (o repositório, o modelo, o PyPI, o Marketplace, a documentação, os outros
  produtos)
  **When** ele é aberto
  **Then** chega ao destino que o rótulo promete e, quando o destino existe no idioma da página, abre nesse
  idioma.

### RF-10 — Identidade própria: cor, logo e imagens

- **Given** o acento do TLSVigil nos dois temas
  **When** é comparado com os do WebVigil e do MailVigil
  **Then** as três páginas se distinguem pela cor, e o acento cumpre 4,5:1 contra o fundo onde há texto e
  contra o texto sobre ele, nos dois temas; a cor escolhida e a relação com a marca da ferramenta ficam no
  `design.md`.
- **Given** o cabeçalho e as imagens de marca do site
  **When** o build é gerado
  **Then** o logo do cabeçalho é o da ferramenta (o cadeado com o olho), o `favicon.svg` usa o mesmo traçado,
  há `apple-touch-icon.png` de 180 px e uma imagem social por idioma (1280 x 640), citada pela página como
  `og:image`.
- **Given** a imagem social
  **When** ela é montada
  **Then** repete o título da página e um recorte do terminal real, no idioma dela.

### RF-11 — O rodapé de cada site leva aos outros dois

- **Given** o rodapé do tema
  **When** qualquer dos três sites é montado
  **Then** lista os outros dois produtos, com o nome e o destino de cada um no idioma da página, na mesma
  ordem nos três sites; o resto do rodapé (nome, licença, item extra, política, seletor de idioma) fica como
  está.
- **Given** a mudança do rodapé
  **When** as páginas do WebVigil e do MailVigil são abertas, nos dois idiomas e nos dois temas, de 360 a
  1280 px
  **Then** só o rodapé mudou, e ele não quebra, corta nem estoura.

### RF-12 — Metadados da página

- **Given** o título e a descrição de cada idioma
  **When** são conferidos
  **Then** refletem o texto aprovado, o título tem até 60 caracteres e a descrição até 160, e o
  `canonical`, os `alternate` e os `og:*` apontam o endereço do site; a 404 tem `noindex` e não os emite.

### RF-13 — Hospedagem e publicação

- **Given** o site construído
  **When** ele é publicado
  **Then** fica em `tlsvigil.ryanmorais.com.br`, pelo mesmo caminho dos outros dois: o workflow de deploy
  depois do CI verde na `main`, no ambiente `producao`, sem endereço `workers.dev` nem pré-visualização.
- **Given** o `build`
  **When** ele gera a hospedagem
  **Then** o `_headers` (com a CSP do build), o `robots.txt`, o `sitemap.xml`, a 404 de cada idioma e o
  `.well-known/security.txt` (com `Expires`) saem como nos outros dois sites, gerados e nunca escritos à mão,
  salvo o `security.txt`.
- **Given** o site no ar
  **When** o deploy termina
  **Then** a conferência compara o domínio com o build (corpo, cabeçalhos, 404, descoberta) e o Lighthouse de
  produção mede as duas páginas, como nos outros dois.
- **Given** um texto ainda não aprovado (RF-07, RF-08)
  **When** uma mudança chega à `main`
  **Then** o site do TLSVigil não está na matriz do deploy: ele só entra depois do texto aprovado nos dois
  idiomas.

### RF-14 — Medição e consentimento como nos outros sites

- **Given** o identificador de medição do ambiente
  **When** o site é construído com e sem ele
  **Then** se comporta como os outros dois: sem identificador, sem banner nem `gtag.js`; com ele, o banner e o
  Consent Mode da 003, dentro da CSP.
- **Given** a escolha feita pelo visitante em outro site da família
  **When** ele abre o site do TLSVigil
  **Then** a escolha vale, porque o cookie de escolha é o mesmo, no domínio do site principal.

### RF-15 — O repositório apresenta o terceiro site

- **Given** a documentação do repositório
  **When** o site entra no ar
  **Then** os READMEs (nos dois idiomas), o `CLAUDE.md`, o `docs/stack.md`, a descrição do `package.json` e o
  `specs/README.md` citam o site do TLSVigil onde citam os outros dois, e a capa dos READMEs mostra os três
  sites.
- **Given** o formulário de bug do repositório
  **When** alguém abre uma issue
  **Then** o TLSVigil está entre os sites que se pode escolher.

## Requisitos não-funcionais

### RNF-01 — Invariantes preservados

- **Given** as mudanças desta spec
  **When** o portão de qualidade e o build rodam
  **Then** passam `pnpm format:check`, `pnpm lint`, `pnpm typecheck`, `pnpm test` e `pnpm build`, e o
  `verificar-dist` confirma os três sites sem script inline, sem `style=` e dentro da CSP, com e sem
  medição.

### RNF-02 — Layout e acessibilidade

- **Given** a página do TLSVigil e os rodapés alterados
  **When** são abertos de 360 a 1280 px, nos dois temas e nos dois idiomas
  **Then** nada quebra, corta ou estoura, a verificação com axe-core não acusa violação, o contraste cumpre
  4,5:1, os alvos de toque e de clique têm tamanho adequado, e os limites do Lighthouse CI valem para o site
  novo em celular e em desktop.
- **Given** a página lida por um leitor de tela
  **When** o visitante percorre as seções, o menu e o banner
  **Then** a ordem e os rótulos são compreensíveis, e toda imagem tem texto alternativo fiel ao que mostra.

### RNF-03 — Sem lacuna nem plano na página

- **Given** o texto dos limites e de qualquer bloco
  **When** ele descreve algo que a ferramenta não faz
  **Then** o diz como limite factual, sem promessa de que virá, sem roteiro e sem citar lacuna interna.

### RNF-04 — Desempenho

- **Given** a página e as imagens do site
  **When** a página é medida
  **Then** fica dentro dos limites do Lighthouse CI do projeto, com as imagens dimensionadas e no formato
  adequado a cada largura.

### RNF-05 — Os dois sites no ar não regridem

- **Given** uma mudança no tema (o tipo do produto, o acento, o rodapé)
  **When** ela entra
  **Then** as páginas do WebVigil e do MailVigil continuam corretas nos dois idiomas e nos dois temas, e os
  testes que listam os sites passam a cobrir os três sem perder a cobertura dos dois.

### RNF-06 — Spec impessoal

- **Given** os arquivos desta spec
  **When** o teste de impessoalidade roda
  **Then** passam: sem o nome do mantenedor, sem link para repositório ou artefato privado, sem caminho de
  máquina pessoal e sem passo a passo de painel ou de conta.

## Dependências externas

- **O repositório do TLSVigil é a fonte da verdade** dos fatos: o `README` (nos dois idiomas), o
  `docs/stability.md`, o próprio comando e a Action. A conferência usa a versão publicada mais recente no
  momento em que ela é feita.
- **O repositório-modelo do TLSVigil**, destino do primeiro passo e de onde sai a execução real para as
  imagens da seção do resultado (RF-05).
- **O PyPI e o GitHub Marketplace**, destinos dos links de instalação.
- **A marca da ferramenta** (logo e cores), que o site usa no cabeçalho, no favicon e nas imagens sociais.
- **A conta da hospedagem e o ambiente `producao` do repositório**, os mesmos dos outros dois sites
  ([`006-hospedagem`](../006-hospedagem/requirements.md)); o site novo cria o próprio domínio no primeiro
  deploy.

## Perguntas em aberto

Nenhuma. As duas perguntas abertas na escrita destes requisitos (o que a seção do resultado mostra e a cor de
acento) foram fechadas no `design.md`, com o mockup; ver as duas últimas decisões abaixo.

## Decisões resolvidas

- **Escopo (2026-11-28):** diferente da 004 e da 005, que revisaram páginas existentes, esta spec cobre o
  site inteiro (página, marca, hospedagem, publicação e documentação do repositório), porque o site não
  existe e cada parte depende da anterior.
- **Caminho dos passos (2026-11-28):** os passos seguem o repositório-modelo com a Action, e o comando fica
  na seção de instalação. Motivo: o público é quem cuida de alguns sites sem servidor, e o que distingue a
  ferramenta é avisar sozinha, todo dia, sem nada instalado; quem prefere o comando o acha na instalação.
- **Base (2026-11-28):** a 007 parte da 004 e da 005: o tema, a estrutura, a escala, a verificação mecânica
  e o método (inventário de fatos com a versão consultada, saída real, texto aprovado bloco a bloco em
  português e depois em inglês) são herdados; o trabalho novo é o conteúdo do TLSVigil, a seção do
  resultado, a cor e o rodapé com três produtos.
- **Versão de partida (2026-11-28):** a 1.0.0, primeira versão com contrato de estabilidade, para que os
  comandos e os estados citados pela página não mudem numa versão menor.
- **Seção do resultado (2026-11-28):** a issue que a ferramenta abre, escrita como texto da página e não como
  captura do GitHub (RF-05; motivo no ADR-4 do `design.md`).
- **Cor de acento (2026-11-28):** violeta, distinta dos outros dois sites e das cores de estado (RF-10; valores
  e contraste no `design.md`, "Mockup aprovado").

## Testes

- Os testes existentes passam a cobrir o site novo onde listam os sites: hospedagem (`wrangler.json`), marca
  (traçado do logo igual no cabeçalho e no favicon, dimensões das imagens), terminal (saída sem recorte no
  celular, só as tags e cores do `terminal.css`), limites do Lighthouse de produção iguais aos do build e as
  regras do workflow de deploy.
- A paridade de `textos.ts` nos dois sentidos e o teste de que o `security.txt` tem `Expires` futuro valem
  para o site novo.
- Teste novo, onde a regra é mecânica: o rodapé de cada site lista os outros dois produtos e não lista o
  próprio (RF-11), com controle positivo.
- A conferência de fatos (RF-02, RF-03 e RF-04) é manual e fica registrada em `fatos.md`, com a versão da
  ferramenta consultada.
- O resultado real do portão de qualidade, da verificação em navegador (larguras, temas e idiomas), do
  axe-core e do Lighthouse fica registrado no fim de cada etapa do `tasks.md`.
