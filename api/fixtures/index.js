// ============================================================
//  api/fixtures/index.js
//  Preparações prontas que os testes de API recebem como parâmetro.
//
//  Fixtures disponíveis:
//  - usuariosApi:   cliente de usuários. Ao fim do teste, apaga todos
//                   os usuários que foram cadastrados por ele
//  - usuarioCriado: um usuário novo, já cadastrado, com o _id
//  - loginApi:      cliente de login
//  - tokenAdmin:    token de um administrador novo (já cadastrado e logado)
//  - tokenComum:    token de um usuário comum novo (já cadastrado e logado)
//  - produtosApi:   cliente de produtos. Ao fim do teste, apaga todos
//                   os produtos que foram cadastrados por ele
//  - produtoCriado: um produto novo, já cadastrado por um administrador
//
//  Tudo que vem DEPOIS do "use" roda quando o teste termina,
//  mesmo se ele falhar. É onde a limpeza acontece.
//
//  Ordem da limpeza: os produtos precisam ser apagados ANTES dos
//  usuários, porque o token de um administrador apagado deixa de
//  valer. Por isso produtosApi depende de usuariosApi: o Playwright
//  desfaz primeiro quem depende (produtos) e depois quem é dependência
//  (usuários).
// ============================================================

const base = require('@playwright/test');
const { UsuariosApi } = require('../clients/usuariosApi');
const { LoginApi } = require('../clients/loginApi');
const { ProdutosApi } = require('../clients/produtosApi');
const { novoUsuario } = require('../data/usuario');
const { novoProduto } = require('../data/produto');

/**
 * Cadastra um usuário novo, faz login com ele e devolve o token.
 * Se alguma das duas etapas falhar, o erro diz qual foi.
 */
async function criarUsuarioELogar(usuariosApi, loginApi, administrador) {
  const usuario = novoUsuario({ administrador });

  const cadastro = await usuariosApi.cadastrar(usuario);
  base.expect(cadastro.status(), 'cadastro de preparação').toBe(201);

  const login = await loginApi.fazerLogin({ email: usuario.email, password: usuario.password });
  base.expect(login.status(), 'login de preparação').toBe(200);

  const { authorization } = await login.json();
  return authorization;
}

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

  tokenAdmin: async ({ usuariosApi, loginApi }, use) => {
    await use(await criarUsuarioELogar(usuariosApi, loginApi, 'true'));
  },

  tokenComum: async ({ usuariosApi, loginApi }, use) => {
    await use(await criarUsuarioELogar(usuariosApi, loginApi, 'false'));
  },

  // Depende de usuariosApi só para a ordem da limpeza (veja o topo do arquivo)
  produtosApi: async ({ request, usuariosApi }, use) => {
    const produtosApi = new ProdutosApi(request);
    await use(produtosApi);

    // Limpeza: apaga os produtos cadastrados, enquanto o administrador ainda existe
    await produtosApi.apagarCriados();
  },

  // Cadastra um produto antes do teste, como administrador, e entrega
  // os dados dele junto com o _id. A limpeza é feita por produtosApi.
  produtoCriado: async ({ produtosApi, tokenAdmin }, use) => {
    const produto = novoProduto();
    const resposta = await produtosApi.cadastrar(produto, tokenAdmin);

    base.expect(resposta.status(), 'cadastro de produto de preparação').toBe(201);

    const { _id } = await resposta.json();
    await use({ ...produto, _id });
  },
});

// Os testes importam "test" e "expect" daqui, e não de @playwright/test.
module.exports = { test, expect: base.expect };
