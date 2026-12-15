// ============================================================
//  tests/ui/produtos.spec.js
//  Testes da lista de produtos e do carrinho no Saucedemo.
//
//  Cenários:
//  1. A lista exibe os 6 produtos
//  2. Adicionar um produto atualiza o carrinho
//  3. Remover o produto esvazia o carrinho
//  4. A ordem padrão da lista é por nome, de A a Z
//  5. Ordenar por nome de Z a A
//  6. Ordenar por preço, do menor para o maior
//  7. Ordenar por preço, do maior para o menor
//
//  Como rodar:
//  npx playwright test tests/ui/produtos.spec.js
//
//  As verificações usam "await expect(locator)...", que tenta de
//  novo até o timeout, como alguém olhando a tela até o elemento
//  aparecer.
//  ============================================================

const { test, expect } = require('../../fixtures');
const { PRODUCTS } = require('../../constants/index');
const { SORT_OPTIONS } = require('../../elements/productList');

// Converte o texto de um preço em número: "$29.99" vira 29.99
const paraNumero = (preco) => Number(preco.replace('$', ''));

// Pré-condição de todos os cenários: estar logada na lista de produtos.
// A fixture "productPage" (fixtures/index.js) já entrega isso pronto.
test.describe('Produtos e carrinho no Saucedemo', () => {
  // ============================================================
  // Cenário 1: a lista mostra todos os produtos
  // ============================================================
  test('lista de produtos deve exibir 6 produtos', async ({ productPage }) => {
    await expect(productPage.items()).toHaveCount(6);
    await expect(productPage.product(PRODUCTS.backpack)).toBeVisible();
  });

  // ============================================================
  // Cenário 2: adicionar um produto atualiza o carrinho
  // ============================================================
  test('adicionar produto deve atualizar o carrinho', async ({ productPage, cartPage, page }) => {
    const nome = PRODUCTS.backpack;

    await productPage.addProductToCart(nome);

    // A bolinha do carrinho passa a mostrar 1
    await expect(productPage.cartBadge()).toHaveText('1');

    // E o produto aparece dentro do carrinho
    await productPage.openCart();
    await expect(page).toHaveURL(/cart\.html/);

    await expect(cartPage.items()).toHaveCount(1);
    await expect(cartPage.product(nome)).toBeVisible();
  });

  // ============================================================
  // Cenário 3: remover um produto esvazia o carrinho
  // ============================================================
  test('remover produto deve esvaziar o carrinho', async ({ productPage }) => {
    const nome = PRODUCTS.bikeLight;

    await productPage.addProductToCart(nome);
    await expect(productPage.cartBadge()).toHaveText('1');

    await productPage.removeProductFromCart(nome);

    // Sem itens, a bolinha some da tela (não fica "0")
    await expect(productPage.cartBadge()).toHaveCount(0);
  });

  // ============================================================
  // Ordenação da lista
  // Em cada teste, lemos a lista, calculamos como ela DEVERIA ficar
  // e conferimos se a tela mostra essa ordem. O expect com lista
  // espera sozinho até a ordem mudar.
  // ============================================================

  // ============================================================
  // Cenário 4: a ordem padrão é por nome, de A a Z
  // (não seleciona nada, só confere a ordem inicial)
  // ============================================================
  test('ordem padrão da lista deve ser por nome, de A a Z', async ({ productPage }) => {
    const nomes = await productPage.itemNames().allTextContents();

    expect(nomes).toEqual([...nomes].sort());
  });

  // ============================================================
  // Cenário 5: nome de Z a A
  // ============================================================
  test('ordenar por nome de Z a A deve inverter a ordem alfabética', async ({ productPage }) => {
    const nomes = await productPage.itemNames().allTextContents();

    await productPage.sortBy(SORT_OPTIONS.nameDesc);

    await expect(productPage.itemNames()).toHaveText([...nomes].sort().reverse());
  });

  // ============================================================
  // Cenário 6: preço do menor para o maior
  // ============================================================
  test('ordenar por preço do menor para o maior', async ({ productPage }) => {
    const precos = await productPage.itemPrices().allTextContents();
    const esperado = [...precos].sort((a, b) => paraNumero(a) - paraNumero(b));

    await productPage.sortBy(SORT_OPTIONS.priceAsc);

    await expect(productPage.itemPrices()).toHaveText(esperado);
  });

  // ============================================================
  // Cenário 7: preço do maior para o menor
  // ============================================================
  test('ordenar por preço do maior para o menor', async ({ productPage }) => {
    const precos = await productPage.itemPrices().allTextContents();
    const esperado = [...precos].sort((a, b) => paraNumero(b) - paraNumero(a));

    await productPage.sortBy(SORT_OPTIONS.priceDesc);

    await expect(productPage.itemPrices()).toHaveText(esperado);
  });
});
