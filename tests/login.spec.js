// ============================================================
//  tests/login.spec.js
//  Teste E2E de login no Saucedemo.
//
//  Fluxo que testa:
//  1. Acessar a página de login
//  2. Fazer login com usuário válido (deve entrar com sucesso)
//  3. Fazer login com usuário "locked_out_user" (deve falhar com erro)
//  4. Login com senha errada (deve falhar com erro)
//
//  Como rodar:
//  npx playwright test tests/login.spec.js
//  npx playwright test --reporter=html        (gera relatório HTML)
//  npx playwright test --debug                (abre em modo debug)
//  ============================================================

const { test, expect } = require("@playwright/test");
const { LoginPage } = require("../pages/loginPage");
const { LOGIN_FORM } = require("../elements/loginForm");
const { USERS } = require("../constants/index");
const { info } = require("../logs/logger");

// Nossos "it"/"describe" do Playwright são chamados de "test" e
// "test.describe". Cada "test" é um cenário isolado.

test.describe("Login no Saucedemo", () => {
  // Instanciamos a página de login antes de cada teste
  // A cada teste, uma nova "page" é criada (isolated)
  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.open();
  });

  // ============================================================
  // Cenário 1: Login com usuário válido deve dar sucesso
  // ============================================================
  test("login com usuário padrão deve entrar na loja", async ({ page }) => {
    info("Iniciando teste de login com usuário padrão...");

    // Dados de login
    const dados = USERS.valid;

    // Executa o login
    await loginPage.login(dados.username, dados.password);

    // O teste falha se a lista de produtos não aparecer.
    // Esse expect espera sozinho a URL mudar (não precisa de "sleep").
    // O caminho vem do loginForm.js e é completado com o baseURL do config.
    await expect(page).toHaveURL(LOGIN_FORM.successRedirect);

    info("Login bem-sucedido! Usuário acessou a lista de produtos.");
  });

  // ============================================================
  // Cenário 2: Login com usuário "locked_out_user" deve falhar
  // ============================================================
  test("login com usuário bloqueado deve mostrar erro", async () => {
    info("Iniciando teste - login de usuário bloqueado...");

    const dados = USERS.locked;

    // Executa o login
    await loginPage.login(dados.username, dados.password);

    // Verifica se a mensagem de erro apareceu.
    // O Saucedemo exibe: "Epic sadface: Sorry, this user has been locked out."
    // toContainText espera a mensagem aparecer e tenta de novo até o timeout.
    await expect(loginPage.errorMessage()).toContainText("locked out");

    info("Mensagem de erro de usuário bloqueado exibida.");
  });

  // ============================================================
  // Cenário 3: Login com senha errada deve falhar
  // ============================================================
  test("login com senha inválida deve mostrar erro", async () => {
    info("Iniciando teste - login com senha inválida...");

    // Usamos o usuário válido, mas senha errada
    await loginPage.login(USERS.valid.username, "senha-errada");

    // Verifica se a mensagem de erro apareceu.
    // O Saucedemo exibe: "Epic sadface: Username and password do not match any user in this service"
    await expect(loginPage.errorMessage()).toContainText(
      "Username and password do not match"
    );

    info("Mensagem de erro de senha inválida exibida.");
  });
});
