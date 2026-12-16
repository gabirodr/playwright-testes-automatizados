// ============================================================
//  pages/cartPage.js
//  Classe que representa a página do carrinho (/cart.html).
//
//  - items(): devolve os itens que estão no carrinho
//  - product(nome): devolve o item de um produto específico
//  - checkout(): clica em "Checkout" para iniciar a compra
//
//  Esta classe NÃO faz asserções (expect): quem verifica é o teste.
//  ============================================================

const { CART } = require('../elements/cart');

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
    await this.page.locator(CART.checkoutButton).click();
  }
}

module.exports = { CartPage };
