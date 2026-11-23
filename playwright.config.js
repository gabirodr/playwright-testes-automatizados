// ============================================================
//  playwright.config.js
//  Configuração principal do Playwright.
//
//  O que a gente configura aqui:
//  - baseURL: URL base para uso com o fixture `page.goto()`.
//  - retries: quantas vezes repetir um teste que falhou
//  - outputDir: pasta de artefatos (screenshots, logs)
//  - headless: visualização de cada etapa no modo headless
//  - use: configurações de navegador (browser, viewport, etc.)
//  - timeout: tempo limite de cada teste
//  ============================================================

const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  // URL base para uso com o fixture `page.goto()`.
  // Exemplo: page.goto('/login') resolveria para https://www.saucedemo.com/login
  baseURL: 'https://www.saucedemo.com',

  // Inicia o navegador antes de rodar os testes.
  // Comentado por causa do Saucedemo ser estático - não precisamos
  // de um servidor. Se mais tarde usar um backend, aqui vai ele.
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: true,
  // },

  // Quantas vezes repetir um teste que falhou.
  // Bom para evitar que um erro temporário (ritmo de internet, etc.)
  // deixe o teste falhar de verdade.
  retries: 1,

  // Pasta onde ficam os screenshots (quando o teste falha)
  outputDir: 'test-results',

  // Mostra um visor do navegador durante a execução (true = visual)
  // Mude para true se quiser ver o navegador abrindo
  headless: false,

  use: {
    // viewport padrão do navegador nos testes
    viewport: { width: 1280, height: 720 },

    // Modo "headed" (visual) - false para rodar sem janela
    headless: false,

    // Tolerância de tempo de espera por ação (em ms)
    actionTimeout: 5000,

    // Timeout total de cada teste (1 minuto é mais que o suficiente)
    timeout: 60000,

    // Registro de logs do navegador (console, warnings, erros)
    // Muito útil para debug de falhas
    console: true,

    // Língua do navegador
    locale: 'pt-BR',

    // Desativa avisos de crossover (testes paralelos com o mesmo elemento)
    // Opcional, apenas para evitar poluição de logs
  },

  // Dispositivos de teste disponíveis (pode usar o `||` no teste)
  // Exemplo: test.describe('login', () => { test('em desktop', { use: devices['Desktop Chrome'] }, ...)
  // devices: {
  //   desktop: { userAgent: '...', viewport: { width: 1280, height: 720 } },
  //   mobile: { userAgent: '...', viewport: { width: 375, height: 667 } },
  // },
});
