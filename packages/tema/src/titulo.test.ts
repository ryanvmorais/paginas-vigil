/**
 * @file Testes de `separarFinal`: o grupo colado do fim do título sai separado e com espaços comuns.
 */

import { describe, expect, it } from "vitest";

import { separarFinal } from "./titulo";

describe("separarFinal", () => {
  it("separa as duas últimas palavras coladas e troca o espaço não separável pelo comum", () => {
    expect(separarFinal("antes que seus visitantes percebam.")).toEqual({
      inicio: "antes que seus ",
      fim: "visitantes percebam.",
    });
  });

  it("leva o grupo inteiro quando mais de duas palavras estão coladas", () => {
    expect(separarFinal("pronto para p=reject hoje.")).toEqual({
      inicio: "pronto ",
      fim: "para p=reject hoje.",
    });
  });

  it("devolve o título inteiro em `inicio` quando nada está colado", () => {
    expect(separarFinal("Find out which vulnerabilities your site has.")).toEqual({
      inicio: "Find out which vulnerabilities your site has.",
      fim: "",
    });
  });

  it("aceita um título que é só o grupo colado", () => {
    expect(separarFinal("Veja isto.")).toEqual({ inicio: "", fim: "Veja isto." });
  });

  it("não deixa espaço não separável em nenhuma das partes", () => {
    const { inicio, fim } = separarFinal("Descubra se seu domínio já está pronto para p=reject.");
    expect(inicio + fim).not.toContain(" ");
    expect(inicio + fim).toBe("Descubra se seu domínio já está pronto para p=reject.");
  });
});
