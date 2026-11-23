// ============================================================
//  pages/productPage.js
//  Classe que representa a página de inventário (lista de produtos).
//
//  Responsável pelas ações na tela de produtos:
//  - verificar se um produto está na lista
//  - adicionar um produto ao carrinho
//  - abrir o carrinho e verificar itens
//  - navegar até a tela de checkout
//  ============================================================

const { PRODUCT_LIST } = require('../elements/productList');
const { TIMEOUTS } = require('../constants/index');

class ProductPage {
  constructor(page) {
    this.page = page;
  }

  /**
   * Espera a lista de produtos carregar (role="list" aparece).
   */
  async waitForProducts() {
    await this.page.waitForSelector(PRODUCT_LIST.list, { timeout: TIMEOUTS.long });
  }

  /**
   * Verifica se um produto específico está na lista.
   * @param {string} productName - O nome exato do produto (ex.: "Sauce Labs Backpack")
   * @returns {boolean} true se o produto foi encontrado na lista
   */
  async productExists(productName) {
    // Seleciona um item com o texto do produto dentro
    const selector = `${PRODUCT_LIST.item}:has-text("${productName}")`;
    await this.page.waitForSelector(selector, { timeout: TIMEOUTS.short });
    return true;
  }

  /**
   * Adiciona um produto ao carrinho de compras.
   * @param {string} productName - O nome do produto a ser adicionado
   */
  async addProductToCart(productName) {
    const selector = `${PRODUCT_LIST.item}:has-text("${productName}") ${PRODUCT_LIST.addToCart}`;
    await this.page.click(selector, { timeout: TIMEOUTS.normal });
  }

  /**
   * Abre o carrinho de compras clicando no link do carrinho.
   */
  async openCart() {
    await this.page.click(PRODUCT_LIST.cartLink, { timeout: TIMEOUTS.normal });
  }

  /**
   * Verifica se um produto está no carrinho (tela de checkout).
   * @param {string} productName - O nome do produto esperado no carrinho
   */
  async productInCart(productName) {
    const selector = `${PRODUCT_LIST.item}:has-text("${productName}")`;
    await this.page.waitForSelector(selector, { timeout: TIMEOUTS.short });
  }
}

module.exports = { ProductPage };
