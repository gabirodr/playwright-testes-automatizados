// ============================================================
//  api/tests/produtos.spec.js
//  Testes da API de produtos da ServeRest (https://serverest.dev).
//
//  Cadastrar e apagar produtos exigem o token de um administrador.
//  Buscar um produto não exige token.
//
//  Cenários:
//  1. Cadastrar um produto como administrador
//  2. Cadastrar com nome repetido
//  3. Cadastrar sem token, com token inválido ou como usuário comum
//  4. Cadastrar sem um campo obrigatório (um teste para cada campo)
//  5. Cadastrar com preço inválido
//  6. Buscar um produto pelo id
//  7. Buscar um produto que não existe
//  8. Apagar um produto (sem token, como usuário comum e como administrador)
//
//  Como rodar:
//  npm run test:api
//
//  Os tokens vêm das fixtures tokenAdmin e tokenComum, que cadastram
//  um usuário novo e fazem o login. Tudo que o teste cria é apagado
//  no final.
// ============================================================

const { test, expect } = require('../fixtures');
const { novoProduto } = require('../data/produto');

// Campos que a API exige no cadastro de produto
const CAMPOS_OBRIGATORIOS = ['nome', 'preco', 'descricao', 'quantidade'];

// Mensagem da API quando o token falta ou não vale
const MENSAGEM_SEM_TOKEN =
  'Token de acesso ausente, inválido, expirado ou usuário do token não existe mais';

// Mensagem da API quando um usuário comum tenta uma ação de administrador
const MENSAGEM_SO_ADMIN = 'Rota exclusiva para administradores';

