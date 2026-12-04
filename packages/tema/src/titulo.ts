/**
 * @file Fim do título: separa o grupo de palavras que o dicionário colou para não sobrar uma sozinha.
 *
 * Os títulos do topo terminam com espaço não separável (U+00A0) entre as últimas palavras, para a
 * quebra cair na frase e não deixar uma palavra sozinha na última linha. Numa tela de 320 px, porém,
 * o grupo colado pode ser mais largo que a coluna ("visitantes percebam." mede 329 px numa coluna de
 * 280) e a página passa a rolar de lado (WCAG 1.4.10). O `Topo.astro` põe o grupo num `span` que só
 * fica junto de 360 px para cima; esta função faz a separação, sem DOM, por isso testável.
 */

/** Espaço não separável, o que o dicionário usa para colar as últimas palavras do título. */
const ESPACO_NAO_SEPARAVEL = " ";

/** O título dividido em duas partes, que juntas formam o mesmo texto lido. */
export interface TituloSeparado {
  /** O começo do título, até o espaço comum antes do grupo colado (inclusive). */
  inicio: string;
  /** O grupo colado, com espaços comuns no lugar dos não separáveis; vazio se não há grupo. */
  fim: string;
}

/**
 * Separa o grupo de palavras coladas por espaço não separável no fim do título.
 *
 * O grupo começa na palavra antes do último espaço não separável e vai até o fim. Sem esse espaço,
 * o título volta inteiro em `inicio`.
 *
 * @param titulo - o título como está no dicionário
 * @returns o começo e o grupo final, este com espaços comuns
 */
export function separarFinal(titulo: string): TituloSeparado {
  const ultimo = titulo.lastIndexOf(ESPACO_NAO_SEPARAVEL);
  if (ultimo < 0) return { inicio: titulo, fim: "" };
  const comeco = titulo.lastIndexOf(" ", ultimo) + 1;
  return {
    inicio: titulo.slice(0, comeco),
    fim: titulo.slice(comeco).replaceAll(ESPACO_NAO_SEPARAVEL, " "),
  };
}
