// ============================================================
//  backend/fixtures/index.js
//  Preparações dos testes de backend end-to-end.
//
//  Em vez de repetir o que já existe, este arquivo ESTENDE as
//  fixtures da API (api/fixtures): o teste de backend recebe tudo
//  o que o de API recebe (clientes, tokenAdmin, tokenComum,
//  produtoCriado...) e mais o que é só dele:
//
//  - carrinhosApi: cliente de carrinhos. Ao fim do teste, cancela a
//                  compra de quem criou carrinho (o que apaga o
//                  carrinho e devolve o estoque)
//
//  Ordem da limpeza: carrinhos, depois produtos, depois usuários.
//  A API não deixa apagar um produto que está num carrinho, e o token
//  de um usuário apagado deixa de valer. Por isso carrinhosApi
//  depende de produtosApi (que já depende de usuariosApi): o
//  Playwright desfaz primeiro quem depende e depois quem é dependência.
// ============================================================

const { test: testApi, expect } = require('../../api/fixtures');
const { CarrinhosApi } = require('../../api/clients/carrinhosApi');

const test = testApi.extend({
  // Depende de produtosApi só para a ordem da limpeza (veja o topo do arquivo)
  carrinhosApi: async ({ request, produtosApi }, use) => {
    const carrinhosApi = new CarrinhosApi(request);
    await use(carrinhosApi);

    // Limpeza: cancela as compras, enquanto produtos e usuários ainda existem
    await carrinhosApi.apagarCriados();
  },
});

module.exports = { test, expect };
