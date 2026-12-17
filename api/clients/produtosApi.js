// ============================================================
//  api/clients/produtosApi.js
//  Sabe COMO chamar os endpoints de produtos da ServeRest.
//  Não tem asserts: quem confere a resposta é o teste.
//
//  Cadastrar e apagar produtos exigem o token de um administrador,
//  enviado no cabeçalho Authorization. O token é opcional nos métodos
//  para dar para testar a chamada SEM token.
//
//  Todo produto cadastrado por aqui é guardado na lista, junto com o
//  token usado, e apagarCriados() remove todos no fim do teste.
// ============================================================

class ProdutosApi {
  /**
   * @param {import('@playwright/test').APIRequestContext} request
   */
  constructor(request) {
    this.request = request;
    this.criados = [];
  }

  /**
   * Cadastra um produto (POST /produtos) e devolve a resposta.
   * Se o cadastro der certo, guarda o _id e o token para a limpeza.
   * @param {object} produto
   * @param {string} [token] - valor completo, com "Bearer " (ex.: "Bearer eyJ...")
   */
  async cadastrar(produto, token) {
    const resposta = await this.request.post('/produtos', {
      data: produto,
      headers: this.cabecalho(token),
    });

    if (resposta.status() === 201) {
      const { _id } = await resposta.json();
      this.criados.push({ id: _id, token });
    }
    return resposta;
  }

  /**
   * Edita um produto (PUT /produtos/{id}) e devolve a resposta.
   * Se o id não existir, a ServeRest CRIA um produto novo (201), com um
   * _id gerado por ela. Nesse caso o _id e o token são guardados para a limpeza.
   * @param {string} id
   * @param {object} produto
   * @param {string} [token]
   */
  async editar(id, produto, token) {
    const resposta = await this.request.put(`/produtos/${id}`, {
      data: produto,
      headers: this.cabecalho(token),
    });

    if (resposta.status() === 201) {
      const { _id } = await resposta.json();
      this.criados.push({ id: _id, token });
    }
    return resposta;
  }

  /** Busca um produto pelo id (GET /produtos/{id}). Não exige token. */
  async buscarPorId(id) {
    return this.request.get(`/produtos/${id}`);
  }

  /**
   * Apaga um produto pelo id (DELETE /produtos/{id}).
   * @param {string} id
   * @param {string} [token]
   */
  async apagar(id, token) {
    return this.request.delete(`/produtos/${id}`, {
      headers: this.cabecalho(token),
    });
  }

  /** Apaga todos os produtos cadastrados por este cliente. */
  async apagarCriados() {
    for (const { id, token } of this.criados) {
      await this.apagar(id, token);
    }
    this.criados = [];
  }

  /** Monta o cabeçalho de autorização, ou nada se não houver token. */
  cabecalho(token) {
    return token ? { Authorization: token } : {};
  }
}

module.exports = { ProdutosApi };
