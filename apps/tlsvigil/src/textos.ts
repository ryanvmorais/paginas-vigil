/**
 * @file Textos da página do TLSVigil, em português e em inglês.
 *
 * Cada afirmação sobre a ferramenta vem do inventário conferido contra a 1.0.0
 * (`specs/007-pagina-tlsvigil/fatos.md`); uma afirmação nova volta ao inventário antes de entrar aqui.
 * Listas viram objetos de chave numérica (`"1"`, `"2"`…) para o teste de paridade (`chavesFaltantes`)
 * conferir também a quantidade de itens; o componente as lê em ordem com `Object.values`. Os trechos com
 * marcação (`<code>`, `<strong>`) entram na página por `set:html`: são texto nosso, nunca de visitante. O
 * `{marketplace}` do primeiro passo é trocado pelo link da Action no `Vitrine.astro`, que guarda o
 * endereço. As saídas do terminal ficam em `terminais.ts`, e a issue em `issue.ts`.
 */

import type { Dicionario, Idioma } from "@paginas-vigil/tema/idiomas";

/** Formato dos textos da página: o dicionário `en` é obrigado a seguir o de `pt`. */
export type TextosPagina = typeof pt;

const pt = {
  meta: {
    titulo: "TLSVigil: aviso de certificado TLS e domínio vencendo",
    descricao:
      "Confere todo dia, no GitHub Actions do seu repositório, quando vence cada certificado TLS e domínio, e abre uma issue quando algo pede atenção.",
    imagemAlt:
      "TLSVigil: terminal com um certificado e um domínio OK, dois certificados INVÁLIDO e o resumo 4 verificados: 2 precisam de atenção. Saiba que um certificado ou domínio vai vencer antes dos seus visitantes.",
  },
  nome: "TLSVigil",
  navegacao: {
    como: "Como funciona",
    aviso: "O aviso",
    faz: "O que ele faz",
    instalar: "Instalar",
  },
  topo: {
    titulo: "Saiba que um certificado ou domínio vai vencer antes dos seus visitantes.",
    apoio:
      "Confere todo dia, no GitHub Actions do seu repositório, quantos dias faltam para vencer cada certificado TLS e cada domínio, e abre uma issue quando algo pede atenção. Sem servidor e sem token extra.",
    fina: "Python 3.12 ou mais novo, com pipx ou uv · Sem dependências de execução · Apache-2.0",
    usarModelo: "Usar o modelo",
    comoFunciona: "Como funciona",
    comando: "pipx install tlsvigil",
  },
  terminal: {
    rotulo: "Exemplo de saída no terminal",
    titulo: "Saída · example.com e dois hosts de teste do badssl.com",
    comando: "tlsvigil check --lang pt-BR",
  },
  como: {
    titulo: "Como funciona",
    lead: "Três passos, no GitHub. A conferência roda nos minutos do GitHub Actions do próprio repositório.",
    rotuloPasso: "Passo",
    marketplace: "Action do TLSVigil no GitHub Marketplace",
    passos: {
      "1": {
        titulo: "Crie o repositório pelo modelo",
        texto:
          "No repositório-modelo (em inglês), clique em <strong>Use this template</strong> e depois em <strong>Create a new repository</strong>. Não faça fork: um fork começa com o agendamento desligado. O workflow do modelo usa a {marketplace}.",
      },
      "2": {
        titulo: "Liste o que conferir",
        texto:
          "No <code>tlsvigil.toml</code>, ponha os hosts em <code>hosts</code> e os domínios em <code>names</code>, e faça o commit na <code>main</code>. O commit já dispara uma conferência; depois, ela roda uma vez por dia.",
      },
      "3": {
        titulo: "Acompanhe o repositório",
        texto:
          "Ative o <strong>Watch</strong> do repositório para receber a issue quando algo pedir atenção. Telegram e e-mail são canais extras, opcionais.",
      },
    },
  },
  aviso: {
    titulo: "O aviso",
    lead: "Uma issue só, no seu repositório: aberta quando algo pede atenção, atualizada nas execuções seguintes e fechada quando tudo volta ao normal. Usa o <code>GITHUB_TOKEN</code> que o workflow já tem.",
    selo: "Aberta",
    origem: "issue no seu repositório · github-actions[bot]",
    legenda: "A issue que o TLSVigil abriu para a conferência do terminal acima, com o texto dela.",
  },
  faz: {
    titulo: "O que ele faz",
    grupos: {
      "1": {
        titulo: "O que ele confere",
        intro: "Duas datas que vencem sem aviso de ninguém.",
        itens: {
          "1": {
            titulo: "O certificado de cada host",
            texto:
              "Quantos dias faltam para vencer, e se ele falha na verificação: vencido, emitido para outro nome ou com uma cadeia que não leva a uma autoridade confiável. Um certificado INVÁLIDO entra no aviso na hora.",
          },
          "2": {
            titulo: "O registro de cada domínio",
            texto:
              "Quantos dias faltam para vencer o registro, pela consulta ao serviço público de registro do domínio (RDAP).",
          },
          "3": {
            titulo: "Os limites do aviso",
            texto:
              "Avisa a 14 dias do vencimento do certificado e a 30 do domínio; cada limite muda no <code>tlsvigil.toml</code>.",
          },
          "4": {
            titulo: "Também no terminal",
            texto:
              "<code>tlsvigil check</code> lê o mesmo <code>tlsvigil.toml</code>, ou confere sem arquivo com <code>--host</code> e <code>--domain</code>. O código de saída é 1 quando algo pede atenção.",
          },
        },
      },
      "2": {
        titulo: "Em que se pode confiar",
        intro: "A conferência é passiva e roda onde você escolhe.",
        itens: {
          "1": {
            titulo: "Passiva",
            texto:
              "Uma conexão TLS com cada host, como a de um navegador, e uma consulta ao registro público do domínio. Sem carga de ataque, sem login, e nada passa por um servidor do projeto.",
          },
          "2": {
            titulo: "Segredos fora da saída",
            texto:
              "Tokens e senhas vêm do cofre de segredos do CI e nunca chegam à saída, ao log nem à issue.",
          },
          "3": {
            titulo: "Contrato estável",
            texto:
              "O comando, as flags, os códigos de saída, as chaves do <code>tlsvigil.toml</code>, o JSON e a issue só mudam numa versão major. O texto das mensagens fica fora do contrato.",
          },
        },
      },
    },
  },
  limites: {
    titulo: "O que ele não faz",
    texto:
      "Não detecta revogação do certificado, não confere portas com STARTTLS (as de e-mail, como 25, 587 e 143) e não consulta domínios de topo sem RDAP, como .de, .io e .eu. Só enxerga o que a internet pública enxerga, a partir do runner do GitHub, e não é monitor de disponibilidade. O agendamento do GitHub Actions não garante a hora da execução.",
  },
  final: {
    titulo: "Código aberto, licença Apache-2.0.",
    texto: "Gratuito para usar, estudar e modificar, inclusive em projetos comerciais.",
    docs: "Ler a documentação",
  },
} satisfies Dicionario;

