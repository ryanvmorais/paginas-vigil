---
feature: Página do TLSVigil — site novo, em português e em inglês, com marca, hospedagem e publicação
status: em andamento
date: 2026-11-28
related: [002-tema, 003-medicao, 004-pagina-webvigil, 005-pagina-mailvigil, 006-hospedagem]
origin: conception
---

# 007 — Página do TLSVigil: inventário de fatos

Registro da conferência de RF-02, RF-03 e RF-04: as afirmações que a página pode fazer sobre a ferramenta,
cada uma com a fonte e o resultado, antes de o texto ser escrito. O texto aprovado (RF-07, RF-08) só cita o que
está aqui como "confere"; uma afirmação nova volta a este arquivo antes de entrar na página.

## Versão consultada e método

- **TLSVigil 1.0.0**, a versão mais nova do PyPI em 2026-11-28 (`requires-python >=3.12`, licença Apache-2.0,
  sem dependências declaradas, classificador `Development Status :: 5 - Production/Stable`), igual à tag
  `v1.0.0` e ao Release do repositório da ferramenta.
- **Pacote e CLI:** executados direto do PyPI, de forma efêmera (`uvx --from tlsvigil==1.0.0 tlsvigil …`):
  `--version`, `--help`, `check --help` e cada comando que a página pode mostrar, em inglês e com
  `--lang pt-BR`, em texto e em JSON.
- **Alvos (RF-05):** só `example.com`, reservado para documentação, e os hosts de teste públicos do badssl.com,
  feitos para apresentar certificados com defeito (`expired`, `wrong.host`, `self-signed`). A conferência é
  passiva: uma conexão TLS com cada host e uma consulta RDAP do domínio.
- **Issue:** o título e o corpo saíram das funções da própria ferramenta que montam a issue, aplicadas ao
  resultado de uma conferência real; nada foi enviado ao GitHub.
- **Fonte escrita:** o `README.md` e o `README.pt-BR.md` do repositório da ferramenta (seções _What it checks_,
  _What you can rely on_, _Quick start_, _Command line_, _Notifications_, _GitHub Actions_, _Scope and
  limitations_), o `docs/stability.md` e o README do repositório-modelo.

## Instalação e uso

| Afirmação                                                                                                 | Resultado | Fonte                                          |
| --------------------------------------------------------------------------------------------------------- | --------- | ---------------------------------------------- |
| Instala com `pipx install tlsvigil` ou `uv tool install tlsvigil`                                         | confere   | README, _Quick start_; pacote no PyPI          |
| Precisa do Python 3.12 ou mais novo                                                                       | confere   | metadado `Requires-Python >=3.12`              |
| Nenhuma dependência em tempo de execução, só a biblioteca padrão                                          | confere   | metadado sem `Requires-Dist`; README           |
| Licença Apache-2.0                                                                                        | confere   | metadado do pacote                             |
| Um subcomando só: `tlsvigil check`, com `--config`, `--host`, `--domain`, `--json`, `--lang` e `--notify` | confere   | `check --help`                                 |
| `tlsvigil check --host example.com --domain example.com` roda sem arquivo de configuração                 | confere   | execução: duas linhas `OK` e o resumo, saída 0 |
| Sem `--config`, lê `tlsvigil.toml` da pasta atual                                                         | confere   | `check --help`; README, _Command line_         |
| Saída em inglês por padrão e em português com `--lang pt-BR` (acentos inclusos)                           | confere   | execução nos dois idiomas                      |
| O JSON tem `schema_version` e as mesmas chaves, em inglês, nos dois idiomas                               | confere   | execução com `--json`                          |

## As duas verificações e o resultado

