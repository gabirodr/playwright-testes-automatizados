// ============================================================
//  api/clients/usuariosApi.js
//  Sabe COMO chamar os endpoints de usuários da ServeRest.
//  Não tem asserts: quem confere a resposta é o teste.
//
//  Todo usuário cadastrado por aqui tem o _id guardado numa lista,
//  e apagarCriados() remove todos no fim do teste. Assim a API
//  compartilhada não fica cheia de usuários de teste.
// ============================================================

class UsuariosApi {
  /**
   * @param {import('@playwright/test').APIRequestContext} request
   */
  constructor(request) {
    this.request = request;
    this.criados = [];
  }

  /**
   * Cadastra um usuário (POST /usuarios) e devolve a resposta.
   * Se o cadastro der certo, guarda o _id para a limpeza.
   */
  async cadastrar(usuario) {
    const resposta = await this.request.post('/usuarios', { data: usuario });

    if (resposta.status() === 201) {
      const { _id } = await resposta.json();
      this.criados.push(_id);
    }
    return resposta;
  }

  /** Busca um usuário pelo id (GET /usuarios/{id}). */
  async buscarPorId(id) {
    return this.request.get(`/usuarios/${id}`);
  }

  /** Apaga um usuário pelo id (DELETE /usuarios/{id}). */
  async apagar(id) {
    return this.request.delete(`/usuarios/${id}`);
  }

  /**
   * Apaga todos os usuários cadastrados por este cliente.
   * Apagar quem já foi apagado não dá erro (a API responde 200).
   */
  async apagarCriados() {
    for (const id of this.criados) {
      await this.apagar(id);
    }
    this.criados = [];
  }
}

module.exports = { UsuariosApi };
