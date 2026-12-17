// ============================================================
//  api/clients/carrinhosApi.js
//  Sabe COMO chamar os endpoints de carrinhos da ServeRest.
//  Não tem asserts: quem confere a resposta é o teste.
//
//  Todos os endpoints de carrinho exigem o token do usuário que está
//  comprando. A API permite UM carrinho por usuário, e o carrinho
//  "pertence" ao dono do token.
//
//  Ao criar um carrinho, o estoque dos produtos diminui. Concluir a
//  compra apaga o carrinho e mantém o estoque reduzido. Cancelar a
//  compra apaga o carrinho e devolve o estoque.
//
//  Os tokens de quem criou carrinho são guardados, e apagarCriados()
//  cancela a compra de cada um no fim do teste.
// ============================================================

class CarrinhosApi {
  /**
   * @param {import('@playwright/test').APIRequestContext} request
   */
  constructor(request) {
    this.request = request;
    this.tokens = new Set();
  }

  /**
   * Cria um carrinho (POST /carrinhos) e devolve a resposta.
   * Se der certo, guarda o token do dono para a limpeza.
   * @param {{produtos: {idProduto: string, quantidade: number}[]}} carrinho
   * @param {string} [token] - valor completo, com "Bearer "
   */
  async criar(carrinho, token) {
    const resposta = await this.request.post('/carrinhos', {
      data: carrinho,
      headers: this.cabecalho(token),
    });

    if (resposta.status() === 201) {
      this.tokens.add(token);
    }
    return resposta;
  }

  /** Busca um carrinho pelo id (GET /carrinhos/{id}). */
  async buscarPorId(id) {
    return this.request.get(`/carrinhos/${id}`);
  }

  /**
   * Conclui a compra (DELETE /carrinhos/concluir-compra):
   * apaga o carrinho do dono do token e mantém o estoque reduzido.
   */
  async concluirCompra(token) {
    return this.request.delete('/carrinhos/concluir-compra', {
      headers: this.cabecalho(token),
    });
  }

  /**
   * Cancela a compra (DELETE /carrinhos/cancelar-compra):
   * apaga o carrinho do dono do token e devolve o estoque.
   */
  async cancelarCompra(token) {
    return this.request.delete('/carrinhos/cancelar-compra', {
      headers: this.cabecalho(token),
    });
  }

  /**
   * Cancela a compra de todos os donos de carrinho criados por este cliente.
   * Cancelar quando não há carrinho não dá erro (a API responde 200).
   */
  async apagarCriados() {
    for (const token of this.tokens) {
      await this.cancelarCompra(token);
    }
    this.tokens.clear();
  }

  /** Monta o cabeçalho de autorização, ou nada se não houver token. */
  cabecalho(token) {
    return token ? { Authorization: token } : {};
  }
}

module.exports = { CarrinhosApi };
