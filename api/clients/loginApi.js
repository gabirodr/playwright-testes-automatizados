// ============================================================
//  api/clients/loginApi.js
//  Sabe COMO chamar o endpoint de login da ServeRest.
//  Não tem asserts: quem confere a resposta é o teste.
// ============================================================

class LoginApi {
  /**
   * @param {import('@playwright/test').APIRequestContext} request
   */
  constructor(request) {
    this.request = request;
  }

  /**
   * Faz o login (POST /login) e devolve a resposta.
   * Quando dá certo, a resposta traz o token no campo "authorization".
   * @param {{email?: string, password?: string}} credenciais
   */
  async fazerLogin(credenciais) {
    return this.request.post('/login', { data: credenciais });
  }
}

module.exports = { LoginApi };
