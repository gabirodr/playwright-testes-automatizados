// ============================================================
//  playwright.config.js
//  Configuração principal do Playwright.
//
//  Os testes são divididos em "projects", grupos com ajustes próprios:
//  - ui:  testes de interface, no navegador (Saucedemo)
//  - api: testes de API, sem navegador (ServeRest)
//  - backend: fluxos de backend end-to-end, encadeando várias chamadas
//             da API (ServeRest)
//
//  Como rodar:
//  npx playwright test                       (todos)
//  npx playwright test --project=ui          (só interface)
//  npx playwright test --project=api         (só API)
//  npx playwright test --project=backend     (só backend end-to-end)
// ============================================================

const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  // Tempo limite de cada teste (60 segundos)
  timeout: 60000,

  // Tentativas extras quando um teste falha. Só na CI (que define a
  // variável CI); na sua máquina fica 0, para um teste instável aparecer.
  retries: process.env.CI ? 1 : 0,

  // Pasta onde ficam os artefatos (screenshots, vídeos, traces)
  outputDir: 'test-results',

  projects: [
    {
      name: 'ui',
      testDir: './ui/tests',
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
    },
    {
      name: 'api',
      testDir: './api/tests',
      // Sem navegador: só o endereço-base, que as chamadas usam como prefixo
      // (por exemplo, post('/usuarios') vira https://serverest.dev/usuarios)
      use: {
        baseURL: 'https://serverest.dev',
      },
    },
    {
      name: 'backend',
      testDir: './backend/tests',
      // Mesma API dos testes de API, só que com fluxos de várias chamadas
      use: {
        baseURL: 'https://serverest.dev',
      },
    },
  ],
});