| Afirmação                                                                                                                                                                   | Resultado | Fonte                                                                    |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- | ------------------------------------------------------------------------ |
| Certificado: dias até vencer o certificado de `host:porta` e falha na verificação (vencido, nome errado, cadeia não confiável)                                              | confere   | README, _What it checks_; execução: os três defeitos saem como `INVALID` |
| Domínio: dias até vencer o registro, pelo evento `expiration` do RDAP                                                                                                       | confere   | README; JSON da execução (`rdap.verisign.com`)                           |
| Limites de aviso padrão: 14 dias para certificado, 30 para domínio, ajustáveis                                                                                              | confere   | JSON da execução (`warn_days`); README, _Configuration_                  |
| Certificado que falha na verificação entra no aviso na hora, qualquer que seja a data                                                                                       | confere   | README, _What it checks_; execução                                       |
| A data do certificado só é lida de uma cadeia verificada                                                                                                                    | confere   | README, _What you can rely on_                                           |
| Cinco estados: `ok`, `expiring`, `invalid`, `error`, `unknown`                                                                                                              | confere   | resumo do JSON; `docs/stability.md`                                      |
| Rótulos no terminal: `OK`, `EXPIRING`, `INVALID`, `ERROR` em inglês; `OK`, `VENCENDO`, `INVÁLIDO`, `ERRO` em português                                                      | confere   | execução nos dois idiomas                                                |
| Códigos de saída: 0 nada pede atenção; 1 algo vence logo, é inválido ou não foi conferido; 2 nada foi conferido (uso ou configuração); 3 erro interno; 4 aviso não entregue | confere   | `check --help`; observados 0 e 1                                         |
| Resumo da última linha: "5 checked: 4 need attention." / "5 verificados: 4 precisam de atenção."                                                                            | confere   | execução                                                                 |

## Aviso e canais

| Afirmação                                                                                                                                   | Resultado | Fonte                                                                 |
| ------------------------------------------------------------------------------------------------------------------------------------------- | --------- | --------------------------------------------------------------------- |
| Uma issue só no repositório: aberta quando algo pede atenção, atualizada nas execuções seguintes e fechada quando tudo volta ao normal      | confere   | README, _What it checks_; texto da issue                              |
| A issue usa o `GITHUB_TOKEN` que o workflow já tem; não pede token extra                                                                    | confere   | README; workflow do modelo (`issues: write`)                          |
| Telegram e e-mail (SMTP) são canais extras opcionais                                                                                        | confere   | README, _Notifications_                                               |
| Telegram: mensagem em texto puro para um chat, por um bot do usuário; e-mail: texto puro, com login no servidor SMTP dele                   | confere   | README.pt-BR, _Notificações_                                          |
| Cada canal recebe no máximo uma mensagem por execução, só com novidade: aviso novo, mudança, lembrete e fim do aviso                        | confere   | README.pt-BR, _Quando um canal fica sabendo de um aviso_              |
| Um canal liga com o nome dele em `channels` do `tlsvigil.toml` e os segredos no repositório                                                 | confere   | README.pt-BR, _Comece pelo modelo_ (passo 4) e _Segredos e endereços_ |
| Um servidor SMTP sem STARTTLS, ou com certificado que falha na verificação, nunca recebe o usuário nem a senha                              | confere   | README.pt-BR, _Notificações_                                          |
| Lembretes a 14, 7, 3, 1 e 0 dias; um erro só vira aviso depois de duas execuções seguidas                                                   | confere   | README, _When a channel hears…_ (leitura; não exercitado)             |
| Tokens e senhas vêm do cofre de segredos do CI e nunca chegam a saída, log ou issue                                                         | confere   | README, _What you can rely on_                                        |
| Tokens, senha, chat e endereços vêm de variáveis de ambiente (no Actions, dos segredos do repositório), nunca do arquivo                    | confere   | README.pt-BR, _Segredos e endereços_                                  |
| Título da issue: "TLSVigil: 4 entries need attention" / "TLSVigil: 4 entradas precisam de atenção"; o corpo lista só as entradas em atenção | confere   | issue gerada pela 1.0.0                                               |

## Repositório-modelo e Action

