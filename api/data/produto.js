// ============================================================
//  api/data/produto.js
//  Gera os dados de produto usados nos testes de API.
//
//  A ServeRest não aceita dois produtos com o mesmo nome, então
//  cada produto sai com um nome novo, montado com o horário atual
//  (em milissegundos) mais um número aleatório.
// ============================================================

/**
 * Monta um produto novo, com nome que nunca se repete.
 * @returns {{nome: string, preco: number, descricao: string, quantidade: number}}
 */
function novoProduto() {
  const id = `${Date.now()}${Math.floor(Math.random() * 1000)}`;

  return {
    nome: `Produto Teste ${id}`,
    preco: 100,
    descricao: 'Produto criado por teste automatizado',
    quantidade: 10,
  };
}

module.exports = { novoProduto };
