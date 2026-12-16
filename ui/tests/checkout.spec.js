// ============================================================
//  tests/ui/checkout.spec.js
//  Testes do fluxo de compra (checkout) no Saucedemo.
//
//  Como rodar:
//  npx playwright test tests/ui/checkout.spec.js
//
//  Atenção: o site muda a URL ANTES de desenhar a tela nova.
//  Por isso, aqui conferimos o TÍTULO da tela (que espera sozinho)
//  em vez de só olhar a URL.
//  ============================================================

const { test, expect } = require('../../fixtures');
const { PRODUCTS, CUSTOMER } = require('../../constants/index');

test.describe('Checkout no Saucedemo', () => {
  // Pré-condição de todos os cenários: estar logada (fixture "productPage"),
  // com 1 produto no carrinho, na primeira tela do checkout ("Your Information").
  test.beforeEach(async ({ productPage, cartPage, checkoutPage }) => {
    await productPage.addProductToCart(PRODUCTS.backpack);
    await productPage.openCart();
    await cartPage.checkout();

    await expect(checkoutPage.title()).toHaveText('Checkout: Your Information');
  });

  // ============================================================
  // Cenário 1: compra completa, do carrinho até o pedido concluído
  // ============================================================
  test('compra completa deve concluir o pedido', async ({ checkoutPage }) => {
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
  test('resumo do pedido deve mostrar o produto e o valor', async ({ checkoutPage }) => {
    await checkoutPage.fillCustomerInfo(CUSTOMER);
    await checkoutPage.continue();

    await expect(checkoutPage.title()).toHaveText('Checkout: Overview');
    await expect(checkoutPage.items()).toHaveCount(1);
    await expect(checkoutPage.items()).toContainText(PRODUCTS.backpack);
    await expect(checkoutPage.subtotal()).toContainText('$29.99');
  });

  // ============================================================
  // Cenário 3: sem preencher os dados, o site bloqueia e avisa
  // ============================================================
  test('enviar sem preencher os dados deve mostrar erro', async ({ checkoutPage }) => {
    await checkoutPage.continue();

    await expect(checkoutPage.errorMessage()).toContainText('First Name is required');

    // E continua na primeira tela, sem avançar
    await expect(checkoutPage.title()).toHaveText('Checkout: Your Information');
  });

  // ============================================================
  // Cenário 4: só o nome preenchido, o site pede o sobrenome
  // ============================================================
  test('enviar sem o sobrenome deve mostrar erro', async ({ checkoutPage }) => {
    await checkoutPage.fillCustomerInfo({ firstName: CUSTOMER.firstName });
    await checkoutPage.continue();

    await expect(checkoutPage.errorMessage()).toContainText('Last Name is required');
    await expect(checkoutPage.title()).toHaveText('Checkout: Your Information');
  });

  // ============================================================
  // Cenário 5: nome e sobrenome preenchidos, o site pede o CEP
  // ============================================================
  test('enviar sem o CEP deve mostrar erro', async ({ checkoutPage }) => {
    await checkoutPage.fillCustomerInfo({
      firstName: CUSTOMER.firstName,
      lastName: CUSTOMER.lastName,
    });
    await checkoutPage.continue();

    await expect(checkoutPage.errorMessage()).toContainText('Postal Code is required');
    await expect(checkoutPage.title()).toHaveText('Checkout: Your Information');
  });

  // ============================================================
  // Cenário 6: Cancel volta para o carrinho, com o produto ainda lá
  // ============================================================
  test('cancelar o checkout deve voltar ao carrinho com o produto', async ({ checkoutPage, cartPage }) => {
    await checkoutPage.cancel();

    await expect(cartPage.items()).toHaveCount(1);
    await expect(cartPage.product(PRODUCTS.backpack)).toBeVisible();
  });
});
