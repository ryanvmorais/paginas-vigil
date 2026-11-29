/**
 * @file A issue que o TLSVigil abre no repositório, por idioma, para a mesma conferência do terminal.
 *
 * Título e corpo saíram das funções da própria ferramenta que montam a issue (1.0.0), aplicadas ao
 * resultado da conferência de `terminais.ts` (ver `specs/007-pagina-tlsvigil/fatos.md`, ADR-3 e ADR-4 do
 * design); nada foi enviado ao GitHub. O texto é da ferramenta: muda só se a conferência for refeita. O
 * corpo em Markdown vira campos (a abertura, uma entrada por item da lista e a nota final) para o
 * `Issue.astro` os escrever como texto da página; o marcador `<!-- tlsvigil -->` do corpo não aparece no
 * GitHub e fica de fora. `issue.test.ts` confere que as entradas são as linhas do terminal que pedem
 * atenção.
 */

import type { Idioma } from "@paginas-vigil/tema/idiomas";

/** Uma entrada da issue: o rótulo do estado, o host e o que está errado, como a ferramenta os escreve. */
export interface EntradaIssue {
  rotulo: string;
  host: string;
  texto: string;
}

/** A issue de um idioma. */
export interface Issue {
  titulo: string;
  abertura: string;
  entradas: EntradaIssue[];
  nota: string;
}

/** A issue por idioma. */
export const issue: Record<Idioma, Issue> = {
  pt: {
    titulo: "TLSVigil: 2 entradas precisam de atenção",
    abertura: "O TLSVigil encontrou estas entradas que precisam de atenção na última execução:",
    entradas: [
      {
        rotulo: "INVÁLIDO",
        host: "expired.badssl.com:443",
        texto: "certificado não passou na verificação: vencido",
      },
      {
        rotulo: "INVÁLIDO",
        host: "wrong.host.badssl.com:443",
        texto: "certificado não passou na verificação: o certificado não é deste host",
      },
    ],
    nota: "O TLSVigil reescreve esta issue a cada execução e a fecha quando nada precisa de atenção. Fechá-la à mão interrompe as atualizações até que algo mude.",
  },
  en: {
    titulo: "TLSVigil: 2 entries need attention",
    abertura: "TLSVigil found these entries in need of attention on its last run:",
    entradas: [
      {
        rotulo: "INVALID",
        host: "expired.badssl.com:443",
        texto: "certificate failed verification: expired",
      },
      {
        rotulo: "INVALID",
        host: "wrong.host.badssl.com:443",
        texto: "certificate failed verification: the certificate is not for this host",
      },
    ],
    nota: "TLSVigil rewrites this issue on every run and closes it when nothing needs attention. Closing it by hand stops the updates until something changes.",
  },
};
