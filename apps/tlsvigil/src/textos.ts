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
 *
 * Dois caracteres invisíveis guardam a quebra de linha: o espaço não separável (U+00A0) liga as duas
 * últimas palavras do título do topo e dos títulos de passo que, sem ele, deixam uma palavra sozinha em
 * alguma largura; o hífen não separável (U+2011) de "e‑mail" impede a quebra no hífen.
 */

import type { Dicionario, Idioma } from "@paginas-vigil/tema/idiomas";

/** Formato dos textos da página: o dicionário `en` é obrigado a seguir o de `pt`. */
export type TextosPagina = typeof pt;

const pt = {
  meta: {
    titulo: "TLSVigil: monitor de vencimento de certificado TLS e domínio",
    descricao:
      "Confere todo dia, no GitHub Actions do seu repositório, quando vence cada certificado TLS e domínio, e abre uma issue quando algo pede atenção.",
    imagemAlt:
      "TLSVigil: terminal com um certificado e um domínio OK, dois certificados INVÁLIDO e o resumo 4 verificados: 2 precisam de atenção. Saiba que um certificado ou domínio vai vencer antes que seus visitantes percebam.",
  },
  nome: "TLSVigil",
  navegacao: {
    como: "Como funciona",
    aviso: "O aviso",
    faz: "O que ele faz",
    instalar: "Instalar",
  },
  topo: {
    titulo: "Saiba que um certificado ou domínio vai vencer antes que seus visitantes percebam.",
    apoio:
      "Confere todo dia, no GitHub Actions do seu repositório, quantos dias faltam para vencer cada certificado TLS e cada domínio, e abre uma issue quando algo pede atenção. Sem servidor para manter e sem token para criar.",
    fina: "Python 3.12 ou mais novo, com pipx ou uv · Sem dependências de execução · Apache-2.0",
    usarModelo: "Usar o modelo",
    comoFunciona: "Como funciona",
    comando: "pipx install tlsvigil",
  },
  terminal: {
    rotulo: "Exemplo de saída no terminal",
    titulo: "Saída · example.com e dois hosts de teste do badssl.com, feitos para falhar",
    comando: "tlsvigil check --lang pt-BR",
  },
  como: {
    titulo: "Como funciona",
    lead: "Três passos, todos no GitHub, sem instalar nada na sua máquina. A conferência roda no GitHub Actions do seu próprio repositório.",
    rotuloPasso: "Passo",
    marketplace: "Action do TLSVigil no GitHub Marketplace",
    passos: {
      "1": {
        titulo: "Crie o repositório pelo modelo",
        texto:
          "No repositório-modelo (em inglês), clique em <strong>Use this template</strong> e depois em <strong>Create a new repository</strong>, público ou privado. Não faça fork: num fork, a conferência diária começa desligada. O workflow do modelo usa a {marketplace}.",
      },
      "2": {
        titulo: "Liste o que conferir",
        texto:
          "No <code>tlsvigil.toml</code>, ponha os hosts em <code>hosts</code> e os domínios em <code>names</code>, e faça o commit na <code>main</code>. O commit já dispara a primeira conferência; depois, ela roda uma vez por dia.",
      },
      "3": {
        titulo: "Acompanhe o repositório",
        texto:
          "No repositório, escolha <strong>Watch</strong> → <strong>All Activity</strong>: o GitHub só avisa da issue quem acompanha o repositório. Telegram e e‑mail são canais extras, opcionais, explicados na seção seguinte.",
      },
    },
  },
  aviso: {
    titulo: "O aviso",
    lead: "Uma issue só, no seu repositório: aberta quando algo pede atenção, atualizada nas execuções seguintes e fechada quando tudo volta ao normal. Usa a permissão que o workflow já tem (o <code>GITHUB_TOKEN</code>). Um host que não responde uma vez não vira aviso; só na segunda execução seguida.",
    selo: "Aberta",
    origem: "issue no seu repositório · github-actions[bot]",
    legenda:
      "A issue que o TLSVigil abriria para a conferência do terminal acima: o título e o texto saíram da própria ferramenta.",
    canais: {
      rotulo: "Opcional",
      titulo: "Também no Telegram e por e‑mail",
      texto:
        "O mesmo aviso pode chegar também no Telegram, por um bot seu, ou por e‑mail, pelo seu servidor de envio (SMTP). Cada canal só recebe mensagem quando há novidade: um aviso novo, uma mudança, um lembrete conforme o vencimento se aproxima e o fim do aviso. Para ligar um canal, acrescente-o no <code>tlsvigil.toml</code> e guarde o token ou a senha nos segredos do repositório.",
      link: "Como ligar os canais",
    },
  },
  faz: {
    titulo: "O que ele faz",
    grupos: {
      "1": {
        titulo: "O que ele confere",
        intro:
          "Duas datas que, quando passam, deixam o site fora do alcance dos visitantes. O TLSVigil avisa antes, mesmo quando a renovação automática falha sem ninguém perceber.",
        itens: {
          "1": {
            titulo: "O certificado de cada host",
            texto:
              "Quantos dias faltam para vencer, e se ele falha na verificação: vencido, emitido para outro nome ou sem a assinatura de uma autoridade que o navegador reconhece. Um certificado INVÁLIDO entra no aviso na hora, mesmo longe do vencimento.",
          },
          "2": {
            titulo: "O registro de cada domínio",
            texto:
              "Quantos dias faltam para vencer o registro, pela consulta ao serviço público de registro do domínio (RDAP).",
          },
          "3": {
            titulo: "Os limites do aviso",
            texto:
              "Avisa quando faltam menos de 14 dias para o certificado vencer e menos de 30 para o domínio; você muda cada limite no <code>tlsvigil.toml</code>.",
          },
          "4": {
            titulo: "Também no terminal",
            texto:
              "<code>tlsvigil check</code> lê o mesmo <code>tlsvigil.toml</code>, ou confere sem arquivo com <code>--host</code> e <code>--domain</code>, e sai em JSON com <code>--json</code>. O código de saída é 1 quando algo pede atenção, o que serve para scripts e CI.",
          },
        },
      },
      "2": {
        titulo: "O que ele garante",
        intro: "A conferência só observa, e roda onde você escolhe.",
        itens: {
          "1": {
            titulo: "Só observa",
            texto:
              "Uma conexão TLS com cada host, como a de um navegador, e uma consulta ao registro público do domínio. Sem tentativa de ataque, sem login, e nada passa por um servidor do projeto.",
          },
          "2": {
            titulo: "Seus segredos ficam protegidos",
            texto:
              "Tokens e senhas vêm dos segredos do repositório (no terminal, de variáveis de ambiente), nunca do <code>tlsvigil.toml</code>, e não chegam à saída, ao log nem à issue. A senha do e‑mail só vai a um servidor que aceita conexão cifrada e tem certificado válido.",
          },
          "3": {
            titulo: "Atualizações sem surpresa",
            texto:
              "O comando, as flags, os códigos de saída, as chaves do <code>tlsvigil.toml</code>, as entradas da Action, o JSON e a issue só mudam quando o primeiro número da versão muda (de 1.x para 2.0). O texto das mensagens fica fora dessa garantia.",
          },
        },
      },
    },
  },
  limites: {
    titulo: "O que ele não faz",
    texto:
      "Não percebe um certificado revogado, isto é, cancelado pela autoridade antes do vencimento. Não confere o certificado de servidores de e‑mail que usam STARTTLS (portas 25, 587 e 143) e não consulta o vencimento de domínios cujo final não oferece RDAP, como .de, .io e .eu. No GitHub Actions, só alcança o que está aberto na internet. Não avisa se o site sai do ar: não é monitor de disponibilidade. A conferência diária roda num horário aproximado, porque o GitHub não garante a hora do agendamento.",
  },
  final: {
    titulo: "Código aberto, licença Apache-2.0.",
    texto: "Gratuito para usar, estudar e modificar, inclusive em projetos comerciais.",
    docs: "Ler a documentação",
  },
} satisfies Dicionario;

