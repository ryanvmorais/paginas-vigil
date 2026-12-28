# CLAUDE.md

## Visão geral do projeto

Sites estáticos de apresentação de três ferramentas de código aberto: o
[WebVigil](https://github.com/ryanvmorais/webvigil) (scanner de vulnerabilidades web), o
[MailVigil](https://github.com/ryanvmorais/mailvigil) (analisador de relatórios DMARC) e o
[TLSVigil](https://github.com/ryanvmorais/tlsvigil) (monitor de vencimento de certificado TLS e de domínio). Astro,
TypeScript, um workspace pnpm. Cada site é publicado no próprio subdomínio (`webvigil.ryanmorais.com.br`,
`mailvigil.ryanmorais.com.br` e `tlsvigil.ryanmorais.com.br`) e existe em português (`/`) e em inglês (`/en/`).

> Cuidado: o nome do repositório (`paginas-vigil`) é exceção à regra "nome do repositório = subdomínio",
> porque um repositório serve vários subdomínios. Não renomeie para casar com um deles.

Estado: os três sites estão no ar, cada um no seu subdomínio, com a página inteira (português e inglês), o tema e a marca (favicon, ícone de tela inicial e imagem social). Cada merge na `main` com o CI verde publica os três (`deploy.yml`) e confere o que ficou no ar. A medição (Google Analytics 4 com consentimento) liga com o identificador do ambiente `producao`; a política de privacidade mora no domínio-pai (`ryanmorais.com.br`).

## Comandos comuns

```bash
# Instala as dependências e ativa o hook de pre-commit (uma vez por clone)
pnpm install
git config core.hooksPath .githooks

# Portão de qualidade: o mesmo do CI e do pre-commit
pnpm format:check   # Prettier, sem alterar arquivos
pnpm lint           # ESLint
pnpm typecheck      # tsc (tema) e astro check (sites)
pnpm test           # Vitest
pnpm build          # build estático de cada site, em apps/<site>/dist

# Corrige a formatação
pnpm format

# Um site só (modo de desenvolvimento)
pnpm --filter webvigil dev
pnpm --filter mailvigil dev
pnpm --filter tlsvigil dev
```

Para conferir o que o visitante verá, construa e sirva o build (no `cmd`; `rem` é o comentário dele):

```bat
rem Build com a medição ligada (identificador de teste); sem a variável a página sai sem banner
set PUBLIC_GA_MEASUREMENT_ID=G-TESTE12345
pnpm --filter webvigil build

rem Serve o build para a rede: abra o endereço "Network" que o terminal mostra, no computador e no celular
pnpm --filter webvigil preview --host --port 4400

rem Limpa a variável deste terminal
set PUBLIC_GA_MEASUREMENT_ID=
```

No PowerShell a variável é `$env:PUBLIC_GA_MEASUREMENT_ID = "G-TESTE12345"` (em outra linha, ou separada do
comando por `;`); no bash, `PUBLIC_GA_MEASUREMENT_ID=G-TESTE12345 pnpm --filter webvigil build`.

> Cuidado: no `cmd`, `set VAR=valor` não leva espaço ao redor do `=`; com espaço o nome da variável fica
> errado e o build sai sem banner. A variável vale até fechar o terminal.

> Cuidado: aberta por um endereço de rede (`http://192.168...`), a página não está em contexto seguro, o
> navegador não oferece `navigator.clipboard` e o botão "Copiar" não aparece, o que é o comportamento
> previsto. Para vê-lo no celular, use `localhost` (por exemplo, `adb reverse` no Android). O `preview` também
> não emite a CSP: quem a confere no build é o `verificar-dist`.

## Arquitetura

Um workspace pnpm em duas camadas, num sentido só: os sites importam do tema, nunca o contrário.
`packages/tema/` tem o que os três sites compartilham: o layout `Pagina.astro` (head, SEO bilíngue,
cabeçalho e rodapé; `indexavel={false}`, usado pela 404, emite `noindex` e tira canonical,
alternate e `og:*`), os componentes `.astro`, os estilos globais, os scripts de navegador
(`src/scripts/`, empacotados em arquivo externo) e os módulos `.ts` puros, cada um com o teste ao
lado. Cada `apps/<site>/` só monta o tema: os dicionários pt/en em `src/textos.ts`, as saídas de
terminal em `src/terminais.ts`, a `Vitrine.astro` que encadeia as seções e a marca em `public/`. O
que muda de um produto para outro chega por props ou pela lista `PRODUTOS` de
`packages/tema/src/produtos.ts`.

Fora dos sites, `scripts/` roda no Node, sem o Astro: `hospedagem.mjs` gera os arquivos da
hospedagem em `dist/`, `verificar-dist.mjs` confere o HTML gerado no fim do build de cada site
(as regras numeradas no cabeçalho dele) e `conferir-hospedagem.mjs` compara o domínio no ar com o
`dist`, no deploy. Por isso os imports de `produtos.ts` levam `.ts`: o `verificar-dist` o carrega
direto no Node. Os testes em `test/` guardam o que atravessa o repositório inteiro, como a
impessoalidade, a marca, a CSP, a hospedagem, as quebras de linha e o alto contraste.

| Vai mexer em…                          | Leia antes                                                                                                                |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Texto de um site                       | `apps/<site>/src/textos.ts` e o teste de paridade ao lado: toda chave existe nos dois idiomas                             |
| Componente ou estilo do tema           | `specs/002-tema/design.md`; a escala tipográfica são os cinco tokens `--fs-*` de `tokens.css`, e texto novo usa um deles  |
| Script de navegador                    | o teste ao lado, que roda no DOM do happy-dom (`@vitest-environment`) e confere os ganchos `data-*` do `.astro`           |
| Medição, banner ou cookie de escolha   | `specs/003-medicao/`; o núcleo puro é `packages/tema/src/consentimento.ts`, e o DOM, `src/scripts/consentimento.ts`       |
| Cabeçalho HTTP, CSP ou domínio externo | `scripts/csp.mjs` e `scripts/hospedagem.mjs`, e as armadilhas abaixo                                                      |
| Produto novo ou endereço de um site    | `packages/tema/src/produtos.ts` e o `site` do `astro.config.mjs` do app (`test/produtos.test.ts` confere os dois)         |
| Saída de terminal                      | `apps/<site>/src/terminais.ts` e `test/terminal.test.ts` (sem recorte no celular; só as tags e cores do `terminal.css`)   |
| Logo, título ou imagem social          | `test/marca.test.ts` e a armadilha das imagens sociais, abaixo                                                            |
| Capturas do relatório (ou a issue)     | `apps/<site>/src/assets/relatorio/`; o TLSVigil não tem relatório HTML e mostra a issue de `src/issue.ts`                 |
| `security.txt`                         | `apps/<site>/public/.well-known/`; o teste obriga a renovar o `Expires`                                                   |
| Deploy ou hospedagem na Cloudflare     | `specs/006-hospedagem/`, o `wrangler.json` de cada app e `test/workflow-deploy.test.ts`                                   |
| Limites do Lighthouse                  | `.github/lighthouse/` (por site e formato); `test/lighthouse-producao.test.ts` obriga os de produção a seguir os do build |
| Capa dos READMEs                       | `docs/images/` (o topo dos sites no ar, 1280 x 640, uma por idioma; a versão pt é a social preview)                       |
| Fonte, ou texto com caractere novo     | `packages/tema/src/fontes/`: os woff2 são subconjuntos, e o LEIAME de lá diz como regerá-los                              |
| Tecnologia nova                        | [docs/stack.md](docs/stack.md)                                                                                            |

- **Mapa da stack:** [docs/stack.md](docs/stack.md) explica cada tecnologia e o porquê da escolha.
- **Páginas estáticas em Astro**, sem framework de interface, sem Tailwind e sem biblioteca de i18n.
- **Textos em dicionários por produto e por idioma**, e um teste de paridade (`chavesFaltantes`) falha se uma
  chave existir só em um dos idiomas.
- **SEO bilíngue:** `/` em português, `/en/` em inglês, links reais entre os dois, `x-default` apontando
  para `/en/`, sem redirecionamento automático por idioma do navegador.

> ⚠️ NÃO regredir: nenhum script inline. A política de segurança de conteúdo (CSP) do deploy não vai
> permitir `unsafe-inline`; todo script, inclusive o de consentimento da medição, fica em arquivo
> externo. Quem guarda isso é o `build.inlineStylesheets: "never"` dos `astro.config.mjs` e o
> `scripts/verificar-dist.mjs`, que roda no `build` de cada site e falha se achar `<script>` sem `src`,
> `<style>` ou `style=` no HTML gerado.

> ⚠️ NÃO regredir: a CSP é uma só. `scripts/csp.mjs` (`politicaCsp`) define o que o deploy emite, e o
> `verificar-dist` confere cada recurso do HTML contra ela. Sem medição, nenhum domínio externo; com
> medição, só os hosts do Google Analytics, nunca `*`, `unsafe-inline` nem `unsafe-eval`. Um domínio novo
> entra em `csp.mjs`, no teste e no `design.md` da spec 003, nunca só num deles.

> ⚠️ NÃO regredir: `_headers`, `robots.txt` e `sitemap.xml` são gerados no build e nunca escritos à mão. Não
> existem no repositório: o `build` de cada site os gera em `dist/` (`scripts/hospedagem.mjs`), no modo de
> medição do build, e a regra 8 do `verificar-dist` falha se divergirem do HTML. Mudar um cabeçalho é mudar
> `scripts/csp.mjs` ou `scripts/hospedagem.mjs`, nunca criar um desses arquivos em `public/`.

> Cuidado: o endereço de cada site vem do `site` do `astro.config.mjs`, nunca repetido em outro lugar. O
> gerador da hospedagem lê o modo de `PUBLIC_GA_MEASUREMENT_ID` do ambiente do processo: um identificador só
> no `.env` liga o banner mas não o gerador, e o build falha na regra 8 (use a variável do terminal, como em
> "Comandos comuns").

> Cuidado: a medição é o Google Analytics 4 com Consent Mode, negado por padrão, e o `gtag.js` só é
> carregado depois do aceite. O identificador vem de `PUBLIC_GA_MEASUREMENT_ID` (ver `.env.example`; o
> `vite.envDir` dos apps aponta para a raiz): vazio ou fora do formato significa página sem medição, sem
> banner e sem o controle "Gerenciar Cookies", e o build segue. A escolha do visitante fica no cookie
> `cookies-accepted`, de domínio, que vale também no domínio-pai (`ryanmorais.com.br`), com recuo para o `localStorage` e
> depois para a memória. O CI constrói os sites com e sem medição (identificador de teste
> `G-TESTE12345`), e o Lighthouse mede a página com o banner aberto.

> Cuidado: as imagens sociais (`apps/*/public/social-*.png`) são PNG montados à mão, não gerados no build:
> repetem o título da página e um recorte do terminal. Mudou o título, a saída do terminal ou o logo,
> refaça a imagem dos dois idiomas. O `verificar-dist` garante só que o arquivo existe e que a página o
> cita; o `test/marca.test.ts` garante as dimensões e o traçado do logo.

## Convenções

- **Idioma do código, comentários, commits, branches e documentação: português.** Os textos que o visitante
  lê seguem o idioma da página. Nomes técnicos universais (`HTML`, `CSS`, `URL`) ficam como são.
- **Estilo dos arquivos:** siga o do restante do repositório: cabeçalho `@file` e comentário de documentação
  nas funções exportadas, comentários que explicam o porquê, formatação pelo Prettier (`pnpm format`).
- **Interface:** mudança de interface parte de um desenho registrado no `design.md` da spec, não do código.
- **Quem lê:** tudo o que é versionado é escrito para quem clonou o repositório: sem o nome do
  mantenedor (só em autoria e licença), com papéis ("o mantenedor") no lugar de pessoas, e sem apontar
  para comandos que só existem na máquina de quem mantém. `test/impessoalidade.test.ts` guarda isso em
  todo arquivo versionado: o nome do mantenedor, skills pessoais, caminhos da máquina dele, padrões do
  fluxo pessoal dele, marcadores de pendência interna, referências a documento ou ferramenta fora do
  repositório (inclusive o link de sessão do claude.ai), notas da memória do Claude e outro projeto
  do autor citado como contexto (o convite do MailVigil a esse projeto, com link, é a exceção).
- **Commits:** Conventional Commits. Os PRs são integrados com squash.

## Qualidade e automação

- **CI** (`.github/workflows/ci.yml`): job `qualidade` (Prettier, ESLint, typecheck, testes, build) e job
  `seguranca` (`pnpm audit --audit-level high`). Mais CodeQL, `dependency-review` (`fail-on-severity: high`)
  e um `pnpm audit` semanal (`pnpm-audit.yml`), com a mesma régua: só alta e crítica reprovam, porque é a
  severidade que fura a carência; baixa e moderada esperam a atualização normal. Toda `uses:` fixada por SHA, `runs-on: ubuntu-26.04`, todo `actions/checkout` com `persist-credentials: false`.
- **Lighthouse CI** (`.github/workflows/lighthouse.yml`): mede o build de cada site, em celular e em desktop.
  Erro: acessibilidade, boas práticas e SEO abaixo de 0,95, contraste, imagem sem dimensão, alvo de toque
  pequeno, erro no console, CLS acima de 0,1. Aviso: desempenho abaixo de 0,9 e peso acima de 500 KB. Não é
  check obrigatório. O `@lhci/cli` entra por `npx`, nunca como dependência (a árvore dele derruba o
  `pnpm audit`). Cada JSON lista em `collect.url` só `/index.html` e `/en/index.html`: as 404 têm `noindex`
  de propósito, e isso reprova a auditoria `is-crawlable` (SEO cai a 0,6). Página nova indexável entra na lista.
- **Deploy** (`.github/workflows/deploy.yml`): roda depois do CI verde na `main` (`workflow_run`) ou por
  `workflow_dispatch`, uma matriz com um job por site, no ambiente `producao` (segredos da Cloudflare e o
  identificador de medição vêm dele). Constrói o site, publica com `wrangler` por `npx` (nunca dependência, pela
  mesma razão do `@lhci/cli`) e termina com `scripts/conferir-hospedagem.mjs` (o domínio no ar tem os mesmos bytes
  e os cabeçalhos do build) e o Lighthouse de produção (`.github/lighthouse/producao-*.json`). As versões do
  `wrangler` e do `@lhci/cli` ficam em variáveis do workflow e são revistas à mão: o Dependabot não vê `npx`.
  A árvore de cada um é resolvida na hora, sem lockfile, então `npm_config_min_release_age` (o mesmo prazo do
  `minimumReleaseAge`, um teste confere) segura dependência indireta recém-publicada, e o `wrangler` é baixado
  num passo sem segredo, antes do passo que recebe o token.
  `workflow_run` usa o arquivo da `main`, então mexer no workflow só vale depois do merge.
  Logo depois da publicação a borda pode ainda servir a versão anterior (o mesmo tamanho, só muda o hash de
  `_astro/`), então um corpo diferente é conferido de novo a cada 15 s, por até 3 minutos somados; status e
  cabeçalho reprovam na hora.
  `pnpm hospedagem:conferir <site>` repete a conferência à mão, mas só é fiel se o `dist` foi construído com
  o identificador real (a conferência compara o domínio com o `dist` local).
- **Ruleset `proteger-main`:** PR obrigatório, só squash, check `qualidade` exigido. Nada de commit direto na
  `main`.
- **Pre-commit** (`.githooks/pre-commit`): formatação, lint, typecheck e testes.
- **Hooks do Claude** em `.claude/` (scripts `.mjs` em `.claude/hooks/`): `proteger-gerados` (PreToolUse,
  bloqueia edição manual do `pnpm-lock.yaml`), `formatar` (PostToolUse, Prettier no arquivo editado) e
  `validar` (Stop, ESLint + `tsc` se há `.ts`, `.astro` ou `.mjs` alterado). Os três importam o utilitário
  `ferramentas.mjs`, que acha a raiz do projeto, lê o evento e roda as ferramentas direto de `node_modules`.

## Fluxo de trabalho

Uma branch por PR; o PR é mesclado pelo mantenedor depois da revisão. Antes de abrir o PR, rode o
portão de qualidade e confira se os READMEs (nos dois idiomas) e este arquivo refletem a mudança.

**Issue, PR ou spec, conforme o tamanho da mudança:**

- **Simples** (escopo evidente pelo diff, sem decisão a discutir: texto, docs, dependência, CI,
  correção pontual): direto num PR.
- **Complexa** (pede contexto, tem mais de uma solução, muda comportamento visível ou cabe em mais
  de um PR): uma issue antes, e o PR a fecha com `Closes #N`.
- **Grande** (funcionalidade nova, arquitetura, contrato público, migração): uma spec em `specs/`
  (requirements → design → tasks, cada fase aprovada antes da seguinte), acompanhada por uma issue.

Na dúvida, o nível de cima.

## Specs

Cada funcionalidade nasce como spec em [specs/](specs/README.md), em três arquivos escritos em ordem:
`requirements.md`, `design.md` e `tasks.md`, cada fase aprovada antes da seguinte. O formato de referência é a
`specs/001-fundacao/`, que registra o chão atual (workspace, portões de qualidade, CI e `main`
protegida). Tela nova tem o desenho no `design.md`.

## Gestão de dependências

pnpm 12 (campo `packageManager` do `package.json`); `package.json` e `pnpm-lock.yaml` sempre juntos no commit.
As versões compartilhadas moram no `catalog:` de `pnpm-workspace.yaml`.

> Cuidado: `pnpm-workspace.yaml` guarda a configuração do pnpm 12 (o campo `pnpm` do `package.json` é
> ignorado): `minimumReleaseAge` de uma semana e `trustPolicy: no-downgrade` (recusa versão publicada
> com menos garantia que as anteriores). O `overrides` força a versão corrigida de uma dependência
> indireta quando o pacote que a puxa ainda pede a antiga. Um aviso aceito no `pnpm audit` entraria em
> `auditConfig.ignoreGhsas`; hoje não há nenhum. Os dois levam o motivo e a condição de saída comentados ali.

> Cuidado: o TypeScript fica no 6.0 de propósito, porque `@astrojs/check` e `typescript-eslint` ainda não
> aceitam o 7. A subida depende de as duas ferramentas aceitarem o 7 e está registrada numa issue aberta.

> Cuidado: o Dependabot agrupa as atualizações com cooldown de 7 dias. Revise cada PR pelo diff e pelo
> changelog do pacote.
