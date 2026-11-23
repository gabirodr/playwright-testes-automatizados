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
const { USERS } = require("../constants/index");
const { info, error } = require("../logs/logger");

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

    // Verifica se o login foi bem-sucedido
    const ok = await loginPage.isLoginSuccessful();

    // Registrar no log
    if (ok) {
      info("Login bem-sucedido! Usuário acessou a lista de produtos.");
    } else {
      error("Falha no login - ainda está na tela de login.");
    }

    // O teste falha se a lista de produtos não aparecer
    await expect(page).toHaveURL(/inventory\.html/);
  });

  // ============================================================
  // Cenário 2: Login com usuário "locked_out_user" deve falhar
  // ============================================================
  test("login com usuário bloqueado deve mostrar erro", async ({ page }) => {
    info("Iniciando teste - login de usuário bloqueado...");

    const dados = USERS.locked;

    // Executa o login
    await loginPage.login(dados.username, dados.password);

    // Verifica se a mensagem de erro apareceu
    // O Saucedemo exibe: "Epic sadface: Sorry, this user has been locked out."
    const mensagem = await loginPage.getErrorMessage();

    info(`Mensagem de erro retornada: "${mensagem}"`);

    // Verificação com Expect
    expect(mensagem).toContain("locked out");
  });

  // ============================================================
  // Cenário 3: Login com senha errada deve falhar
  // ============================================================
  test("login com senha inválida deve mostrar erro", async ({ page }) => {
    info("Iniciando teste - login com senha inválida...");

    // Usamos o usuário válido, mas senha errada
    await loginPage.login(USERS.valid.username, "senha-errada");

    // Verifica se a mensagem de erro apareceu
    // O Saucedemo exibe: "Epic sadface: Username and password do not match any user in this service"
    const mensagem = await loginPage.getErrorMessage();

    
    info(`Mensagem de erro retornada: "${mensagem}"`);

    expect(mensagem).toContain("Username and password do not match");
  });
});
