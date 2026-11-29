/**
 * @file Testes da lista dos produtos (`PRODUTOS`) e dos links do rodapé (`outrosProdutos`).
 */

import { describe, expect, it } from "vitest";

import { IDIOMAS } from "./idiomas";
import { PRODUTOS, outrosProdutos } from "./produtos";

describe("PRODUTOS", () => {
  it("lista os três sites na ordem do rodapé", () => {
    expect(PRODUTOS.map(({ id }) => id)).toEqual(["webvigil", "mailvigil", "tlsvigil"]);
  });

  it("guarda cada endereço em https, no domínio-pai e sem barra final", () => {
    for (const { id, endereco } of PRODUTOS) {
      expect(endereco).toBe(`https://${id}.ryanmorais.com.br`);
    }
  });
});

describe("outrosProdutos", () => {
  it("devolve os outros dois, na ordem da lista, sem o próprio", () => {
    expect(outrosProdutos("webvigil", "pt").map(({ nome }) => nome)).toEqual([
      "MailVigil",
      "TLSVigil",
    ]);
    expect(outrosProdutos("mailvigil", "pt").map(({ nome }) => nome)).toEqual([
      "WebVigil",
      "TLSVigil",
    ]);
    expect(outrosProdutos("tlsvigil", "pt").map(({ nome }) => nome)).toEqual([
      "WebVigil",
      "MailVigil",
    ]);
  });

  it("nunca inclui o próprio produto, em nenhum idioma", () => {
    for (const { id, nome } of PRODUTOS) {
      for (const idioma of IDIOMAS) {
        const links = outrosProdutos(id, idioma);
        expect(links).toHaveLength(PRODUTOS.length - 1);
        expect(links.map((link) => link.nome)).not.toContain(nome);
      }
    }
  });

  it("leva à página inicial do outro site no idioma da página", () => {
    expect(outrosProdutos("tlsvigil", "pt")).toEqual([
      { nome: "WebVigil", href: "https://webvigil.ryanmorais.com.br/" },
      { nome: "MailVigil", href: "https://mailvigil.ryanmorais.com.br/" },
    ]);
    expect(outrosProdutos("tlsvigil", "en")).toEqual([
      { nome: "WebVigil", href: "https://webvigil.ryanmorais.com.br/en/" },
      { nome: "MailVigil", href: "https://mailvigil.ryanmorais.com.br/en/" },
    ]);
  });
});