test.describe('API de produtos da ServeRest', () => {
  // ============================================================
  // Cenário 1: cadastro válido como administrador
  // ============================================================
  test('cadastrar produto como administrador deve retornar 201 e o id', async ({ produtosApi, tokenAdmin }) => {
    const resposta = await produtosApi.cadastrar(novoProduto(), tokenAdmin);
    const corpo = await resposta.json();

    expect(resposta.status()).toBe(201);
    expect(corpo.message).toBe('Cadastro realizado com sucesso');
    // O id tem 16 caracteres entre letras e números
    expect(corpo._id).toMatch(/^[A-Za-z0-9]{16}$/);
  });

  // ============================================================
  // Cenário 2: o nome do produto é único
  // ============================================================
  test('cadastrar produto com nome repetido deve retornar 400', async ({ produtosApi, produtoCriado, tokenAdmin }) => {
    // Tenta cadastrar outro produto com o nome do que já existe
    const resposta = await produtosApi.cadastrar({ ...novoProduto(), nome: produtoCriado.nome }, tokenAdmin);

    expect(resposta.status()).toBe(400);
    expect(await resposta.json()).toEqual({ message: 'Já existe produto com esse nome' });
  });

  // ============================================================
  // Cenário 3: sem permissão para cadastrar
  // ============================================================
  test('cadastrar produto sem token deve retornar 401', async ({ produtosApi }) => {
    const resposta = await produtosApi.cadastrar(novoProduto());

    expect(resposta.status()).toBe(401);
    expect(await resposta.json()).toEqual({ message: MENSAGEM_SEM_TOKEN });
  });

  test('cadastrar produto com token inválido deve retornar 401', async ({ produtosApi }) => {
    const resposta = await produtosApi.cadastrar(novoProduto(), 'Bearer tokenInvalido');

    expect(resposta.status()).toBe(401);
    expect(await resposta.json()).toEqual({ message: MENSAGEM_SEM_TOKEN });
  });

  test('cadastrar produto como usuário comum deve retornar 403', async ({ produtosApi, tokenComum }) => {
    const resposta = await produtosApi.cadastrar(novoProduto(), tokenComum);

    expect(resposta.status()).toBe(403);
    expect(await resposta.json()).toEqual({ message: MENSAGEM_SO_ADMIN });
  });

  // ============================================================
  // Cenário 4: cada campo obrigatório, um teste para cada
  // O teste é gerado por um "for" a partir da lista de campos.
  // ============================================================
  for (const campo of CAMPOS_OBRIGATORIOS) {
    test(`cadastrar produto sem ${campo} deve retornar 400`, async ({ produtosApi, tokenAdmin }) => {
      const produto = novoProduto();
      delete produto[campo];

      const resposta = await produtosApi.cadastrar(produto, tokenAdmin);

      expect(resposta.status()).toBe(400);
      // A API devolve a mensagem com o nome do campo que faltou
      expect(await resposta.json()).toEqual({ [campo]: `${campo} é obrigatório` });
    });
  }

  // ============================================================
  // Cenário 5: preço inválido
  // ============================================================
  test('cadastrar produto com preço negativo deve retornar 400', async ({ produtosApi, tokenAdmin }) => {
    const resposta = await produtosApi.cadastrar({ ...novoProduto(), preco: -5 }, tokenAdmin);

    expect(resposta.status()).toBe(400);
    expect(await resposta.json()).toEqual({ preco: 'preco deve ser um número positivo' });
  });

  test('cadastrar produto com preço em texto deve retornar 400', async ({ produtosApi, tokenAdmin }) => {
    const resposta = await produtosApi.cadastrar({ ...novoProduto(), preco: 'abc' }, tokenAdmin);

    expect(resposta.status()).toBe(400);
    expect(await resposta.json()).toEqual({ preco: 'preco deve ser um número' });
  });

  // ============================================================
  // Cenário 6: buscar pelo id devolve os dados cadastrados
  // ============================================================
  test('buscar produto pelo id deve retornar os dados cadastrados', async ({ produtosApi, produtoCriado }) => {
    const resposta = await produtosApi.buscarPorId(produtoCriado._id);

    expect(resposta.status()).toBe(200);
    expect(await resposta.json()).toEqual(produtoCriado);
  });

  // ============================================================
  // Cenário 7: id com formato certo, mas de um produto que não existe
  // ============================================================
  test('buscar produto que não existe deve retornar 400', async ({ produtosApi }) => {
    const resposta = await produtosApi.buscarPorId('idInexistente123');

    expect(resposta.status()).toBe(400);
    expect(await resposta.json()).toEqual({ message: 'Produto não encontrado' });
  });

  // ============================================================
  // Cenário 8: apagar exige administrador
  // ============================================================
  test('apagar produto sem token deve retornar 401', async ({ produtosApi, produtoCriado }) => {
    const resposta = await produtosApi.apagar(produtoCriado._id);

    expect(resposta.status()).toBe(401);
    expect(await resposta.json()).toEqual({ message: MENSAGEM_SEM_TOKEN });

    // O produto continua lá
    expect((await produtosApi.buscarPorId(produtoCriado._id)).status()).toBe(200);
  });

  test('apagar produto como usuário comum deve retornar 403', async ({ produtosApi, produtoCriado, tokenComum }) => {
    const resposta = await produtosApi.apagar(produtoCriado._id, tokenComum);

    expect(resposta.status()).toBe(403);
    expect(await resposta.json()).toEqual({ message: MENSAGEM_SO_ADMIN });

    // O produto continua lá
    expect((await produtosApi.buscarPorId(produtoCriado._id)).status()).toBe(200);
  });

  test('apagar produto como administrador deve removê-lo', async ({ produtosApi, produtoCriado, tokenAdmin }) => {
    const apagado = await produtosApi.apagar(produtoCriado._id, tokenAdmin);

    expect(apagado.status()).toBe(200);
    expect(await apagado.json()).toEqual({ message: 'Registro excluído com sucesso' });

    // Depois de apagar, a busca não encontra mais
    const busca = await produtosApi.buscarPorId(produtoCriado._id);
    expect(busca.status()).toBe(400);
    expect(await busca.json()).toEqual({ message: 'Produto não encontrado' });
  });
});
