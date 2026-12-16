// ============================================================
//  fixtures/index.js
//  Preparações prontas que os testes recebem como parâmetro.
//
//  Em vez de cada teste criar as páginas e fazer o login, ele pede
//  o que precisa:
//    test('...', async ({ productPage }) => { ... })
//  O Playwright faz a preparação antes e entrega o resultado.
//
//  Fixtures disponíveis:
//  - loginPage:    página de login, já aberta (sem login feito)
//  - productPage:  lista de produtos, com o usuário padrão logado
//  - cartPage:     página do carrinho
//  - checkoutPage: páginas do checkout
//
//  Uma fixture só é preparada nos testes que a pedem, e cada teste
//  recebe a sua própria cópia (testes não se misturam).
//  ============================================================

const base = require('@playwright/test');
const { LoginPage } = require('../pages/loginPage');
const { ProductPage } = require('../pages/productPage');
const { CartPage } = require('../pages/cartPage');
const { CheckoutPage } = require('../pages/checkoutPage');
const { USERS } = require('../constants/index');

const test = base.test.extend({
  // Tudo que vem ANTES do "use" é a preparação.
  // O "use" entrega o valor ao teste e espera ele terminar.
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.open();
    await use(loginPage);
  },

  // Uma fixture pode depender de outra: esta pede a "loginPage"
  // (já aberta), faz o login e espera a lista carregar.
  productPage: async ({ page, loginPage }, use) => {
    await loginPage.login(USERS.valid.username, USERS.valid.password);

    const productPage = new ProductPage(page);
    await productPage.waitForProducts();
    await use(productPage);
  },

  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },

  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },
});

// Os testes importam "test" e "expect" daqui, e não de @playwright/test.
module.exports = { test, expect: base.expect };
