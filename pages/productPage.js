// ============================================================
//  pages/productPage.js
//  Classe que representa a página de inventário (lista de produtos).
//
//  Responsável pelas ações na tela de produtos:
//  - esperar a lista carregar
//  - adicionar / remover um produto do carrinho
//  - abrir o carrinho
//
//  IMPORTANTE: esta classe NÃO faz asserções (expect). Ela só
//  executa ações e devolve "locators". Quem decide se o resultado
//  está certo é o teste (.spec.js), usando expect.
//  ============================================================

const { PRODUCT_LIST, addToCartButton, removeButton } = require('../elements/productList');
const { TIMEOUTS } = require('../constants/index');

class ProductPage {
  constructor(page) {
    this.page = page;
  }

  /**
   * Espera a lista de produtos carregar.
   */
  async waitForProducts() {
    await this.page.locator(PRODUCT_LIST.list).waitFor({ state: 'visible', timeout: TIMEOUTS.long });
  }

  /**
   * Devolve os itens da lista de produtos (um locator).
   * Um locator "espera sozinho" dentro do expect:
   *   await expect(productPage.items()).toHaveCount(6);
   */
  items() {
    return this.page.locator(PRODUCT_LIST.item);
  }

  /**
   * Devolve o item de um produto específico, procurando pelo nome.
   * @param {string} productName - Nome exato (ex.: "Sauce Labs Backpack")
   */
  product(productName) {
    return this.page.locator(PRODUCT_LIST.item).filter({ hasText: productName });
  }

  /**
   * Adiciona um produto ao carrinho.
   * @param {string} productName - O nome do produto a ser adicionado
   */
  async addProductToCart(productName) {
    await this.page.locator(addToCartButton(productName)).click({ timeout: TIMEOUTS.normal });
  }

  /**
   * Remove um produto do carrinho, pela própria lista de produtos.
   * @param {string} productName - O nome do produto a ser removido
   */
  async removeProductFromCart(productName) {
    await this.page.locator(removeButton(productName)).click({ timeout: TIMEOUTS.normal });
  }

  /**
   * Devolve o locator da bolinha com a quantidade do carrinho.
   * Atenção: ela NÃO existe quando o carrinho está vazio.
   */
  cartBadge() {
    return this.page.locator(PRODUCT_LIST.cartBadge);
  }

  /**
   * Abre o carrinho de compras clicando no ícone do carrinho.
   */
  async openCart() {
    await this.page.locator(PRODUCT_LIST.cartLink).click({ timeout: TIMEOUTS.normal });
  }
}

module.exports = { ProductPage };
