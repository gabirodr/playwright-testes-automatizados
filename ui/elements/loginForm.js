// ============================================================
//  elements/loginForm.js
//  Seletores (selectors) dos campos do formulário de login.
//
//  Regras de ouro no Playwright:
//  - Prefira "data-test" (estável, não muda com o design)
//  - Evite "css" ou "xpath" posicionais (quebram com mudanças de layout)
//  - Cada selector fica no elemento que o contém (isola mudanças)
//  ============================================================

const LOGIN_FORM = {
  // Campo de usuário - o Saucedemo usa data-test="username"
  username: '[data-test="username"]',

  // Campo de senha - o Saucedemo usa data-test="password"
  password: '[data-test="password"]',

  // Botão entrar - o Saucedemo usa data-test="login-button"
  submitButton: '[data-test="login-button"]',

  // URL de redirecionamento após login
  successRedirect: '/inventory.html',

  // Se o login der errado, aparece uma mensagem de erro
  errorMessage: '[data-test="error"]',
};

module.exports = { LOGIN_FORM };