const en: TextosPagina = {
  meta: {
    titulo: "TLSVigil: TLS certificate and domain expiry monitor",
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
    titulo: "Hear about an expiring certificate or domain before your visitors do.",
    apoio:
      "It checks every day, in your repository's GitHub Actions, how many days each TLS certificate and each domain has left, and opens an issue when something needs attention. No server to maintain and no token to create.",
    fina: "Python 3.12 or newer, with pipx or uv · No runtime dependencies · Apache-2.0",
    usarModelo: "Use the template",
    comoFunciona: "How it works",
    comando: "pipx install tlsvigil",
  },
  terminal: {
    rotulo: "Terminal output example",
    titulo: "Output · example.com and two badssl.com test hosts, built to fail",
    comando: "tlsvigil check",
  },
  como: {
    titulo: "How it works",
    lead: "Three steps, all on GitHub, with nothing to install on your machine. The check runs on your own repository's GitHub Actions.",
    rotuloPasso: "Step",
    marketplace: "TLSVigil Action on the GitHub Marketplace",
    passos: {
      "1": {
        titulo: "Create the repository from the template",
        texto:
          "In the template repository, click <strong>Use this template</strong>, then <strong>Create a new repository</strong>, public or private. Do not fork it: in a fork, the daily check starts turned off. The template's workflow uses the {marketplace}.",
      },
      "2": {
        titulo: "List what to check",
        texto:
          "In <code>tlsvigil.toml</code>, put the hosts in <code>hosts</code> and the domains in <code>names</code>, and commit to <code>main</code>. The commit runs the first check right away; after that, it runs once a day.",
      },
      "3": {
        titulo: "Watch the repository",
        texto:
          "In the repository, choose <strong>Watch</strong> → <strong>All Activity</strong>: GitHub only tells people who watch the repository about the issue. Telegram and email are optional extra channels, explained in the next section.",
      },
    },
  },
  aviso: {
    titulo: "The alert",
    lead: "A single issue in your repository: opened when something needs attention, updated on the next runs and closed when everything is back to normal. It uses the permission the workflow already has (the <code>GITHUB_TOKEN</code>). A host that does not answer once is not an alert; it becomes one only on the second run in a row.",
    selo: "Open",
    origem: "issue in your repository · github-actions[bot]",
    legenda:
      "The issue TLSVigil would open for the check in the terminal above: the title and text were generated by the tool itself.",
    canais: {
      rotulo: "Optional",
      titulo: "Also on Telegram and by email",
      texto:
        "The same alert can also reach you on Telegram, through your own bot, or by email, through your own mail server (SMTP). Each channel gets a message only when there is news: a new alert, a change, a reminder as the expiry date approaches and the end of the alert. To turn on a channel, add it to <code>tlsvigil.toml</code> and store the token or password in the repository secrets.",
      link: "How to turn on a channel",
    },
  },
  faz: {
    titulo: "What it does",
    grupos: {
      "1": {
        titulo: "What it checks",
        intro:
          "Two dates that, once they pass, put the site out of your visitors' reach. TLSVigil warns you first, even when automatic renewal fails without anyone noticing.",
        itens: {
          "1": {
            titulo: "Each host's certificate",
            texto:
              "How many days it has left, and whether it fails verification: expired, issued for another name or not signed by an authority the browser recognizes. An INVALID certificate goes into the alert right away, even far from its expiry date.",
          },
          "2": {
            titulo: "Each domain's registration",
            texto:
              "How many days the registration has left, from the domain's public registration service (RDAP).",
          },
          "3": {
            titulo: "Alert thresholds",
            texto:
              "It warns when fewer than 14 days are left before a certificate expires and fewer than 30 for a domain; you can change each threshold in <code>tlsvigil.toml</code>.",
          },
          "4": {
            titulo: "Also in the terminal",
            texto:
              "<code>tlsvigil check</code> reads the same <code>tlsvigil.toml</code>, or checks without a file using <code>--host</code> and <code>--domain</code>, and outputs JSON with <code>--json</code>. The exit code is 1 when something needs attention, for use in scripts and CI.",
          },
        },
      },
      "2": {
        titulo: "What it guarantees",
        intro: "The check only observes, and it runs where you choose.",
        itens: {
          "1": {
            titulo: "Observation only",
            texto:
              "One TLS connection to each host, like a browser's, and one query to the domain's public registry. No attack attempts, no login, and nothing goes through a project server.",
          },
          "2": {
            titulo: "Your secrets stay protected",
            texto:
              "Tokens and passwords come from the repository secrets (in the terminal, from environment variables), never from <code>tlsvigil.toml</code>, and never reach the output, the log or the issue. The email password only goes to a server that accepts an encrypted connection and has a valid certificate.",
          },
          "3": {
            titulo: "Updates without surprises",
            texto:
              "The command, the flags, the exit codes, the <code>tlsvigil.toml</code> keys, the Action inputs, the JSON and the issue only change when the first number of the version changes (from 1.x to 2.0). The wording of messages is not covered by this guarantee.",
          },
        },
      },
    },
  },
  limites: {
    titulo: "What it does not do",
    texto:
      "It does not notice a revoked certificate, that is, one cancelled by the authority before it expires. It does not check the certificate of mail servers that use STARTTLS (ports 25, 587 and 143), and does not query the expiry of domains whose extension offers no RDAP, such as .de, .io and .eu. On GitHub Actions, it only reaches what is open to the internet. It does not tell you when the site goes down: it is not an uptime monitor. The daily check runs at an approximate time, because GitHub does not guarantee the time of a scheduled run.",
  },
  final: {
    titulo: "Open source, Apache-2.0 license.",
    texto: "Free to use, study and modify, including in commercial projects.",
    docs: "Read the docs",
  },
};

/** Textos da página por idioma. */
export const textos: Record<Idioma, TextosPagina> = { pt, en };
