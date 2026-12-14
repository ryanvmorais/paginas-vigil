/**
 * @file Teste das quebras de linha que a página não pode fazer: o título que estoura a 320 px, o
 * rótulo do menu em duas linhas e o número separado da unidade.
 *
 * O título do topo cola as últimas palavras com espaço não separável; a 320 px o grupo colado é
 * mais largo que a coluna e a página rolava de lado (WCAG 1.4.10). O `Topo.astro` o põe num
 * `span.junto` que só fica junto de 360 px para cima. A navegação do `Cabecalho.astro` aperta o
 * espaço entre os itens de 720 a 800 px, onde o rótulo em português não cabia. Este teste lê os
 * componentes, porque o Vitest não renderiza a página; a largura em si só aparece num navegador
 * estreito. Os dicionários são lidos como objetos: cada texto que o visitante vê é percorrido em
 * busca de número e unidade separados por espaço comum, que deixa o "4" no fim de uma linha e
 * "horas" na seguinte.
 */

import { readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { textos as textosMailvigil } from "../apps/mailvigil/src/textos";
import { textos as textosTlsvigil } from "../apps/tlsvigil/src/textos";
import { textos as textosWebvigil } from "../apps/webvigil/src/textos";
import { textos as textosTema } from "../packages/tema/src/textos";

const RAIZ = join(import.meta.dirname, "..");

const TOPO = readFileSync(
  join(RAIZ, "packages", "tema", "src", "componentes", "Topo.astro"),
  "utf8",
);

/** O bloco `<style>` do componente, sem o frontmatter nem a marcação. */
const ESTILO_TOPO = TOPO.slice(TOPO.indexOf("<style>"));

const CABECALHO = readFileSync(
  join(RAIZ, "packages", "tema", "src", "componentes", "Cabecalho.astro"),
  "utf8",
);

/** O mesmo recorte, do cabeçalho. */
const ESTILO_CABECALHO = CABECALHO.slice(CABECALHO.indexOf("<style>"));

/** Número seguido de espaço comum e de uma unidade de tempo ou de tamanho. */
const NUMERO_E_UNIDADE =
  /\d+ (?:dias?|days?|horas?|hours?|minutos?|minutes?|segundos?|seconds?|KB|MB|GB|ms)\b/;

/** Todos os textos de um dicionário, com o caminho de cada um, para a mensagem de erro. */
function textosDe(valor: unknown, caminho: string): Array<[string, string]> {
  if (typeof valor === "string") return [[caminho, valor]];
  if (valor && typeof valor === "object") {
    return Object.entries(valor).flatMap(([chave, filho]) =>
      textosDe(filho, `${caminho}.${chave}`),
    );
  }
  return [];
}

const DICIONARIOS = {
  webvigil: textosWebvigil,
  mailvigil: textosMailvigil,
  tlsvigil: textosTlsvigil,
  tema: textosTema,
};

describe("título do topo", () => {
  it("renderiza o grupo final num span.junto, separado por separarFinal", () => {
    expect(TOPO).toMatch(/import \{ separarFinal \} from "\.\.\/titulo";/);
    expect(TOPO).toMatch(
      /<h1>\s*\{inicio\}\s*\{fim && <span class="junto">\{fim\}<\/span>\}\s*<\/h1>/,
    );
  });

  it("mantém o grupo junto e o solta só abaixo de 360 px", () => {
    expect(ESTILO_TOPO).toMatch(/\n {2}\.junto \{\s*white-space: nowrap;\s*\}/);
    expect(ESTILO_TOPO).toMatch(
      /@media \(max-width: 359px\) \{\s*\.junto \{\s*white-space: normal;\s*\}\s*\}/,
    );
  });
});

describe("navegação do cabeçalho", () => {
  it("aperta o espaço entre os itens só de 720 a 800 px, depois da regra geral", () => {
    const geral = ESTILO_CABECALHO.search(/\n {2}\.navegacao \{[^}]*\bgap: 24px;[^}]*\}/);
    const faixa = ESTILO_CABECALHO.search(
      /@media \(min-width: 720px\) and \(max-width: 799\.98px\) \{\s*\.navegacao \{\s*gap: 16px;\s*\}\s*\}/,
    );
    expect(geral, "a regra geral, com 24 px").toBeGreaterThan(-1);
    // As duas têm a mesma especificidade: a faixa só vale se vier depois.
    expect(faixa, "a regra da faixa, com 16 px").toBeGreaterThan(geral);
  });
});

describe("número e unidade", () => {
  it("a busca acha o caso que deve barrar e aceita o espaço não separável", () => {
    expect(NUMERO_E_UNIDADE.test("prazo (4 horas por padrão")).toBe(true);
    expect(NUMERO_E_UNIDADE.test("prazo (4 horas por padrão")).toBe(false);
  });

  it("percorre os textos dos dicionários, inclusive os que têm número e unidade", () => {
    const todos = Object.entries(DICIONARIOS).flatMap(([nome, dic]) => textosDe(dic, nome));
    expect(todos.length).toBeGreaterThan(200);
    expect(todos.some(([, texto]) => texto.includes("4 horas"))).toBe(true);
    expect(todos.some(([, texto]) => texto.includes("14 days"))).toBe(true);
  });

  it.each(Object.entries(DICIONARIOS))(
    "%s não separa número e unidade com espaço comum",
    (nome, dic) => {
      const separados = textosDe(dic, nome).filter(([, texto]) => NUMERO_E_UNIDADE.test(texto));
      expect(separados.map(([caminho]) => caminho)).toEqual([]);
    },
  );
});
