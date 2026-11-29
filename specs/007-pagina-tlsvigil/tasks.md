---
feature: Página do TLSVigil — site novo, em português e em inglês, com marca, hospedagem e publicação
status: concluído
date: 2026-11-28
related: [002-tema, 003-medicao, 004-pagina-webvigil, 005-pagina-mailvigil, 006-hospedagem]
origin: conception
---

# 007 — Página do TLSVigil — Tasks

Uma branch e um PR por etapa, cada um com o portão de qualidade verde. Em toda etapa o portão é
`pnpm format:check`, `pnpm lint`, `pnpm typecheck`, `pnpm test` e `pnpm build`, e o resultado real fica anotado
na última tarefa. Os documentos desta spec (`requirements.md`, `fatos.md`, `design.md` e este arquivo) entram
num PR próprio, antes da Etapa 0.

A conferência em navegador usa o build servido (`pnpm --filter <site> build` e `preview`), no computador e num
celular real; com `PUBLIC_GA_MEASUREMENT_ID=G-TESTE12345` o build sai com o banner, sem a variável sai sem ele,
e as duas formas são conferidas onde a etapa toca o rodapé ou o banner. Todo teste novo ou mudado é visto
falhando uma vez (a linha que ele guarda é sabotada, o vermelho é conferido e a sabotagem é desfeita), e o PR
diz o que foi sabotado. A ordem segue o design ("Visão geral"): o tema primeiro, porque mexe nos dois sites no
ar; o site fora do deploy; os textos; a publicação; a verificação final.

## Etapa 0 — Tema para três produtos

- [x] `packages/tema/src/produtos.ts` e `produtos.test.ts`: `PRODUTOS` (identificador, nome e endereço dos três
      sites, nesta ordem) e `outrosProdutos(produto, idioma)`, com o caminho do idioma pelo `caminhoNoIdioma`;
      teste da ordem, da exclusão do próprio (vista falhando sem o filtro) e dos dois idiomas. — RF-11, ADR-1
- [x] `test/`: um teste confere que o endereço de cada item de `PRODUTOS` é o `site` do `astro.config.mjs` do app
      de mesmo nome (o do TLSVigil entra na Etapa 1). — RF-11, ADR-1
- [x] `packages/tema/src/layouts/Pagina.astro`: o tipo de `produto` passa a ser o `Produto` de `produtos.ts`. —
      RF-01, ADR-1
- [x] `packages/tema/src/estilos/tokens.css`: `--acc-tls`, `--on-acc-tls` e `--link-tls` nos dois esquemas, com os
      valores do design, e o bloco `:root[data-produto="tlsvigil"]`; o comentário da seção 3 passa a falar dos
      três produtos. — RF-10
- [x] `packages/tema/src/componentes/Rodape.astro`: recebe `produto` no lugar de `outroProduto` e escreve um link
      por item de `outrosProdutos`, antes do `slot`. — RF-11
- [x] `apps/webvigil` e `apps/mailvigil`, `Vitrine.astro` e `Erro404.astro` (onde chamam o rodapé): passam
      `produto`; a constante `OUTRO_PRODUTO` sai. — RF-11, RNF-05
- [x] Teste do rodapé no HTML gerado: em cada site, o rodapé tem os links dos outros produtos de `PRODUTOS` e não
      o do próprio, nas duas versões de idioma; vista falhando com a lista trocada. — RF-11
- [x] Conferir em Chrome, a 360, 390 e 1280 px, claro e escuro, nos dois idiomas, com e sem medição, as páginas
      do WebVigil e do MailVigil: só o rodapé mudou, e ele não quebra nem estoura; o link do TLSVigil aponta para o
      endereço do site (que ainda não está no ar). — RF-11, RNF-02, RNF-05
