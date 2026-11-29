/**
 * @file Saída do terminal da página do TLSVigil, como HTML.
 *
 * Saída real do `tlsvigil check` 1.0.0, com os limites padrão, sobre o `tlsvigil.toml` do exemplo: os
 * certificados de `example.com` e de dois hosts de teste do badssl.com (`expired` e `wrong.host`) e o
 * domínio `example.com` (ver `specs/007-pagina-tlsvigil/fatos.md`, ADR-3 do design). Os dois idiomas saem
 * da mesma conferência: o português vem de `--lang pt-BR` e leva acentos, como no terminal do visitante.
 * Os dias que faltam são os do dia da conferência e mudam quando ela é refeita, junto com `issue.ts`.
 * As classes `t-*` (cor) e as tags `<b>` e `<i>` são as do `terminal.css` do tema; a ferramenta imprime
 * sem cor, e a cor só destaca o estado. O HTML é nosso e entra por `set:html`; o comando digitado fica em
 * `textos.ts`. Sem a linha do comando: o `Terminal` a escreve.
 */

import type { Idioma } from "@paginas-vigil/tema/idiomas";

const SAIDA_PT = [
  '<span class="t-ok">OK</span>            example.com:443            certificado vence em 85 dias (2027-02-22)',
  '<span class="t-bad t-b">INVÁLIDO</span>      expired.badssl.com:443     certificado não passou na verificação: vencido',
  '<span class="t-bad t-b">INVÁLIDO</span>      wrong.host.badssl.com:443  certificado não passou na verificação: o certificado não é deste host',
  '<span class="t-ok">OK</span>            example.com                domínio vence em 257 dias (2027-08-13)',
  "",
  "<b>4 verificados: 2 precisam de atenção.</b>",
  "",
  '<span class="t-dim">$</span> echo $?',
  "1",
].join("\n");

const SAIDA_EN = [
  '<span class="t-ok">OK</span>        example.com:443            certificate expires in 85 days (2027-02-22)',
  '<span class="t-bad t-b">INVALID</span>   expired.badssl.com:443     certificate failed verification: expired',
  '<span class="t-bad t-b">INVALID</span>   wrong.host.badssl.com:443  certificate failed verification: the certificate is not for this host',
  '<span class="t-ok">OK</span>        example.com                domain expires in 257 days (2027-08-13)',
  "",
  "<b>4 checked: 2 need attention.</b>",
  "",
  '<span class="t-dim">$</span> echo $?',
  "1",
].join("\n");

/** Saída do terminal por idioma. */
export const saidaTerminal: Record<Idioma, string> = { pt: SAIDA_PT, en: SAIDA_EN };