| Afirmação                                                                                                                                                                         | Resultado | Fonte                                               |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- | --------------------------------------------------- |
| O repositório-modelo existe e é um modelo do GitHub                                                                                                                               | confere   | página do repositório-modelo                        |
| Passos do modelo: **Use this template** → **Create a new repository**; editar o `tlsvigil.toml` e fazer commit na `main`; **Watch** para receber a issue; canais extras opcionais | confere   | README, _Start from the template_; README do modelo |
| O repositório deve ser criado pelo modelo, não como fork (um fork começa com o agendamento desligado)                                                                             | confere   | README do modelo                                    |
| O repositório criado pelo modelo pode ser público ou privado                                                                                                                      | confere   | README.pt-BR, _Comece pelo modelo_                  |
| Para receber a issue, o **Watch** é **All Activity**: a issue é aberta por `github-actions[bot]`, e o GitHub só notifica quem acompanha o repositório                             | confere   | README.pt-BR, _Comece pelo modelo_                  |
| O workflow do modelo roda uma vez por dia, à mão e a cada push que muda o `tlsvigil.toml`                                                                                         | confere   | workflow do modelo                                  |
| Roda nos minutos do GitHub Actions do próprio repositório, sem servidor                                                                                                           | confere   | README, abertura                                    |
| A Action está no GitHub Marketplace com o nome "TLSVigil"                                                                                                                         | confere   | página da listagem                                  |
| Os rótulos dos botões do GitHub ficam em inglês também no README em português                                                                                                     | confere   | README.pt-BR, _Comece pelo modelo_                  |

## O que usa a rede e o que não cobre

| Afirmação                                                                                                                        | Resultado | Fonte                           |
| -------------------------------------------------------------------------------------------------------------------------------- | --------- | ------------------------------- |
| Passivo: uma conexão TLS como a de um navegador e uma consulta a um serviço público de registro; sem carga de ataque e sem login | confere   | README, _What you can rely on_  |
| A consulta RDAP é HTTPS, ao servidor que o bootstrap da IANA indica, com limite de tempo e de tamanho                            | confere   | README                          |
| Não consulta domínios de topo sem RDAP (por exemplo `.de`, `.io`, `.eu`)                                                         | confere   | README, _Scope and limitations_ |
| Não detecta revogação do certificado                                                                                             | confere   | README, _Scope and limitations_ |
| Não confere portas com STARTTLS (e-mail em 25, 587, 143); só TLS direto                                                          | confere   | README, _Scope and limitations_ |
| Só enxerga o que a internet pública enxerga (a partir do runner do GitHub)                                                       | confere   | README, _Scope and limitations_ |
| O agendamento do GitHub Actions não garante a hora                                                                               | confere   | README, _Limites da plataforma_ |
| Não é monitor de disponibilidade (uptime)                                                                                        | confere   | README, _Scope and limitations_ |

## Contrato de estabilidade

- **Estável em toda a 1.x** (`docs/stability.md`): o comando e as flags, os códigos de saída, as chaves do
  `tlsvigil.toml`, as variáveis de ambiente, os cinco estados, o JSON com `schema_version`, as entradas da Action e
  a issue. **Pode mudar numa versão menor:** os textos das mensagens, o calendário dos lembretes, o formato do
  arquivo de estado e a API Python. A página cita o que é estável e não copia texto de mensagem como garantia.

## Fatos de contexto (RF-02)

