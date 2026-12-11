// ============================================================
//  tests/checkout.spec.js
//  Testes do fluxo de compra (checkout) no Saucedemo.
//
//  Como rodar:
//  npx playwright test tests/checkout.spec.js
//
//  Atenção: o site muda a URL ANTES de desenhar a tela nova.
//  Por isso, aqui conferimos o TÍTULO da tela (que espera sozinho)
//  em vez de só olhar a URL.
//  ============================================================

const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/loginPage');
const { ProductPage } = require('../pages/productPage');
const { CartPage } = require('../pages/cartPage');
const { CheckoutPage } = require('../pages/checkoutPage');
const { USERS, PRODUCTS, CUSTOMER } = require('../constants/index');

test.describe('Checkout no Saucedemo', () => {
  let cartPage;
  let checkoutPage;

  // Pré-condição de todos os cenários: estar logada, com 1 produto
  // no carrinho, na primeira tela do checkout ("Your Information").
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productPage = new ProductPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);

    await loginPage.open();
    await loginPage.login(USERS.valid.username, USERS.valid.password);
    await productPage.waitForProducts();

    await productPage.addProductToCart(PRODUCTS['Sauce Labs Backpack']);
    await productPage.openCart();
    await cartPage.checkout();

    await expect(checkoutPage.title()).toHaveText('Checkout: Your Information');
  });

  // ============================================================
  // Cenário 1: compra completa, do carrinho até o pedido concluído
  // ============================================================
  test('compra completa deve concluir o pedido', async () => {
    await checkoutPage.fillCustomerInfo(CUSTOMER);
    await checkoutPage.continue();

    // Resumo do pedido
    await expect(checkoutPage.title()).toHaveText('Checkout: Overview');

    await checkoutPage.finish();

    // Pedido concluído
    await expect(checkoutPage.title()).toHaveText('Checkout: Complete!');
    await expect(checkoutPage.completeHeader()).toHaveText('Thank you for your order!');
  });

  // ============================================================
  // Cenário 2: o resumo mostra o produto e o valor corretos
  // ============================================================
  test('resumo do pedido deve mostrar o produto e o valor', async () => {
    await checkoutPage.fillCustomerInfo(CUSTOMER);
    await checkoutPage.continue();

    await expect(checkoutPage.title()).toHaveText('Checkout: Overview');
    await expect(checkoutPage.items()).toHaveCount(1);
    await expect(checkoutPage.items()).toContainText(PRODUCTS['Sauce Labs Backpack']);
    await expect(checkoutPage.subtotal()).toContainText('$29.99');
  });

  // ============================================================
  // Cenário 3: sem preencher os dados, o site bloqueia e avisa
  // ============================================================
  test('enviar sem preencher os dados deve mostrar erro', async () => {
    await checkoutPage.continue();

    await expect(checkoutPage.errorMessage()).toContainText('First Name is required');

    // E continua na primeira tela, sem avançar
    await expect(checkoutPage.title()).toHaveText('Checkout: Your Information');
  });
});
