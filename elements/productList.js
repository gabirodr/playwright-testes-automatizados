// ============================================================
//  elements/productList.js
//  Seletores da lista de produtos na página de inventário.
//
//  Mais como verificar se um produto está presente, não ficamos
//  só com seletores de DOM. Vamos usar a "role" de acessibilidade
//  (list, listitem) que é mais estável e assistiva.
//  ============================================================

const PRODUCT_LIST = {
  // A lista de produtos (role="list")
  list: '[data-testid="inventory-list"]',

  // Um item individual da lista (role="listitem")
  item: '[data-testid="inventory-item-"]',

  // Botão de adicionar ao carrinho em cada item
  addToCart: '[data-testid="add-to-cart"]',

  // Quantidade de itens no carrinho (ícone + número)
  cartBadge: '[data-testid="shopping-cart-badge"]',

  // Link do carrinho
  cartLink: '[data-testid="shopping-cart-link"]',
};

module.exports = { PRODUCT_LIST };
