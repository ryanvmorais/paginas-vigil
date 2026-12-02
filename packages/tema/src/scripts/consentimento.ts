/**
 * @file Script de entrada do banner de consentimento: liga o núcleo ao DOM, ao cookie e ao `gtag` reais.
 *
 * É a cola fina do design (ADR-3): toda a decisão (ordem dos comandos do Consent Mode, gravação com
 * conferência, recuos do armazém) está em `consentimento.ts` e é testada sem navegador; aqui só se
 * montam os objetos reais e se ligam os eventos, e a conferência deste arquivo é a de navegador
 * (Etapa 4 da spec 003). Roda como arquivo externo empacotado pelo Astro, sem inline (RNF-01).
 *
 * Fluxo: define o estado negado, restaura a escolha gravada e, sem escolha, revela o banner. O
 * `gtag.js` só é baixado depois do aceite (ADR-1). O identificador de medição vem do atributo
 * `data-medicao` do banner, não deste arquivo (ADR-7): sem o banner (build sem medição) este script
 * nem é referenciado pela página, e, se for, não faz nada.
 */

import {
  type Armazem,
  type Escolha,
  type Meios,
  type Memoria,
  criarGtag,
  criarMedicao,
  gravarEscolha,
  lerCookie,
  lerEscolha,
  montarCookie,
  montarRemocaoCookie,
  NOME_COOKIE,
  nomesCookiesGoogle,
} from "../consentimento";
import { validarIdMedicao } from "../medicao";
import { DOMINIO_COOKIE } from "../politica";

/**
 * Armazém da escolha no cookie do domínio-pai.
 *
 * @returns o armazém sobre `document.cookie`
 */
function criarArmazemCookie(): Armazem {
  const https = window.location.protocol === "https:";
  return {
    ler: () => lerCookie(document.cookie),
    gravar: (valor) => {
      document.cookie = montarCookie(valor, https);
    },
    apagar: () => {
      document.cookie = montarCookie("", https, 0);
    },
  };
}

/**
 * Armazém da escolha no armazenamento local, o primeiro recuo.
 *
 * @returns o armazém, ou `undefined` se o navegador nega o acesso ao `localStorage`
 */
function criarArmazemLocal(): Armazem | undefined {
  try {
    const armazenamento = window.localStorage;
    return {
      ler: () => armazenamento.getItem(NOME_COOKIE) ?? undefined,
      gravar: (valor) => armazenamento.setItem(NOME_COOKIE, valor),
      apagar: () => armazenamento.removeItem(NOME_COOKIE),
    };
  } catch {
    // Só acessar `window.localStorage` já lança quando o navegador bloqueia os dados do site.
    return undefined;
  }
}

/**
 * Remove do navegador os cookies do Google Analytics (`_ga` e `_ga_<ID>`).
 *
 * O `gtag.js` grava no domínio registrável, mas um cookie de nome igual pode existir só no host;
 * tenta o host, o host com ponto e o domínio-pai, para o navegador casar o escopo
 * com o de quem criou o cookie (ADR-6).
 */
function apagarCookiesGoogle(): void {
  const host = window.location.hostname;
  const dominios = [undefined, host, `.${host}`, DOMINIO_COOKIE];
  for (const nome of nomesCookiesGoogle(document.cookie)) {
    for (const dominio of dominios) document.cookie = montarRemocaoCookie(nome, dominio);
  }
}

/** Folga entre o fim do rodapé e o cartão, em px (spec 004, ADR-6). */
const FOLGA_DO_RECUO = 24;

/**
 * Grava no `<html>`, em `--recuo-consentimento`, quanto o fim da página sobe para sair de trás do cartão.
 *
 * O CSS do `Consentimento.astro` usa o valor no `scroll-padding` e no espaço de baixo do rodapé enquanto
 * o banner está aberto (WCAG 2.2, critério 2.4.11; spec 004, RF-11). É a altura do cartão, a margem de
 * baixo dele e a folga; o `offsetHeight` mede a caixa sem transformação.
 *
 * @param secao - o elemento `[data-consentimento]`, já visível
 */
