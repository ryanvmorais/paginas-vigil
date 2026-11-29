/**
 * @file Testes da issue da página do TLSVigil: ela e o terminal contam a mesma história.
 *
 * O terminal e a issue vêm da mesma conferência (ADR-3 e ADR-4 da spec 007). Se um dos dois for refeito
 * sem o outro, a página mostraria hosts ou estados diferentes nos dois blocos; este teste lê as linhas do
 * terminal e confere que a issue lista exatamente as que pedem atenção, na mesma ordem e com as mesmas
 * palavras, e que o título e o resumo do terminal dão o mesmo número. O texto do terminal é lido pelo DOM do
 * happy-dom, como o navegador o mostra (tags fora, entidades decodificadas), e não por um `replace` de tags.
 *
 * @vitest-environment happy-dom
 */

import { readFileSync } from "node:fs";
import { join } from "node:path";

import { IDIOMAS } from "@paginas-vigil/tema/idiomas";
import { describe, expect, it } from "vitest";

import { issue } from "./issue";
import { saidaTerminal } from "./terminais";

/** O rótulo do estado em que nada pede atenção, igual nos dois idiomas. */
const ROTULO_OK = "OK";

/** As linhas do terminal como o visitante as lê, até a linha em branco que separa o resumo. */
const linhasDoTerminal = (saida: string) => {
  // Um `<template>` interpreta o HTML sem executar nada nem carregar recurso.
  const modelo = document.createElement("template");
  modelo.innerHTML = saida;
  const texto = modelo.content.textContent ?? "";
  const [itens = "", resto = ""] = texto.split("\n\n");
  return { itens: itens.split("\n"), resumo: resto.split("\n")[0] ?? "" };
};

/** Rótulo, host e texto de uma linha do terminal: colunas separadas por dois espaços ou mais. */
const colunas = (linha: string) => {
  const achado = /^(\S+) {2,}(\S+) {2,}(.+)$/.exec(linha);
  expect(achado, `linha do terminal fora do formato: ${linha}`).not.toBeNull();
  const [, rotulo = "", host = "", texto = ""] = achado!;
  return { rotulo, host, texto };
};

/** Os números de um texto, na ordem: "4 verificados: 2 precisam…" dá 4 e 2. */
const numeros = (texto: string) => [...texto.matchAll(/\d+/g)].map((achado) => Number(achado[0]));

describe.each(IDIOMAS)("issue e terminal em %s", (idioma) => {
  const { itens, resumo } = linhasDoTerminal(saidaTerminal[idioma]);
  const daIssue = issue[idioma];

  it("lista na issue as linhas do terminal que pedem atenção, na mesma ordem", () => {
    const emAtencao = itens.map(colunas).filter(({ rotulo }) => rotulo !== ROTULO_OK);
    // Controle positivo: o exemplo tem linhas OK e linhas em atenção, então o filtro rodou nos dois lados.
    expect(emAtencao.length).toBeGreaterThan(0);
    expect(emAtencao.length).toBeLessThan(itens.length);
    expect(daIssue.entradas).toEqual(emAtencao);
  });

  it("dá no título e no resumo do terminal o número de entradas em atenção", () => {
    const total = daIssue.entradas.length;
    expect(numeros(daIssue.titulo)).toEqual([total]);
    // O resumo diz quantos foram verificados e quantos pedem atenção: "4 verificados: 2 precisam…".
    expect(numeros(resumo)).toEqual([itens.length, total]);
  });
});

describe("cabeça da issue no Issue.astro", () => {
  // O build do Astro tira o espaço entre duas tags em linhas separadas, e sem ele o leitor de tela lê o
  // selo e a origem como uma palavra só ("Abertaissue no seu repositório"). O espaço explícito entre as
  // duas `<span>` é o que separa as palavras.
  it("separa o selo da origem com um espaço no texto", () => {
    const componente = readFileSync(
      join(import.meta.dirname, "componentes", "Issue.astro"),
      "utf8",
    );
    // Entre as duas `<span>` pode haver um comentário JSX antes do espaço.
    expect(componente).toMatch(
      /\{selo\}<\/span>\s*(\{\/\*[\s\S]*?\*\/\}\s*)?\{" "\}\s*<span class="origem">/,
    );
  });

  // Num contêiner flex, o espaço entre dois itens some do desenho, e o Chrome monta o texto do leitor de
  // tela a partir do desenho: com o espaço no HTML, o NVDA ainda lia "Openissue".
  it("mantém a linha do selo em fluxo de texto, não em flex nem grid", () => {
    const componente = readFileSync(
      join(import.meta.dirname, "componentes", "Issue.astro"),
      "utf8",
    );
    const regra = componente
      .slice(componente.indexOf("<style>"))
      .match(/\n\s*\.linha\s*\{([^}]*)\}/);
    expect(regra, "a regra .linha do <style> do Issue.astro").not.toBeNull();
    expect(regra?.[1]).not.toMatch(/display\s*:\s*(inline-)?(flex|grid)/);
  });
});
