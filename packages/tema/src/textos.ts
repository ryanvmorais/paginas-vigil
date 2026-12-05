/**
 * @file Textos que o próprio tema emite, em português e em inglês.
 *
 * São os rótulos de acessibilidade e de controle que os blocos do tema escrevem sozinhos (seletor
 * de idioma, navegação, botão de copiar, banner de consentimento, links do rodapé e a página 404).
 * O texto de cada site chega por prop ou `slot` e vive no dicionário do app. Os dois idiomas têm o
 * mesmo formato por tipo (`en` é `TextosTema`) e o teste de paridade confere as chaves nas duas
 * direções (RF-10).
 */

import type { Dicionario, Idioma } from "./idiomas";

/** Formato dos textos do tema: o dicionário `en` é obrigado a seguir o de `pt`. */
export type TextosTema = typeof pt;

const pt = {
  seletorIdioma: {
    rotulo: "Idioma",
    pt: "Português",
    en: "English",
  },
  navegacao: {
    rotulo: "Seções",
    menu: "Seções",
  },
  rodape: {
    maisProjetos: "Mais projetos",
    politica: "Política de Privacidade",
    gerenciar: "Gerenciar Cookies",
  },
  copiar: {
    rotulo: "Copiar",
    copiado: "Copiado",
    anuncio: "Comando copiado",
    falhou: "Não foi possível copiar o comando",
  },
  naoEncontrada: {
    titulo: "Página não encontrada",
    // `{produto}` é trocado pelo nome do produto do site (WebVigil ou MailVigil).
    frase: "Este endereço não existe ou mudou de lugar. Volte à página inicial do {produto}.",
    voltar: "Voltar à página inicial",
  },
  consentimento: {
    titulo: "Privacidade & Cookies",
    // `{produto}` é trocado pelo nome do produto do site, como na frase da 404.
    texto:
      "O {produto} usa cookies para entender quais conteúdos são mais acessados e melhorar o site. Eles só são ativados se você aceitar.",
    saibaMais: "Saiba mais na",
    politica: "Política de Privacidade",
    foraDoIdioma: "(em português)",
    aceitar: "Aceitar",
    recusar: "Recusar",
    fechar: "Fechar e recusar cookies",
  },
} satisfies Dicionario;

const en: TextosTema = {
  seletorIdioma: {
    rotulo: "Language",
    pt: "Português",
    en: "English",
  },
  navegacao: {
    rotulo: "Sections",
    menu: "Sections",
  },
  rodape: {
    maisProjetos: "More projects",
    politica: "Privacy Policy",
    gerenciar: "Manage Cookies",
  },
  copiar: {
    rotulo: "Copy",
    copiado: "Copied",
    anuncio: "Command copied",
    falhou: "Could not copy the command",
  },
  naoEncontrada: {
    titulo: "Page not found",
    frase: "This address doesn't exist or has moved. Go back to the {produto} home page.",
    voltar: "Back to home page",
  },
  consentimento: {
    titulo: "Privacy & Cookies",
    texto:
      "{produto} uses cookies to understand which content is most visited and to improve the site. They are only enabled if you accept.",
    saibaMais: "Learn more in the",
    politica: "Privacy Policy",
    foraDoIdioma: "(in Portuguese)",
    aceitar: "Accept",
    recusar: "Decline",
    fechar: "Close and decline cookies",
  },
};

/** Textos do tema por idioma. */
export const textos: Record<Idioma, TextosTema> = { pt, en };
