/**
 * @file Teste da lista dos produtos contra os apps do repositório (spec 007, ADR-1).
 *
 * O endereço de cada item de `PRODUTOS` alimenta o rodapé dos outros sites; o `site` do `astro.config.mjs` do
 * app de mesmo nome alimenta o `canonical`, o sitemap e a conferência do deploy. Os dois têm de ser o mesmo
 * valor, ou o rodapé levaria a um endereço que o build não conhece. Todo app tem um item na lista, e um
 * produto da lista sem app no repositório fica declarado em `SEM_APP`.
 */

import { existsSync, readdirSync } from "node:fs";
import { resolve } from "node:path";

import { describe, expect, it } from "vitest";

import { PRODUTOS } from "../packages/tema/src/produtos";

const RAIZ = resolve(__dirname, "..");

/** Produtos da lista sem app no repositório. */
const SEM_APP: string[] = ["tlsvigil"];

/** Lê o `site` do `astro.config.mjs` de um app, a fonte única do endereço. */
const lerSite = async (site: string): Promise<string> => {
  const modulo = await import(`../apps/${site}/astro.config.mjs`);
  return modulo.default.site;
};

/**
 * Limite de um teste que importa o `astro.config.mjs`: o primeiro `import` carrega o Astro inteiro e, numa
 * máquina carregada, passa dos 5 s padrão do Vitest sem que nada esteja errado.
 */
const LIMITE_IMPORTAR_CONFIG_MS = 30_000;

const apps = readdirSync(resolve(RAIZ, "apps"), { withFileTypes: true })
  .filter((entrada) => entrada.isDirectory())
  .map((entrada) => entrada.name);

describe("PRODUTOS e os apps", () => {
  it("tem um item para cada app", () => {
    const ids = PRODUTOS.map(({ id }) => id as string);
    for (const app of apps) expect(ids).toContain(app);
  });

  it("só deixa sem app os produtos declarados em SEM_APP", () => {
    const semApp = PRODUTOS.map(({ id }) => id as string).filter(
      (id) => !existsSync(resolve(RAIZ, "apps", id, "astro.config.mjs")),
    );
    expect(semApp).toEqual(SEM_APP);
  });

  it.each(PRODUTOS.filter(({ id }) => !SEM_APP.includes(id)))(
    "o endereço de $id é o site do astro.config.mjs dele",
    async ({ id, endereco }) => {
      expect(await lerSite(id)).toBe(endereco);
    },
    LIMITE_IMPORTAR_CONFIG_MS,
  );
});
