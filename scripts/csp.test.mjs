/**
 * @file Testes de `politicaCsp` e `urlPermitida`, a política de segurança de conteúdo do deploy.
 *
 * Conferem o que a spec 003 exige da CSP (RF-09, RNF-01): sem medição, nenhum domínio externo; com
 * medição, só o domínio do `gtag.js` para script e os hosts do Google Analytics para o resto; em
 * nenhum caso `unsafe-inline`, `unsafe-eval` ou o curinga `*` sozinho.
 */

// @ts-check

import { describe, expect, it } from "vitest";

import { validarIdMedicao } from "../packages/tema/src/medicao.ts";
import { medicaoValida, politicaCsp, urlPermitida } from "./csp.mjs";

const DIRETIVAS_FECHADAS = [
  "default-src",
  "base-uri",
  "form-action",
  "object-src",
  "frame-ancestors",
];

// Todas as fontes de todas as diretivas, de um modo, em uma lista só.
const todasAsFontes = (medicao) => Object.values(politicaCsp({ medicao }).diretivas).flat();

describe("politicaCsp: com medição", () => {
  const { diretivas } = politicaCsp({ medicao: true });

  it("libera para script só 'self' e o domínio do gtag.js", () => {
    expect(diretivas["script-src"]).toEqual(["'self'", "https://www.googletagmanager.com"]);
  });

  // As listas exatas (a da documentação de CSP estrita do Google): um host a menos quebra a medição
  // em silêncio, e um a mais abre a página para quem não precisa.
  it("libera para imagem só 'self' e os hosts do Google Analytics nomeados", () => {
    expect(diretivas["img-src"]).toEqual([
      "'self'",
      "https://*.google-analytics.com",
      "https://*.googletagmanager.com",
    ]);
  });

  it("libera para conexão só os hosts do Google Analytics nomeados", () => {
    expect(diretivas["connect-src"]).toEqual([
      "https://*.google-analytics.com",
      "https://*.analytics.google.com",
      "https://*.googletagmanager.com",
    ]);
  });

  it("mantém estilo e fonte só do próprio site", () => {
    expect(diretivas["style-src"]).toEqual(["'self'"]);
    expect(diretivas["font-src"]).toEqual(["'self'"]);
  });
});

describe("politicaCsp: sem medição", () => {
  const { diretivas } = politicaCsp({ medicao: false });

  it("não lista domínio externo em nenhuma diretiva", () => {
    for (const fonte of todasAsFontes(false)) {
      expect(fonte).not.toMatch(/:\/\/|\*/);
    }
  });

  it("deixa o script só do próprio site e fecha a conexão", () => {
    expect(diretivas["script-src"]).toEqual(["'self'"]);
    expect(diretivas["connect-src"]).toEqual(["'none'"]);
  });

  it("deixa a imagem só do próprio site, sem data:", () => {
    expect(diretivas["img-src"]).toEqual(["'self'"]);
  });
});

