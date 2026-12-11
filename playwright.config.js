// ============================================================
//  playwright.config.js
//  Configuração principal do Playwright.
// ============================================================

const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  // Pasta onde o Playwright procura os testes
  testDir: './tests',

  // Tempo limite de cada teste (60 segundos)
  timeout: 60000,

  // Se um teste falhar, tenta mais uma vez antes de dar como falho
  retries: 1,

  // Pasta onde ficam os artefatos (screenshots, vídeos, traces)
  outputDir: 'test-results',

  // Opções do navegador: tudo o que mexe com a aba fica aqui dentro
  use: {
    baseURL: 'https://www.saucedemo.com',
    headless: true,           // true = roda sem janela (use --headed para ver)
    viewport: { width: 1280, height: 720 },
    actionTimeout: 5000,      // limite de cada ação (clicar, preencher)
    locale: 'pt-BR',
  },
});