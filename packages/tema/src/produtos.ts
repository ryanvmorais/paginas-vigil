/**
 * @file Os produtos que têm página: identificador, nome e endereço de cada site, numa lista só.
 *
 * O tipo do produto do layout (que escolhe o acento de cor), o rodapé de cada site (que lista os outros)
 * e o `verificar-dist` (que confere o rodapé no HTML gerado) leem esta lista, para um site novo entrar
 * num lugar só e os rodapés manterem a mesma ordem (spec 007, ADR-1). O endereço de cada item é o `site`
 * do `astro.config.mjs` do app de mesmo nome; um teste do repositório confere que os dois batem.
 *
 * Os `import` levam a extensão `.ts` porque o `verificar-dist` (Node, sem bundler) também carrega este
 * módulo, e o Node só resolve um caminho relativo com a extensão escrita.
 */

import { caminhoNoIdioma } from "./caminhos.ts";
import type { Idioma } from "./idiomas.ts";

/** Os sites, na ordem em que o rodapé os lista; o endereço vai sem barra final. */
export const PRODUTOS = [
  { id: "webvigil", nome: "WebVigil", endereco: "https://webvigil.ryanmorais.com.br" },
  { id: "mailvigil", nome: "MailVigil", endereco: "https://mailvigil.ryanmorais.com.br" },
  { id: "tlsvigil", nome: "TLSVigil", endereco: "https://tlsvigil.ryanmorais.com.br" },
] as const;

/** Identificador de um dos produtos de `PRODUTOS`. */
export type Produto = (typeof PRODUTOS)[number]["id"];

/** Um link para outro produto: o nome e o endereço da página inicial no idioma. */
export interface LinkProduto {
  nome: string;
  href: string;
}

/**
 * Lista os outros produtos, para o rodapé de um site.
 *
 * @param produto - produto da página, que fica de fora da lista
 * @param idioma - idioma da página; cada link leva à página inicial do outro site nesse idioma
 * @returns os outros produtos, na ordem de `PRODUTOS`
 */
export function outrosProdutos(produto: Produto, idioma: Idioma): LinkProduto[] {
  const inicio = caminhoNoIdioma("/", idioma);
  return PRODUTOS.filter(({ id }) => id !== produto).map(({ nome, endereco }) => ({
    nome,
    href: `${endereco}${inicio}`,
  }));
}