function medirRecuo(secao: HTMLElement): void {
  const margem = Number.parseFloat(getComputedStyle(secao).bottom) || 0;
  const recuo = secao.offsetHeight + margem + FOLGA_DO_RECUO;
  document.documentElement.style.setProperty("--recuo-consentimento", `${recuo}px`);
}

/**
 * Liga o banner de consentimento da página.
 *
 * @param secao - o elemento `[data-consentimento]`, com o identificador em `data-medicao`
 */
function ligarBanner(secao: HTMLElement): void {
  const id = validarIdMedicao(secao.dataset.medicao);
  const botaoAceitar = secao.querySelector<HTMLButtonElement>("[data-aceitar]");
  const botaoRecusar = secao.querySelector<HTMLButtonElement>("[data-recusar]");
  const botaoFechar = secao.querySelector<HTMLButtonElement>("[data-fechar]");
  const titulo = secao.querySelector<HTMLElement>("h2");
  if (!id || !botaoAceitar || !botaoRecusar || !botaoFechar || !titulo) return;

  const meios: Meios = { cookie: criarArmazemCookie(), local: criarArmazemLocal() };
  const memoria: Memoria = {};

  const dataLayer = ((window as unknown as { dataLayer?: unknown[] }).dataLayer ??= []);
  const medicao = criarMedicao({
    id,
    gtag: criarGtag(dataLayer),
    carregarScript(url) {
      const elemento = document.createElement("script");
      elemento.async = true;
      elemento.src = url;
      document.head.append(elemento);
    },
    apagarCookies: apagarCookiesGoogle,
  });

  // Quem reabriu o banner, para devolver o foco a ele depois; vazio na primeira visita.
  let origem: HTMLElement | undefined;

  // A altura do cartão muda com o idioma, a largura e o zoom: medida de novo enquanto ele está aberto.
  const observador = new ResizeObserver(() => medirRecuo(secao));

  /** Mostra o banner. */
  const abrir = (reaberto: boolean): void => {
    secao.hidden = false;
    medirRecuo(secao);
    observador.observe(secao);
    // O leitor de tela anuncia o título ao reabrir; na primeira visita nada recebe foco à força.
    if (reaberto) titulo.focus();
  };

  /** Esconde o banner e devolve o foco: ao botão que o abriu, ou ao conteúdo na primeira visita. */
  const fechar = (): void => {
    secao.hidden = true;
    observador.unobserve(secao);
    const alvo = origem ?? document.querySelector<HTMLElement>("main");
    if (alvo === null) return;
    if (origem === undefined) alvo.tabIndex = -1;
    alvo.focus({ preventScroll: true });
    origem = undefined;
  };

  /** Grava a escolha, aplica no Consent Mode e fecha o banner. */
  const escolher = (escolha: Escolha): void => {
    gravarEscolha(meios, memoria, escolha);
    medicao.aplicar(escolha);
    fechar();
  };

  botaoAceitar.addEventListener("click", () => escolher("aceita"));
  botaoRecusar.addEventListener("click", () => escolher("recusada"));
  botaoFechar.addEventListener("click", () => escolher("recusada"));

  // Esc só fecha sem mudar nada quando o banner foi reaberto (há uma escolha para manter).
  secao.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape" && origem !== undefined) fechar();
  });

  document.querySelectorAll<HTMLElement>("[data-gerenciar-cookies]").forEach((botao) => {
    botao.hidden = false;
    botao.addEventListener("click", () => {
      origem = botao;
      abrir(true);
    });
  });

  medicao.iniciar();
  const gravada = lerEscolha(meios, memoria);
  if (gravada === undefined) abrir(false);
  else medicao.aplicar(gravada);
}

const secao = document.querySelector<HTMLElement>("[data-consentimento]");
if (secao !== null) ligarBanner(secao);
