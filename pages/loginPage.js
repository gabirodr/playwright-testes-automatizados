// ============================================================
//  pages/loginPage.js
//  Classe que representa a página de login do Saucedemo.
//
//  O que cada parte faz:
//  - constructor: recebe a instância do navegador (page)
//    e salva como atributo para usar nas ações abaixo
//  - open(): navega até a página de login
//  - login(usuario, senha): preenche e envia o formulário
//  - isLoginSuccessful(): verifica se o login deu certo
//    (verifica se a URL mudou para a lista de produtos)
//  - getErrorMessage(): retorna a mensagem de erro, se houver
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
  * Verifica se o login foi bem-sucedido.
 * Espera a URL mudar para /inventory.html (até 8 segundos).
 * @returns {Promise<boolean>} true se o login foi aceito; false se o prazo acabou
 */
  async isLoginSuccessful() {
  try {
    await this.page.waitForURL(/inventory\.html/, { timeout: TIMEOUTS.normal });
    return true;
    } catch {
    return false;
    }
}

 /**
 * Espera a mensagem de erro aparecer e devolve o texto dela.
 * Se ela não aparecer dentro do prazo, o Playwright dá erro de tempo esgotado.
 * @returns {Promise<string>} O texto da mensagem de erro
 */
 async getErrorMessage() {
  const erro = this.page.locator(LOGIN_FORM.errorMessage);
  await erro.waitFor({ state: 'visible', timeout: TIMEOUTS.normal });
  const texto = await erro.textContent();
  return texto.trim();
  }
}



module.exports = { LoginPage };
