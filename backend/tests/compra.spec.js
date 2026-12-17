// ============================================================
//  backend/tests/compra.spec.js
//  Testes de backend end-to-end: o fluxo de COMPRA na ServeRest.
//
//  Diferente dos testes de API, que olham um endpoint por vez, cada
//  teste aqui conta uma história com várias chamadas e confere o
//  EFEITO entre elas, principalmente o estoque do produto.
//
//  Cenários:
//  1. Compra concluída: o estoque fica reduzido e o carrinho some
//  2. Compra cancelada: o estoque volta ao que era
//  3. Estoque insuficiente: a API recusa e o estoque não muda
//  4. Produto que está num carrinho não pode ser apagado
//
//  Como rodar:
//  npm run test:backend
//
//  Cada teste usa o seu próprio produto (estoque de 10 unidades),
//  administrador e usuário comum, então eles não se atrapalham.
// ============================================================

const { test, expect } = require('../fixtures');

// Lê o estoque atual de um produto na API
async function estoqueDe(produtosApi, idProduto) {
  const resposta = await produtosApi.buscarPorId(idProduto);
  return (await resposta.json()).quantidade;
}

test.describe('Fluxo de compra na ServeRest (backend end-to-end)', () => {
  // ============================================================
  // Cenário 1: compra concluída
  // ============================================================
  test('compra concluída deve manter o estoque reduzido e remover o carrinho', async ({
    carrinhosApi, produtosApi, produtoCriado, tokenComum,
  }) => {
    // O produto começa com 10 unidades
    expect(await estoqueDe(produtosApi, produtoCriado._id)).toBe(10);

    // O usuário comum coloca 2 unidades no carrinho
    const criado = await carrinhosApi.criar(
      { produtos: [{ idProduto: produtoCriado._id, quantidade: 2 }] },
      tokenComum
    );
    expect(criado.status()).toBe(201);
    const { _id: idCarrinho } = await criado.json();

    // O estoque cai para 8 assim que o carrinho é criado
    expect(await estoqueDe(produtosApi, produtoCriado._id)).toBe(8);

    // O carrinho guarda o que foi pedido, com o preço calculado pela API
    const carrinho = await (await carrinhosApi.buscarPorId(idCarrinho)).json();
    expect(carrinho.produtos).toEqual([
      { idProduto: produtoCriado._id, quantidade: 2, precoUnitario: produtoCriado.preco },
    ]);
    expect(carrinho.quantidadeTotal).toBe(2);
    expect(carrinho.precoTotal).toBe(2 * produtoCriado.preco);

    // Concluir a compra apaga o carrinho
    const concluida = await carrinhosApi.concluirCompra(tokenComum);
    expect(concluida.status()).toBe(200);
    expect(await concluida.json()).toEqual({ message: 'Registro excluído com sucesso' });

    const busca = await carrinhosApi.buscarPorId(idCarrinho);
    expect(busca.status()).toBe(400);
    expect(await busca.json()).toEqual({ message: 'Carrinho não encontrado' });

    // E o estoque continua reduzido: as unidades foram vendidas
    expect(await estoqueDe(produtosApi, produtoCriado._id)).toBe(8);
  });

  // ============================================================
  // Cenário 2: compra cancelada
  // ============================================================
  test('compra cancelada deve devolver o estoque e remover o carrinho', async ({
    carrinhosApi, produtosApi, produtoCriado, tokenComum,
  }) => {
    const criado = await carrinhosApi.criar(
      { produtos: [{ idProduto: produtoCriado._id, quantidade: 3 }] },
      tokenComum
    );
    expect(criado.status()).toBe(201);
    const { _id: idCarrinho } = await criado.json();

    // O estoque cai para 7 enquanto o carrinho existe
    expect(await estoqueDe(produtosApi, produtoCriado._id)).toBe(7);

    // Cancelar a compra apaga o carrinho e reabastece o estoque
    const cancelada = await carrinhosApi.cancelarCompra(tokenComum);
    expect(cancelada.status()).toBe(200);
    expect(await cancelada.json()).toEqual({
      message: 'Registro excluído com sucesso. Estoque dos produtos reabastecido',
    });

    const busca = await carrinhosApi.buscarPorId(idCarrinho);
    expect(busca.status()).toBe(400);
    expect(await busca.json()).toEqual({ message: 'Carrinho não encontrado' });

    // O estoque volta às 10 unidades originais
    expect(await estoqueDe(produtosApi, produtoCriado._id)).toBe(10);
  });

  // ============================================================
  // Cenário 3: pedir mais do que existe no estoque
  // ============================================================
  test('pedir mais que o estoque deve ser recusado sem alterar o estoque', async ({
    carrinhosApi, produtosApi, produtoCriado, tokenComum,
  }) => {
    const resposta = await carrinhosApi.criar(
      { produtos: [{ idProduto: produtoCriado._id, quantidade: 9999 }] },
      tokenComum
    );

    expect(resposta.status()).toBe(400);
    const corpo = await resposta.json();
    expect(corpo.message).toBe('Produto não possui quantidade suficiente');
    // A API informa quanto havia em estoque
    expect(corpo.item.quantidadeEstoque).toBe(10);

    // O estoque não mudou
    expect(await estoqueDe(produtosApi, produtoCriado._id)).toBe(10);

    // E nenhum carrinho foi criado para este usuário
    const concluida = await carrinhosApi.concluirCompra(tokenComum);
    expect(await concluida.json()).toEqual({ message: 'Não foi encontrado carrinho para esse usuário' });
  });

  // ============================================================
  // Cenário 4: um produto que está num carrinho não pode ser apagado
  // Só depois que a compra é cancelada o administrador consegue apagá-lo.
  // ============================================================
  test('produto que está num carrinho não pode ser apagado até a compra ser cancelada', async ({
    carrinhosApi, produtosApi, produtoCriado, tokenAdmin, tokenComum,
  }) => {
    const criado = await carrinhosApi.criar(
      { produtos: [{ idProduto: produtoCriado._id, quantidade: 1 }] },
      tokenComum
    );
    const { _id: idCarrinho } = await criado.json();

    // Com o produto no carrinho, o administrador não consegue apagá-lo
    const bloqueado = await produtosApi.apagar(produtoCriado._id, tokenAdmin);
    expect(bloqueado.status()).toBe(400);
    const corpo = await bloqueado.json();
    expect(corpo.message).toBe('Não é permitido excluir produto que faz parte de carrinho');
    // A API diz em qual carrinho o produto está
    expect(corpo.idCarrinhos).toEqual([idCarrinho]);

    // Depois de cancelar a compra, o produto pode ser apagado
    await carrinhosApi.cancelarCompra(tokenComum);
    const apagado = await produtosApi.apagar(produtoCriado._id, tokenAdmin);
    expect(apagado.status()).toBe(200);
    expect(await apagado.json()).toEqual({ message: 'Registro excluído com sucesso' });
  });
});
