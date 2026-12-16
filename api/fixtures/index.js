// ============================================================
//  api/fixtures/index.js
//  Preparações prontas que os testes de API recebem como parâmetro.
//
//  Fixtures disponíveis:
//  - usuariosApi:   cliente de usuários. Ao fim do teste, apaga todos
//                   os usuários que foram cadastrados por ele
//  - usuarioCriado: um usuário novo, já cadastrado, com o _id
//  - loginApi:      cliente de login
//
//  Tudo que vem DEPOIS do "use" roda quando o teste termina,
//  mesmo se ele falhar. É onde a limpeza acontece.
// ============================================================

const base = require('@playwright/test');
const { UsuariosApi } = require('../clients/usuariosApi');
const { LoginApi } = require('../clients/loginApi');
const { novoUsuario } = require('../data/usuario');

const test = base.test.extend({
  usuariosApi: async ({ request }, use) => {
    const usuariosApi = new UsuariosApi(request);
    await use(usuariosApi);

    // Limpeza: apaga o que o teste cadastrou
    await usuariosApi.apagarCriados();
  },

  // Cadastra um usuário antes do teste e entrega os dados dele
  // junto com o _id. A limpeza é feita pela fixture usuariosApi.
  usuarioCriado: async ({ usuariosApi }, use) => {
    const usuario = novoUsuario();
    const resposta = await usuariosApi.cadastrar(usuario);

    // Se o cadastro da preparação falhar, o erro aparece aqui, com clareza
    base.expect(resposta.status(), 'cadastro de preparação').toBe(201);

    const { _id } = await resposta.json();
    await use({ ...usuario, _id });
  },

  loginApi: async ({ request }, use) => {
    await use(new LoginApi(request));
  },
});

// Os testes importam "test" e "expect" daqui, e não de @playwright/test.
module.exports = { test, expect: base.expect };