- [x] Portão de qualidade e `verificar-dist` nos dois sites, com e sem medição. — RNF-01 — Resultado: verde
      (Prettier, ESLint, typecheck, 546 testes, os dois builds com e sem medição). O teste do rodapé no HTML é a
      regra 9 do `verificar-dist`. No Chrome, de 360 a 1280 px, claro e escuro, nos dois idiomas e na 404: só o
      rodapé mudou, nada estoura e os links têm 44 px; em português, perto de 390 px, o rodapé passa de duas para
      três linhas, por decisão de projeto (ver "Rodapé" no design).

## Etapa 1 — O site, fora do deploy

- [x] `apps/tlsvigil/`: `package.json`, `astro.config.mjs` (`site` em `https://tlsvigil.ryanmorais.com.br`,
      `build.inlineStylesheets: "never"`, o `vite.envDir` da raiz e o `verificar-dist` no `build`), `tsconfig.json`
      e `wrangler.json` (domínio próprio, `dist/` como ativos, página 404, sem `workers.dev` nem pré-visualização),
      no formato dos outros dois. — RF-01, RF-13
- [x] Conferência real da ferramenta (ADR-3): a 1.0.0 do PyPI, de forma efêmera, com os limites padrão, contra
      `example.com` (certificado e domínio), `expired.badssl.com` e `wrong.host.badssl.com`, em `pt-BR` e em
      inglês; a saída do terminal e a issue (título e corpo, pelas funções da ferramenta que os montam) anotadas
      no `fatos.md`. Uma execução com erro de rede é refeita, não usada. — RF-02, RF-05, RF-06, ADR-3
- [x] `apps/tlsvigil/src/terminais.ts`: a saída real de cada idioma como HTML, com as classes e tags do
      `terminal.css`. — RF-06, ADR-3
- [x] `apps/tlsvigil/src/issue.ts` e um teste que confere que a issue e o terminal contam a mesma história (os
      mesmos hosts e estados), visto falhando com um estado trocado. — RF-05, ADR-4
- [x] `apps/tlsvigil/src/componentes/Issue.astro`: o bloco da issue do design, só com tokens e a escala `--fs-*`,
      sem `style=`. — RF-05, ADR-4
- [x] `apps/tlsvigil/src/componentes/Logo.astro`: o cadeado com o olho, em `currentColor`, com o traçado do logo
      da ferramenta. — RF-10
- [x] `apps/tlsvigil/src/textos.ts` e `textos.test.ts`: os dicionários `pt` e `en` com a estrutura da página e
      texto de rascunho tirado do `fatos.md` (revisto na Etapa 2); a paridade nas duas direções. — RF-07, RF-08
- [x] `apps/tlsvigil/src/componentes/Vitrine.astro` e `Erro404.astro`, e `src/pages/` (`index` e `404` em
      português e em `en/`): a estrutura do design, o menu com as quatro seções, os botões e destinos do ADR-5 e o
      link do Marketplace no passo do modelo. — RF-01, RF-04, RF-09, ADR-2, ADR-5
- [x] `apps/tlsvigil/public/`: `favicon.svg` (o traçado do logo, no acento, com a variante escura),
      `apple-touch-icon.png` (180 px), `social-pt.png` e `social-en.png` (1280 x 640, com o título de rascunho e
      um recorte do terminal, refeitas na Etapa 2) e `.well-known/security.txt` com `Expires`. — RF-10, RF-13
- [x] `.github/lighthouse/tlsvigil-mobile.json` e `tlsvigil-desktop.json` (os mesmos limites dos outros dois;
      `collect.url` só com `/index.html` e `/en/index.html`) e o site na matriz do `lighthouse.yml`. — RNF-02, RNF-04
- [x] `test/`: o site novo em `hospedagem.test.ts`, `marca.test.ts` e `terminal.test.ts` (as listas vindas de
      `PRODUTOS` onde couber) e o endereço do TLSVigil no teste de endereços da Etapa 0; o teste do
      `security.txt` cobre o site novo. — RF-10, RF-13, RNF-05
