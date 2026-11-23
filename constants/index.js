// ============================================================
//  constants/index.js
//  Arquivo de constantes globais do projeto.
//  Reúne URLs, tempos de espera, credenciais e valores fixos.
// ============================================================

const BASE_URL = 'https://www.saucedemo.com';

// Tempo máximo que o navegador espera por uma ação
// (ex.: clicar, digitar, carregar elemento).
const TIMEOUTS = {
  short: 3000,   // espera curta: exibir alerta, animação rápida
  normal: 8000,  // espera média: carregar página, lista de produtos
  long: 12000,   // espera longa: redirecionamento, página pesada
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

// Nomes de produtos usados nos testes (opcional, para verificação)
const PRODUCTS = {
  'Sauce Labs Backpack': 'Sauce Labs Backpack',
  'Sauce Labs Bike Light': 'Sauce Labs Bike Light',
};

module.exports = {
  BASE_URL,
  TIMEOUTS,
  USERS,
  PRODUCTS,
};
