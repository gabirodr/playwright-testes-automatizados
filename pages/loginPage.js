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
    // '/' é completado com o baseURL do playwright.config.js
    await this.page.goto('/', { waitUntil: 'domcontentloaded' });
  }

  /**
   * Preenche usuário e senha e clica no botão de login.
   * @param {string} username - O e-mail ou nome de usuário
   * @param {string} password - A senha
   * @returns {LoginPage} Retorna a própria instância (this) para encadear chamadas
   */
  async login(username, password) {
    await this.page.locator(LOGIN_FORM.username).fill(username);
    await this.page.locator(LOGIN_FORM.password).fill(password);
    await this.page.locator(LOGIN_FORM.submitButton).click();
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
