// ============================================================
//  pages/cartPage.js
//  Classe que representa a página do carrinho (/cart.html).
//
//  Antes, a verificação "produto está no carrinho" ficava no
//  ProductPage e usava os seletores da lista de produtos. Agora
//  o carrinho tem a sua própria página, como no site de verdade.
//  ============================================================

const { CART } = require('../elements/cart');
const { TIMEOUTS } = require('../constants/index');

class CartPage {
  constructor(page) {
    this.page = page;
  }

  /**
   * Devolve os itens que estão no carrinho (um locator).
   */
  items() {
    return this.page.locator(CART.item);
  }

  /**
   * Devolve o item de um produto específico dentro do carrinho.
   * @param {string} productName - Nome exato (ex.: "Sauce Labs Backpack")
   */
  product(productName) {
    return this.page.locator(CART.item).filter({ hasText: productName });
  }

  /**
   * Clica em "Checkout" para seguir para a próxima etapa da compra.
   */
  async checkout() {
    await this.page.locator(CART.checkoutButton).click({ timeout: TIMEOUTS.normal });
  }
}

module.exports = { CartPage };
