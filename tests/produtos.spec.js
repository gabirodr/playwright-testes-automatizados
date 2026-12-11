// ============================================================
//  tests/produtos.spec.js
//  Testes da lista de produtos e do carrinho no Saucedemo.
//
//  Cenários:
//  1. A lista exibe os 6 produtos
//  2. Adicionar um produto atualiza o carrinho
//  3. Remover o produto esvazia o carrinho
//
//  Como rodar:
//  npx playwright test tests/produtos.spec.js
//
//  As verificações usam "await expect(locator)...", que tenta de
//  novo até o timeout, como alguém olhando a tela até o elemento
//  aparecer.
//  ============================================================

const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/loginPage');
const { ProductPage } = require('../pages/productPage');
const { CartPage } = require('../pages/cartPage');
const { USERS, PRODUCTS } = require('../constants/index');

test.describe('Produtos e carrinho no Saucedemo', () => {
  let productPage;

  // Pré-condição de todos os cenários: estar logada na lista de produtos.
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    productPage = new ProductPage(page);

    await loginPage.open();
    await loginPage.login(USERS.valid.username, USERS.valid.password);
    await productPage.waitForProducts();
  });

  // ============================================================
  // Cenário 1: a lista mostra todos os produtos
  // ============================================================
  test('lista de produtos deve exibir 6 produtos', async () => {
    await expect(productPage.items()).toHaveCount(6);
    await expect(productPage.product(PRODUCTS['Sauce Labs Backpack'])).toBeVisible();
  });

  // ============================================================
  // Cenário 2: adicionar um produto atualiza o carrinho
  // ============================================================
  test('adicionar produto deve atualizar o carrinho', async ({ page }) => {
    const nome = PRODUCTS['Sauce Labs Backpack'];

    await productPage.addProductToCart(nome);

    // A bolinha do carrinho passa a mostrar 1
    await expect(productPage.cartBadge()).toHaveText('1');

    // E o produto aparece dentro do carrinho
    await productPage.openCart();
    await expect(page).toHaveURL(/cart\.html/);

    const cartPage = new CartPage(page);
    await expect(cartPage.items()).toHaveCount(1);
    await expect(cartPage.product(nome)).toBeVisible();
  });

  // ============================================================
  // Cenário 3: remover um produto esvazia o carrinho
  // ============================================================
  test('remover produto deve esvaziar o carrinho', async () => {
    const nome = PRODUCTS['Sauce Labs Bike Light'];

    await productPage.addProductToCart(nome);
    await expect(productPage.cartBadge()).toHaveText('1');

    await productPage.removeProductFromCart(nome);

    // Sem itens, a bolinha some da tela (não fica "0")
    await expect(productPage.cartBadge()).toHaveCount(0);
  });
});