- [x] `.github/ISSUE_TEMPLATE/bug_report.yml`: o TLSVigil entre os sites. — RF-15
- [x] Conferir em Chrome, a 360, 390, 430, 768 e 1280 px, claro e escuro, nos dois idiomas: nada corta nem
      estoura, o terminal rola para o lado no celular sem recorte de linha, os hosts da issue não quebram no meio, e
      o selo e o rótulo do estado cumprem 4,5:1. — RF-05, RF-06, RNF-02 — Resultado: nos 20 casos, nada estoura,
      o terminal rola no celular e no tablet e cabe a 1280 px, a caixa da saída cobre a linha mais larga, nenhum host
      nem rótulo da issue quebra e o axe-core não acusa violação (contraste incluso).
- [x] Portão de qualidade, `verificar-dist` com e sem medição nos três sites e Lighthouse nos seis perfis. —
      Resultado: verde (Prettier, ESLint, typecheck, 573 testes, os três builds com e sem medição, `verificar-dist`
      sem problemas). Lighthouse dos dois perfis novos, com o banner aberto: 1,0 em desempenho, acessibilidade, boas
      práticas e SEO, nas duas páginas, no celular e no desktop; os quatro perfis dos outros sites não mudaram nesta
      etapa e rodam no CI do PR. Vistos falhando: a issue com um rótulo trocado (`issue.test.ts`); o traçado do
      favicon, o nome e a rota do `wrangler.json`, o `Canonical` e o `Expires` do `security.txt`, o endereço do
      `astro.config.mjs` e uma classe de cor fora do `terminal.css`, cada um no TLSVigil.

## Etapa 2 — Textos

- [x] Regra de termos proposta e aprovada no primeiro bloco: o que fica em inglês (issue, Action, workflow,
      os rótulos dos botões do GitHub), os estados no idioma da página como a ferramenta os emite, e um nome por
      conceito, coerente com as outras duas páginas. — RF-07 — Resultado: ficam em inglês os termos do GitHub sem
      tradução natural (issue, workflow, GitHub Actions, Action, commit, fork, token) e, em negrito, os botões que o
      visitante precisa achar (**Use this template**, **Create a new repository**, **Watch** → **All Activity**); a
      imitação da issue fala o idioma da página (o selo "Aberta"). Um nome por conceito: conferência (o trabalho da
      ferramenta), execução (cada vez que o workflow roda), verificação (só a do certificado), aviso (o que chega ao
      visitante), pede atenção (a condição), vencer e vencimento, host e domínio.
