/**
 * @file Teste do alto contraste do Windows: o botão de copiar e o idioma atual não podem sumir.
 *
 * Com `forced-colors: active`, o navegador troca as cores pelas do sistema e apaga fundos e sombras
 * (WCAG 1.4.11). O botão "Copiar" era desenhado só com fundo e virava texto solto; o traço do idioma
 * atual era uma sombra e sumia. A borda sobrevive, pintada com a cor do sistema. Este teste lê o CSS
 * dos componentes, porque o Vitest não renderiza a página nem emula o modo; o efeito em si só aparece
 * num navegador com o alto contraste ligado.
 */

import { readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

const COMPONENTES = join(import.meta.dirname, "..", "packages", "tema", "src", "componentes");

/** O bloco `<style>` de um componente do tema. */
function estiloDe(arquivo: string): string {
  const fonte = readFileSync(join(COMPONENTES, arquivo), "utf8");
  return fonte.slice(fonte.indexOf("<style>"));
}

/** As declarações da primeira regra cujo seletor é exatamente `seletor`, no nível do bloco. */
function regra(estilo: string, seletor: string): string {
  const escapado = seletor.replaceAll(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const achado = estilo.match(new RegExp(`\\n {2}${escapado} \\{([^}]*)\\}`));
  expect(achado, `a regra ${seletor}`).not.toBeNull();
  return achado![1];
}

describe("alto contraste", () => {
  it("o botão de copiar tem borda, transparente fora do alto contraste", () => {
    const botao = regra(estiloDe("Comando.astro"), "button");
    expect(botao).toMatch(/\bborder: 1px solid transparent;/);
    expect(botao).not.toMatch(/\bborder: (0|none);/);
  });

  it("a borda do botão não muda a largura: a folga lateral perde o mesmo 1 px", () => {
    expect(regra(estiloDe("Comando.astro"), "button")).toMatch(/\bpadding: 0 13px;/);
  });

  it("o idioma atual troca a sombra por uma borda no alto contraste", () => {
    const estilo = estiloDe("SeletorIdioma.astro");
    expect(regra(estilo, '.idioma[aria-current="page"]')).toMatch(/box-shadow: inset/);
    const bloco = estilo.match(/@media \(forced-colors: active\) \{([\s\S]*?)\n {2}\}/);
    expect(bloco, "o bloco @media (forced-colors: active)").not.toBeNull();
    expect(bloco![1]).toMatch(
      /\.idioma\[aria-current="page"\] \{[^}]*border-bottom: 2px solid CanvasText;[^}]*\}/,
    );
  });
});
