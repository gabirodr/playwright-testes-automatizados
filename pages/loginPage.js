// ============================================================
//  pages/loginPage.js
//  Classe que representa a página de login do Saucedemo.
//
//  O que cada parte faz:
//  - constructor: recebe a instância do navegador (page)
//    e salva como atributo para usar nas ações abaixo
//  - open(): navega até a página de login
//  - login(usuario, senha): preenche e envia o formulário
//  - errorMessage(): devolve o locator da mensagem de erro
//    (quem verifica o texto é o teste, com expect)
//
//  IMPORTANTE: esta classe NÃO faz asserções (expect). Ela só
//  executa ações e devolve "locators".
//  ============================================================

const { LOGIN_FORM } = require('../elements/loginForm');
const { TIMEOUTS, BASE_URL } = require('../constants/index');

class LoginPage {
  // O navegador é passado para a classe e ficará disponível
  // para todas as funções da página
  constructor(page) {
    this.page = page;
  }

  /**
   * Navega até a página de login.
   * Exemplo de uso: await loginPage.open();
   */
  async open() {
    await this.page.goto(BASE_URL, { waitUntil: 'domcontentloaded', timeout: TIMEOUTS.normal });
  }

  /**
   * Preenche usuário e senha e clica no botão de login.
   * @param {string} username - O e-mail ou nome de usuário
   * @param {string} password - A senha
   * @returns {LoginPage} Retorna a própria instância (this) para encadear chamadas
   */
  async login(username, password) {
    await this.page.fill(LOGIN_FORM.username, username, { timeout: TIMEOUTS.normal });
    await this.page.fill(LOGIN_FORM.password, password, { timeout: TIMEOUTS.normal });
    await this.page.click(LOGIN_FORM.submitButton, { timeout: TIMEOUTS.normal });
    return this;
  }

  /**
   * Devolve o locator da mensagem de erro do login.
   * Quem verifica o texto é o teste, com expect (que espera sozinho):
   *   await expect(loginPage.errorMessage()).toContainText('locked out');
   */
  errorMessage() {
    return this.page.locator(LOGIN_FORM.errorMessage);
  }
}


module.exports = { LoginPage };
