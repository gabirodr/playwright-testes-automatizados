// ============================================================
//  playwright.config.js
//  Configuração principal do Playwright.
// ============================================================

const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  // Pasta onde o Playwright procura os testes
  testDir: './ui/tests',

  // Tempo limite de cada teste (60 segundos)
  timeout: 60000,

  // Tentativas extras quando um teste falha. Só na CI (que define a
  // variável CI); na sua máquina fica 0, para um teste instável aparecer.
  retries: process.env.CI ? 1 : 0,

  // Pasta onde ficam os artefatos (screenshots, vídeos, traces)
  outputDir: 'test-results',

  // Opções do navegador: tudo o que mexe com a aba fica aqui dentro
  use: {
    baseURL: 'https://www.saucedemo.com',
    headless: true,           // true = roda sem janela (use --headed para ver)
    viewport: { width: 1280, height: 720 },
    actionTimeout: 5000,      // limite de cada ação (clicar, preencher)
    locale: 'pt-BR',
    screenshot: 'only-on-failure',  // guarda uma captura de tela se o teste falhar
    trace: 'retain-on-failure',     // guarda o trace (passo a passo) se o teste falhar
  },
});