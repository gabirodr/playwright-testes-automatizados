// ============================================================
//  elements/cart.js
//  Seletores da página do carrinho (/cart.html).
//  Conferidos direto no site (atributo data-test).
//  ============================================================

const CART = {
  // Lista com os itens adicionados ao carrinho
  list: '[data-test="cart-list"]',

  // Um item dentro do carrinho
  item: '[data-test="inventory-item"]',

  // Nome do produto dentro de um item do carrinho
  itemName: '[data-test="inventory-item-name"]',

  // Botão para seguir para o checkout
  checkoutButton: '[data-test="checkout"]',

  // Botão para voltar à lista de produtos
  continueShopping: '[data-test="continue-shopping"]',
};

module.exports = { CART };
