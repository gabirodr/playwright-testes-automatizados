// ============================================================
//  elements/productList.js
//  Seletores da lista de produtos na página de inventário.
//
//  O Saucedemo usa o atributo data-test (e NÃO data-testid).
//  Esses valores foram conferidos direto no site.
//  ============================================================

const PRODUCT_LIST = {
  // A lista com todos os produtos
  list: '[data-test="inventory-list"]',

  // Um item individual da lista (existe um por produto)
  item: '[data-test="inventory-item"]',

  // Nome do produto dentro de um item
  itemName: '[data-test="inventory-item-name"]',

  // Preço do produto dentro de um item (ex.: "$29.99")
  itemPrice: '[data-test="inventory-item-price"]',

  // Caixa de seleção que muda a ordem da lista
  sortSelect: '[data-test="product-sort-container"]',

  // Quantidade de itens no carrinho (a bolinha em cima do ícone).
  // Só existe na tela quando há pelo menos 1 item no carrinho.
  cartBadge: '[data-test="shopping-cart-badge"]',

  // Link do carrinho
  cartLink: '[data-test="shopping-cart-link"]',
};

// Valores aceitos pela caixa de ordenação (o texto na tela fica em inglês).
const SORT_OPTIONS = {
  nameAsc: 'az',     // Name (A to Z), a ordem padrão
  nameDesc: 'za',    // Name (Z to A)
  priceAsc: 'lohi',  // Price (low to high)
  priceDesc: 'hilo', // Price (high to low)
};

// O botão "Add to cart" tem o nome do produto dentro do data-test:
//   "Sauce Labs Backpack" -> add-to-cart-sauce-labs-backpack
// Por isso ele é uma função, e não um texto fixo.
function addToCartButton(productName) {
  return `[data-test="add-to-cart-${toSlug(productName)}"]`;
}

// Mesma lógica para o botão "Remove" (aparece depois de adicionar).
function removeButton(productName) {
  return `[data-test="remove-${toSlug(productName)}"]`;
}

// Transforma o nome do produto no formato usado pelo site:
// minúsculas e espaços trocados por hífen.
function toSlug(productName) {
  return productName.toLowerCase().replace(/ /g, '-');
}

module.exports = { PRODUCT_LIST, SORT_OPTIONS, addToCartButton, removeButton };