describe("politicaCsp: nos dois modos", () => {
  it.each([true, false])("nunca libera inline, eval nem curinga (medicao: %s)", (medicao) => {
    for (const fonte of todasAsFontes(medicao)) {
      expect(fonte).not.toBe("'unsafe-inline'");
      expect(fonte).not.toBe("'unsafe-eval'");
      expect(fonte).not.toBe("*");
      expect(fonte).not.toMatch(/^'(nonce|sha\d+)-/);
    }
  });

  it.each([true, false])("fecha as diretivas que não precisam de nada (medicao: %s)", (medicao) => {
    const { diretivas } = politicaCsp({ medicao });
    for (const diretiva of DIRETIVAS_FECHADAS) {
      expect(diretivas[diretiva]).toEqual(["'none'"]);
    }
  });

  it.each([true, false])(
    "monta o cabeçalho com uma entrada por diretiva (medicao: %s)",
    (medicao) => {
      const { diretivas, cabecalho } = politicaCsp({ medicao });
      const entradas = cabecalho.split("; ");
      expect(entradas).toHaveLength(Object.keys(diretivas).length);
      for (const [nome, fontes] of Object.entries(diretivas)) {
        expect(entradas).toContain(`${nome} ${fontes.join(" ")}`);
      }
      expect(cabecalho).not.toMatch(/;\s*$/);
    },
  );
});

describe("urlPermitida", () => {
  const comMedicao = politicaCsp({ medicao: true });
  const semMedicao = politicaCsp({ medicao: false });

  it("aceita caminho relativo quando a diretiva tem 'self'", () => {
    for (const url of ["/_astro/a.js", "_astro/a.js", "../a.js", "a.js?v=1"]) {
      expect(urlPermitida(semMedicao, "script-src", url)).toBe(true);
    }
  });

  it("recusa qualquer URL quando a diretiva é 'none'", () => {
    expect(urlPermitida(semMedicao, "connect-src", "/api")).toBe(false);
    expect(urlPermitida(semMedicao, "frame-ancestors", "/a")).toBe(false);
  });

  it("recusa data: em toda diretiva, porque nenhuma o lista", () => {
    expect(urlPermitida(semMedicao, "img-src", "data:,")).toBe(false);
    expect(urlPermitida(semMedicao, "script-src", "data:text/javascript,x")).toBe(false);
  });

  it("aceita o host nomeado e recusa os outros", () => {
    const gtag = "https://www.googletagmanager.com/gtag/js?id=G-ABC1234567";
    expect(urlPermitida(comMedicao, "script-src", gtag)).toBe(true);
    expect(urlPermitida(comMedicao, "script-src", "https://cdn.exemplo.test/a.js")).toBe(false);
    expect(urlPermitida(semMedicao, "script-src", gtag)).toBe(false);
  });

  it("casa o host sem curinga por inteiro, não pelo fim do nome", () => {
    // `xww.googletagmanager.com` termina como `www.googletagmanager.com` menos a primeira letra:
    // só a comparação exata o recusa.
    expect(urlPermitida(comMedicao, "script-src", "https://xww.googletagmanager.com/a.js")).toBe(
      false,
    );
    expect(urlPermitida(comMedicao, "script-src", "https://googletagmanager.com/a.js")).toBe(false);
  });

  it("trata //host como https, e aceita assim o host nomeado", () => {
    expect(
      urlPermitida(comMedicao, "script-src", "//www.googletagmanager.com/gtag/js?id=G-ABC1234567"),
    ).toBe(true);
  });

  it("aceita subdomínio coberto por curinga de host, mas não o domínio sozinho nem um parecido", () => {
    expect(
      urlPermitida(comMedicao, "img-src", "https://region1.google-analytics.com/g/collect"),
    ).toBe(true);
    expect(urlPermitida(comMedicao, "img-src", "https://google-analytics.com/a.gif")).toBe(false);
    expect(
      urlPermitida(comMedicao, "img-src", "https://google-analytics.com.evil.test/a.gif"),
    ).toBe(false);
    expect(urlPermitida(comMedicao, "img-src", "https://evilgoogle-analytics.com/a.gif")).toBe(
      false,
    );
  });

  it("recusa http, //host e esquemas que não são de recurso", () => {
    expect(urlPermitida(comMedicao, "img-src", "http://region1.google-analytics.com/a.gif")).toBe(
      false,
    );
    expect(urlPermitida(semMedicao, "script-src", "//cdn.exemplo.test/a.js")).toBe(false);
    expect(urlPermitida(semMedicao, "script-src", "javascript:alert(1)")).toBe(false);
    expect(urlPermitida(semMedicao, "img-src", "blob:https://a.test/1")).toBe(false);
  });

  it("recusa URL absoluta do próprio site, que o verificador não sabe reconhecer", () => {
    expect(urlPermitida(semMedicao, "script-src", "https://webvigil.exemplo.test/a.js")).toBe(
      false,
    );
  });

  it("cai em default-src quando a diretiva não existe", () => {
    expect(urlPermitida(semMedicao, "frame-src", "/a")).toBe(false);
  });
});

describe("medicaoValida", () => {
  // O que `validarIdMedicao` do tema aceita e recusa: as duas definições do formato têm de concordar.
  const entradas = [
    "G-ABC1234567",
    "G-0123456789",
    "G-TESTE12345",
    "G-abc1234567",
    "G-ABC123456",
    "G-ABC12345678",
    "g-ABC1234567",
    "ABC1234567",
    " G-ABC1234567",
    "G-ABC1234567\n",
    "G-ABC123456-",
    "",
    undefined,
  ];

  it("aceita o formato G- e dez maiúsculas ou dígitos", () => {
    expect(medicaoValida("G-ABC1234567")).toBe(true);
    expect(medicaoValida("G-0123456789")).toBe(true);
  });

  it("recusa vazio, ausente e fora do formato", () => {
    for (const recusada of [undefined, "", "G-abc1234567", "G-ABC123456", "G-ABC12345678"]) {
      expect(medicaoValida(recusada)).toBe(false);
    }
  });

  it.each(entradas)("concorda com validarIdMedicao do tema em %j", (entrada) => {
    expect(medicaoValida(entrada)).toBe(validarIdMedicao(entrada) !== undefined);
  });
});