- [x] Revisão em português, bloco a bloco, com o resultado registrado aqui; o mantenedor corrige e aprova cada
      bloco. — RF-03, RF-07, RF-09
  - [x] Bloco 1: título e descrição da página, topo e linha fina. — RF-07, RF-12 — Resultado: título da aba com
        "vencimento"; o título do topo sem a leitura dupla ("antes que seus visitantes percebam"); o apoio diz o que
        o visitante deixa de fazer ("sem servidor para manter e sem token para criar").
  - [x] Bloco 2: os três passos do modelo e o terminal. — RF-04, RF-07 — Resultado: o passo 3 corrigido para
        **Watch** → **All Activity** (a opção padrão não avisa da issue) e "público ou privado" no passo 1, os dois
        acrescentados ao `fatos.md`; o terminal diz que os hosts de teste são feitos para falhar.
  - [x] Bloco 3: a seção do aviso (título, abertura, cabeça do bloco e legenda). — RF-05, RF-07 — Resultado: a
        legenda diz "abriria" (nada foi enviado ao GitHub); a abertura explica o `GITHUB_TOKEN` e que um host sem
        resposta só vira aviso na segunda execução seguida; Telegram e e-mail ganharam o quadro `Aviso` abaixo da
        issue (adendo no `design.md`), sem o calendário dos lembretes, que pode mudar numa versão menor.
  - [x] Bloco 4: "O que ele faz" (o que ele confere e em que se pode confiar), com os fatos de contexto do
        `fatos.md`. — RF-02, RF-03, RF-07 — Resultado: os fatos de contexto (o fim dos e-mails de vencimento do
        Let's Encrypt e a validade de 47 dias) ficaram fora da página por decisão do mantenedor, para o texto não
        envelhecer; a introdução diz o problema sem data. O segundo grupo virou "O que ele garante", o mesmo título
        do MailVigil, com títulos de item no mesmo tom ("Só observa", "Seus segredos ficam protegidos",
        "Atualizações sem surpresa").
  - [x] Bloco 5: limites (como limite factual, sem promessa), chamada final e rótulos dos botões e do menu. — RF-03, RF-07, RF-09, RNF-03 — Resultado: cada limite dito pelo que significa (certificado revogado, servidores de
        e-mail com STARTTLS, domínios cujo final não oferece RDAP) e "só alcança o que está aberto na internet"
        restrito ao GitHub Actions; chamada final, botões e menu sem mudança.
- [x] Revisão em inglês, depois do português aprovado: diz o mesmo, nada a mais e nada a menos, em inglês
      natural; destino só em inglês avisado na página em português; o mantenedor aprova bloco a bloco. — RF-08 —
      Resultado: aprovada nos cinco blocos; a revisão trouxe de volta ao português "fica fora dessa garantia".
- [x] `apps/tlsvigil/src/textos.ts`: os textos aprovados; título até 60 caracteres e descrição até 160; a
      paridade passa. — RF-07, RF-08, RF-12 — Resultado: títulos com 58 (pt) e 50 (en) caracteres, descrições com
      142 e 154.
- [x] `apps/tlsvigil/public/social-pt.png` e `social-en.png` refeitas com o título aprovado. — RF-10 —
      Resultado: refeitas, e com elas as dos outros dois sites, num fundo claro comum (`#f8fafc`, o fundo claro dos
      sites), escolhido num mockup entre três fundos: o escuro anterior apagava o ícone preto do WebVigil (1,1:1) e
      deixava o violeta abaixo de 3:1; no claro, os quatro ícones previstos (preto, azul, violeta e verde) passam de
      4,5:1.
- [x] Conferir as quebras de linha nos dois idiomas, de 360 a 1280 px: sem palavra solta nem corte feio. — RNF-02
      — Resultado: nos 20 casos (dois idiomas, claro e escuro, cinco larguras), nada estoura e o axe-core não acusa
      violação. As palavras soltas dos títulos (topo e dois passos) saíram com espaço não separável, e "e-mail" usa
      o hífen não separável; ligar três palavras no título do topo estourava a 360 px. Fica uma, de propósito:
      "execução:" no corpo da issue a 360 px, que é o texto exato da ferramenta.
- [x] Portão de qualidade. — RNF-01 — Resultado: verde (Prettier, ESLint, typecheck, 573 testes, os três builds
      sem medição e o do TLSVigil com medição, `verificar-dist` sem problemas).

## Etapa 3 — Publicação

- [x] `.github/workflows/deploy.yml`: o TLSVigil na matriz; `test/workflow-deploy.test.ts` confere que a matriz
      bate com `PRODUTOS`, vista falhando sem o site. — RF-13, ADR-6
- [x] `.github/lighthouse/producao-tlsvigil-mobile.json` e `-desktop.json`, com as duas páginas do domínio, e
      `test/lighthouse-producao.test.ts` com o site novo. — RF-13, RNF-02
- [x] Depois do merge, o deploy do TLSVigil verde: o domínio próprio criado, a conferência no ar (corpo,
      cabeçalhos, 404, `robots.txt`, `sitemap.xml`, `security.txt`) e o Lighthouse de produção aprovados; o
      endereço `workers.dev` não responde. — RF-13
- [x] Portão de qualidade. — RNF-01 — Resultado: verde (Prettier, ESLint, typecheck, 588 testes, build
      dos três sites).

## Etapa 4 — Verificação final e fechamento

- [x] Inventário final em Chrome real, a 360, 390, 430, 768 e 1280 px, claro e escuro, nos dois idiomas, com e
      sem JavaScript, no domínio no ar e no build: texto, fatos, links, botões, terminal, issue e rodapé dos três
      sites; cada achado corrigido, descartado com motivo ou levado ao mantenedor. — RF-01, RF-09, RF-11 —
      Resultado: no domínio no ar, as 20 combinações do TLSVigil sem elemento fora da tela (o terminal rola dentro
      da própria caixa); os 20 links das seis páginas respondem 200; o rodapé de cada site lista os outros dois no
      idioma da página; sem JavaScript, a página fica inteira, sem banner e sem botão de copiar. Nenhum achado.
- [x] axe-core em todas as combinações, sem violação; Tab e foco do menu e do banner; leitor de tela (NVDA) na
      página do TLSVigil, nos dois idiomas; celular real. — RNF-02 — Resultado: axe-core 4.14.0 no build com a CSP
      e a medição de teste, 120 combinações (três sites, dois idiomas, dois temas, cinco larguras, banner aberto e
      recusado): nenhuma violação, nenhuma rolagem lateral, nenhum erro de console. Tab: o banner vem primeiro;
      recusar leva o foco ao conteúdo; "Gerenciar Cookies" reabre com o foco no título e Escape o devolve ao
      botão; o menu do celular abre com Enter, percorre as quatro seções e fecha com Escape, de volta ao botão.
      NVDA 2026.3.1 no Chrome, nos dois idiomas: o banner é anunciado como região, com os botões nomeados; a
      recusa leva ao conteúdo, lido na ordem, com os títulos por nível, as listas, as figuras com legenda, o
      terminal e a issue. Achado e corrigido: a cabeça da issue era lida "Abertaissue no seu repositório" (o build
      tira o espaço entre as duas `<span>`, e num flex o espaço também some do desenho); com o espaço explícito e
      a linha em fluxo de texto, o NVDA lê "Aberta issue no seu repositório", e o desenho fica igual (mesma
      altura e quebra a 320, 360 e 1280 px). Dois testes no `issue.test.ts`, vistos falhando sem o espaço e com
      o flex de volta. Celular real: conferido pelo mantenedor, sem achado.
- [x] Medição no ar: a escolha do banner feita num site vale no TLSVigil, e com o aceite o `gtag.js` carrega dentro
      da CSP. — RF-14 — Resultado: recusar no WebVigil grava `cookies-accepted=false` em `.ryanmorais.com.br`, e o
      TLSVigil abre sem banner e sem pedido externo; aceitar grava `true`, e o TLSVigil abre sem banner, carrega o
      `gtag.js` (200) e não registra violação de CSP. O envio ao Google foi respondido com 204 simulado, como na
      spec 003, para não contar visita.
- [x] Documentação: os READMEs (nos dois idiomas), o `CLAUDE.md`, o `docs/stack.md`, a descrição do
      `package.json` e o `specs/README.md` citam o terceiro site onde citam os outros dois; a capa dos READMEs
      refeita com os três sites. — RF-15 — Resultado: a capa passa a
      `paginas-vigil-astro-static-sites-trio-{pt,en}.png` (a anterior sai), com o teste de dimensões visto falhando
      sem o arquivo novo.
- [x] Marcar a spec como `concluído` (os quatro arquivos e o roadmap) e conferir o teste de impessoalidade. —
      RNF-06 — Resultado: o teste de impessoalidade passa (67 casos).
- [x] Portão de qualidade completo. — RNF-01 — Resultado: verde (Prettier, ESLint, typecheck, 590 testes, build
      dos três sites com e sem medição, cada um com o `verificar-dist` sem problemas).
