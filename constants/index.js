// ============================================================
//  constants/index.js
//  Arquivo de constantes globais do projeto.
//  Reúne URLs, tempos de espera, credenciais e valores fixos.
// ============================================================

// A URL do site e o tempo padrão de cada ação (clicar, preencher)
// ficam no playwright.config.js (baseURL e actionTimeout).
// Aqui só ficam os tempos ESPECIAIS, para esperas mais longas que o padrão.
const TIMEOUTS = {
  long: 12000,   // espera longa: carregar a lista de produtos após o login
};

// Dados fictícios de login (usuário padrão do Saucedemo)
const USERS = {
  valid: {
    username: 'standard_user',
    password: 'secret_sauce',
  },
  locked: {
    username: 'locked_out_user',
    password: 'secret_sauce',
  },
};

// Nomes dos produtos usados nos testes (iguais aos exibidos no site)
const PRODUCTS = {
  'Sauce Labs Backpack': 'Sauce Labs Backpack',
  'Sauce Labs Bike Light': 'Sauce Labs Bike Light',
};

// Dados fictícios do cliente para preencher o checkout
const CUSTOMER = {
  firstName: 'Maria',
  lastName: 'Silva',
  postalCode: '30000-000',
};

module.exports = {
  TIMEOUTS,
  USERS,
  PRODUCTS,
  CUSTOMER,
};