const en: TextosPagina = {
  meta: {
    titulo: "TLSVigil: TLS certificate and domain expiry alerts",
    descricao:
      "Every day, in your repository's GitHub Actions, it checks when each TLS certificate and domain expires, and opens an issue when something needs attention.",
    imagemAlt:
      "TLSVigil: a terminal with one certificate and one domain OK, two INVALID certificates and the summary 4 checked: 2 need attention. Hear about an expiring certificate or domain before your visitors do.",
  },
  nome: "TLSVigil",
  navegacao: {
    como: "How it works",
    aviso: "The alert",
    faz: "What it does",
    instalar: "Install",
  },
  topo: {
    titulo: "Hear about an expiring certificate or domain before your visitors do.",
    apoio:
      "It checks every day, in your repository's GitHub Actions, how many days each TLS certificate and each domain has left, and opens an issue when something needs attention. No server and no extra token.",
    fina: "Python 3.12 or newer, with pipx or uv · No runtime dependencies · Apache-2.0",
    usarModelo: "Use the template",
    comoFunciona: "How it works",
    comando: "pipx install tlsvigil",
  },
  terminal: {
    rotulo: "Terminal output example",
    titulo: "Output · example.com and two badssl.com test hosts",
    comando: "tlsvigil check",
  },
  como: {
    titulo: "How it works",
    lead: "Three steps, on GitHub. The check runs on your repository's own GitHub Actions minutes.",
    rotuloPasso: "Step",
    marketplace: "TLSVigil Action on the GitHub Marketplace",
    passos: {
      "1": {
        titulo: "Create the repository from the template",
        texto:
          "In the template repository, click <strong>Use this template</strong>, then <strong>Create a new repository</strong>. Do not fork it: a fork starts with the schedule turned off. The template's workflow uses the {marketplace}.",
      },
      "2": {
        titulo: "List what to check",
        texto:
          "In <code>tlsvigil.toml</code>, put the hosts in <code>hosts</code> and the domains in <code>names</code>, and commit to <code>main</code>. The commit runs a check right away; after that, it runs once a day.",
      },
      "3": {
        titulo: "Watch the repository",
        texto:
          "Turn on <strong>Watch</strong> for the repository to get the issue when something needs attention. Telegram and email are optional extra channels.",
      },
    },
  },
  aviso: {
    titulo: "The alert",
    lead: "A single issue in your repository: opened when something needs attention, updated on the next runs and closed when everything is back to normal. It uses the <code>GITHUB_TOKEN</code> the workflow already has.",
    selo: "Open",
    origem: "issue in your repository · github-actions[bot]",
    legenda: "The issue TLSVigil opened for the check in the terminal above, with its text.",
  },
  faz: {
    titulo: "What it does",
    grupos: {
      "1": {
        titulo: "What it checks",
        intro: "Two dates that expire without anyone warning you.",
        itens: {
          "1": {
            titulo: "The certificate of each host",
            texto:
              "How many days it has left, and whether it fails verification: expired, issued for another name or with a chain that does not lead to a trusted authority. An INVALID certificate goes into the alert right away.",
          },
          "2": {
            titulo: "The registration of each domain",
            texto:
              "How many days the registration has left, from the domain's public registration service (RDAP).",
          },
          "3": {
            titulo: "The alert limits",
            texto:
              "It warns 14 days before a certificate expires and 30 before a domain does; each limit can be changed in <code>tlsvigil.toml</code>.",
          },
          "4": {
            titulo: "Also in the terminal",
            texto:
              "<code>tlsvigil check</code> reads the same <code>tlsvigil.toml</code>, or checks without a file using <code>--host</code> and <code>--domain</code>. The exit code is 1 when something needs attention.",
          },
        },
      },
      "2": {
        titulo: "What you can rely on",
        intro: "The check is passive and runs where you choose.",
        itens: {
          "1": {
            titulo: "Passive",
            texto:
              "One TLS connection to each host, like a browser's, and one query to the domain's public registry. No attack payload, no login, and nothing goes through a server of the project.",
          },
          "2": {
            titulo: "Secrets kept out of the output",
            texto:
              "Tokens and passwords come from the CI's secret store and never reach the output, the log or the issue.",
          },
          "3": {
            titulo: "Stable contract",
            texto:
              "The command, the flags, the exit codes, the <code>tlsvigil.toml</code> keys, the JSON and the issue change only in a major version. The message text is outside the contract.",
          },
        },
      },
    },
  },
  limites: {
    titulo: "What it does not do",
    texto:
      "It does not detect certificate revocation, does not check STARTTLS ports (the mail ones, such as 25, 587 and 143) and does not query top-level domains without RDAP, such as .de, .io and .eu. It only sees what the public internet sees, from the GitHub runner, and it is not an uptime monitor. The GitHub Actions schedule does not guarantee the time of a run.",
  },
  final: {
    titulo: "Open source, Apache-2.0 license.",
    texto: "Free to use, study and modify, including in commercial projects.",
    docs: "Read the docs",
  },
};

/** Textos da página por idioma. */
export const textos: Record<Idioma, TextosPagina> = { pt, en };