| Afirmação                                                                                             | Resultado                         | Fonte                                                                                                                                              |
| ----------------------------------------------------------------------------------------------------- | --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| O Let's Encrypt encerrou os e-mails de aviso de vencimento em 4 de junho de 2025                      | confere (anunciado em 2025-01-22) | [blog do Let's Encrypt](https://letsencrypt.org/2025/01/22/ending-expiration-emails)                                                               |
| A validade máxima dos certificados públicos cai de 398 para 47 dias, de março de 2026 a março de 2029 | confere                           | [CA/Browser Forum, ballot SC081v3](https://cabforum.org/2025/04/11/ballot-sc081v3-introduce-schedule-of-reducing-validity-and-data-reuse-periods/) |
| Os degraus intermediários (200 dias em 2026, 100 em 2027)                                             | sem fonte primária lida           | a página não os cita                                                                                                                               |

## Saída de exemplo e observações para o design

- **Saída real** (`--lang pt-BR`, os quatro hosts acima e `example.com` como domínio, com limite de domínio de
  400 dias): uma linha `OK`, três `INVÁLIDO` (vencido; o certificado não é deste host; a cadeia não leva a uma
  autoridade confiável), uma `VENCENDO` e "5 verificados: 4 precisam de atenção.", saída 1. Em inglês, as
  mesmas linhas com `INVALID` e `EXPIRING`.
- **A coluna do rótulo** tem a largura do maior rótulo do idioma mais dois espaços (10 em inglês, 14 em
  português), mesmo quando só há `OK`.
- **História do exemplo:** com o limite padrão, nenhum alvo permitido sai como `EXPIRING`; o limite de 400
  dias faz "vence em 257 dias" aparecer como aviso, o que soa estranho para quem lê. A linha do `self-signed`
  passa da largura do terminal no desktop. A escolha dos alvos e do limite fica no `design.md`.
- **Instabilidade de rede:** uma das execuções em português deu `ERRO` (tempo esgotado) para um host de teste;
  a repetição deu `INVÁLIDO`. O exemplo usa só execuções completas.
- **Plural da saída:** com um nome só, a ferramenta imprime "1 verificado: 0 precisam de atenção." É a saída
  real; se a página mostrar um nome só, mostra assim.

## Conferência do exemplo (ADR-3)

A conferência que a página mostra, feita em 2026-11-28 com a 1.0.0 do PyPI, de forma efêmera, e os limites
padrão, sobre um `tlsvigil.toml` com os certificados de `example.com`, `expired.badssl.com` e
`wrong.host.badssl.com` e o domínio `example.com`. Os dois idiomas saem do mesmo resultado: o texto do terminal
vem da função da ferramenta que escreve a saída, e o título e o corpo da issue, das funções que montam a issue,
aplicadas a esse resultado; nada foi enviado ao GitHub. Duas execuções anteriores deram `ERRO` (tempo esgotado e
handshake interrompido) num host de teste e não foram usadas. A saída de `tlsvigil check` foi conferida à parte,
com o código de saída 1.

Terminal (`tlsvigil check --lang pt-BR`; em inglês, `tlsvigil check`):

```text
OK            example.com:443            certificado vence em 85 dias (2027-02-22)
INVÁLIDO      expired.badssl.com:443     certificado não passou na verificação: vencido
INVÁLIDO      wrong.host.badssl.com:443  certificado não passou na verificação: o certificado não é deste host
OK            example.com                domínio vence em 257 dias (2027-08-13)

4 verificados: 2 precisam de atenção.
```

```text
OK        example.com:443            certificate expires in 85 days (2027-02-22)
INVALID   expired.badssl.com:443     certificate failed verification: expired
INVALID   wrong.host.badssl.com:443  certificate failed verification: the certificate is not for this host
OK        example.com                domain expires in 257 days (2027-08-13)

4 checked: 2 need attention.
```

Issue, em português e em inglês (o marcador `<!-- tlsvigil -->` da primeira linha do corpo não aparece no
GitHub):

```markdown
TLSVigil: 2 entradas precisam de atenção

O TLSVigil encontrou estas entradas que precisam de atenção na última execução:

- INVÁLIDO `expired.badssl.com:443`, certificado não passou na verificação: vencido
- INVÁLIDO `wrong.host.badssl.com:443`, certificado não passou na verificação: o certificado não é deste host

O TLSVigil reescreve esta issue a cada execução e a fecha quando nada precisa de atenção. Fechá-la à mão
interrompe as atualizações até que algo mude.
```

```markdown
TLSVigil: 2 entries need attention

TLSVigil found these entries in need of attention on its last run:

- INVALID `expired.badssl.com:443`, certificate failed verification: expired
- INVALID `wrong.host.badssl.com:443`, certificate failed verification: the certificate is not for this host

TLSVigil rewrites this issue on every run and closes it when nothing needs attention. Closing it by hand stops
the updates until something changes.
```

Uma entrada em `ERRO` não entra na issue da primeira execução: a ferramenta só a conta como aviso depois de duas
execuções seguidas, como diz a seção "Aviso e canais".

## Destinos externos

| Destino                                      | Resultado (2026-11-28)                                                                                      |
| -------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| Repositório da ferramenta (README em inglês) | abre, com link para o README em português                                                                   |
| `README.pt-BR.md` da ferramenta              | abre, em português                                                                                          |
| Repositório-modelo                           | abre; modelo público, README em inglês                                                                      |
| Listagem do GitHub Marketplace               | abre; "TLSVigil", v1.0.0                                                                                    |
| Página do pacote no PyPI                     | 1.0.0 e `>=3.12` pela API JSON do PyPI (a página HTML pede verificação de navegador a clientes automáticos) |
