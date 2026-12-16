// ============================================================
//  tests/ui/acesso.spec.js
//  Controle de acesso: páginas internas não abrem sem login.
//
//  Cenários (um para cada página protegida):
//  - abrir a página direto pela URL, sem estar logada, deve
//    voltar para a tela de login com uma mensagem de erro
//
//  Como rodar:
//  npx playwright test tests/ui/acesso.spec.js
//
//  Os testes são gerados por um "for" a partir da lista de páginas.
//  Para proteger mais uma página, basta incluir o caminho na lista.
//  ============================================================

const { test, expect } = require('../../fixtures');

const PAGINAS_PROTEGIDAS = [
  '/inventory.html',
  '/cart.html',
  '/checkout-step-one.html',
];

test.describe('Acesso sem login no Saucedemo', () => {
  for (const caminho of PAGINAS_PROTEGIDAS) {
    test(`abrir ${caminho} sem login deve voltar para o login com erro`, async ({ loginPage, page }) => {
      // Vai direto à página interna, sem fazer login
      await page.goto(caminho);

      // O site avisa qual página foi bloqueada
      await expect(loginPage.errorMessage()).toContainText(
        `You can only access '${caminho}' when you are logged in`
      );

      // E a pessoa fica na tela de login
      await expect(page).toHaveURL('/');
    });
  }
});
