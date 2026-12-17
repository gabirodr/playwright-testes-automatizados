// ============================================================
//  api/tests/usuarios.spec.js
//  Testes da API de usuários da ServeRest (https://serverest.dev).
//
//  Cenários:
//  1. Cadastrar um usuário válido
//  2. Cadastrar com e-mail já usado
//  3. Cadastrar sem um campo obrigatório (um teste para cada campo)
//  4. Cadastrar com e-mail inválido
//  5. Buscar um usuário pelo id
//  6. Buscar um usuário que não existe
//  7. Apagar um usuário
//  8. Editar um usuário (PUT) com dados válidos
//  9. Editar mantendo o próprio e-mail
//  10. Editar usando o e-mail de outro usuário
//  11. Editar sem um campo obrigatório (um teste para cada campo)
//  12. Editar um usuário que não existe (a API cria um novo)
//
//  Como rodar:
//  npm run test:api
//
//  Cada teste cadastra os seus próprios usuários, com e-mail único,
//  e a fixture usuariosApi apaga todos no final.
// ============================================================

const { test, expect } = require('../fixtures');
const { novoUsuario } = require('../data/usuario');

// Campos que a API exige no cadastro
const CAMPOS_OBRIGATORIOS = ['nome', 'email', 'password', 'administrador'];

test.describe('API de usuários da ServeRest', () => {
  // ============================================================
  // Cenário 1: cadastro válido
  // ============================================================
  test('cadastrar usuário válido deve retornar 201 e o id', async ({ usuariosApi }) => {
    const resposta = await usuariosApi.cadastrar(novoUsuario());
    const corpo = await resposta.json();

    expect(resposta.status()).toBe(201);
    expect(corpo.message).toBe('Cadastro realizado com sucesso');
    // O id tem 16 caracteres entre letras e números
    expect(corpo._id).toMatch(/^[A-Za-z0-9]{16}$/);
  });

  // ============================================================
  // Cenário 2: o mesmo e-mail não pode ser cadastrado duas vezes
  // ============================================================
  test('cadastrar com e-mail já usado deve retornar 400', async ({ usuariosApi, usuarioCriado }) => {
    // Tenta cadastrar outro usuário com o e-mail do que já existe
    const resposta = await usuariosApi.cadastrar({ ...novoUsuario(), email: usuarioCriado.email });

    expect(resposta.status()).toBe(400);
    expect(await resposta.json()).toEqual({ message: 'Este email já está sendo usado' });
  });

  // ============================================================
  // Cenário 3: cada campo obrigatório, um teste para cada
  // O teste é gerado por um "for" a partir da lista de campos.
  // ============================================================
  for (const campo of CAMPOS_OBRIGATORIOS) {
    test(`cadastrar sem ${campo} deve retornar 400`, async ({ usuariosApi }) => {
      const usuario = novoUsuario();
      delete usuario[campo];

      const resposta = await usuariosApi.cadastrar(usuario);

      expect(resposta.status()).toBe(400);
      // A API devolve a mensagem com o nome do campo que faltou
      expect(await resposta.json()).toEqual({ [campo]: `${campo} é obrigatório` });
    });
  }

  // ============================================================
  // Cenário 4: e-mail em formato inválido
  // ============================================================
  test('cadastrar com e-mail inválido deve retornar 400', async ({ usuariosApi }) => {
    const resposta = await usuariosApi.cadastrar({ ...novoUsuario(), email: 'sem-arroba' });

    expect(resposta.status()).toBe(400);
    expect(await resposta.json()).toEqual({ email: 'email deve ser um email válido' });
  });

  // ============================================================
  // Cenário 5: buscar pelo id devolve os dados cadastrados
  // ============================================================
  test('buscar usuário pelo id deve retornar os dados cadastrados', async ({ usuariosApi, usuarioCriado }) => {
    const resposta = await usuariosApi.buscarPorId(usuarioCriado._id);

    expect(resposta.status()).toBe(200);
    expect(await resposta.json()).toEqual(usuarioCriado);
  });

  // ============================================================
  // Cenário 6: id com formato certo, mas de um usuário que não existe
  // ============================================================
  test('buscar usuário que não existe deve retornar 400', async ({ usuariosApi }) => {
    const resposta = await usuariosApi.buscarPorId('idInexistente123');

    expect(resposta.status()).toBe(400);
    expect(await resposta.json()).toEqual({ message: 'Usuário não encontrado' });
  });

  // ============================================================
  // Cenário 7: apagar remove o usuário de verdade
  // ============================================================
  test('apagar usuário deve removê-lo', async ({ usuariosApi, usuarioCriado }) => {
    const apagado = await usuariosApi.apagar(usuarioCriado._id);

    expect(apagado.status()).toBe(200);
    expect(await apagado.json()).toEqual({ message: 'Registro excluído com sucesso' });

    // Depois de apagar, a busca não encontra mais
    const busca = await usuariosApi.buscarPorId(usuarioCriado._id);
    expect(busca.status()).toBe(400);
    expect(await busca.json()).toEqual({ message: 'Usuário não encontrado' });
  });

  // ============================================================
  // Cenário 8: editar com dados válidos
  // O que prova a edição é o GET depois: o 200 sozinho não basta.
  // ============================================================
  test('editar usuário com dados válidos deve alterar os dados', async ({ usuariosApi, usuarioCriado }) => {
    const { _id, ...dados } = usuarioCriado;
    const novosDados = { ...dados, nome: 'Nome Editado', password: 'novaSenha' };

    const resposta = await usuariosApi.editar(_id, novosDados);

    expect(resposta.status()).toBe(200);
    expect(await resposta.json()).toEqual({ message: 'Registro alterado com sucesso' });

    // Os dados novos aparecem na busca
    const busca = await usuariosApi.buscarPorId(_id);
    expect(await busca.json()).toEqual({ ...novosDados, _id });
  });

  // ============================================================
  // Cenário 9: reenviar o próprio e-mail não conta como repetido
  // ============================================================
  test('editar usuário mantendo o próprio e-mail deve retornar 200', async ({ usuariosApi, usuarioCriado }) => {
    const { _id, ...dados } = usuarioCriado;

    const resposta = await usuariosApi.editar(_id, { ...dados, nome: 'Outro Nome' });

    expect(resposta.status()).toBe(200);
    expect(await resposta.json()).toEqual({ message: 'Registro alterado com sucesso' });
  });

  // ============================================================
  // Cenário 10: o e-mail de outro usuário não pode ser usado
  // ============================================================
  test('editar usuário com o e-mail de outro usuário deve retornar 400', async ({ usuariosApi, usuarioCriado }) => {
    // Cria um segundo usuário, que fica com o e-mail a ser "roubado"
    const outro = novoUsuario();
    await usuariosApi.cadastrar(outro);

    const { _id, ...dados } = usuarioCriado;
    const resposta = await usuariosApi.editar(_id, { ...dados, email: outro.email });

    expect(resposta.status()).toBe(400);
    expect(await resposta.json()).toEqual({ message: 'Este email já está sendo usado' });
  });

  // ============================================================
  // Cenário 11: cada campo obrigatório na edição, um teste para cada
  // ============================================================
  for (const campo of CAMPOS_OBRIGATORIOS) {
    test(`editar usuário sem ${campo} deve retornar 400`, async ({ usuariosApi, usuarioCriado }) => {
      const { _id, ...dados } = usuarioCriado;
      delete dados[campo];

      const resposta = await usuariosApi.editar(_id, dados);

      expect(resposta.status()).toBe(400);
      expect(await resposta.json()).toEqual({ [campo]: `${campo} é obrigatório` });
    });
  }

  // ============================================================
  // Cenário 12: editar um usuário que não existe
  // Comportamento OBSERVADO da ServeRest, que provavelmente é um defeito
  // dela: em vez de devolver erro (404), o PUT CRIA um usuário novo, com
  // um id gerado pela API (e não o id enviado). Se a API for corrigida,
  // este teste deve ser revisto.
  // ============================================================
  test('editar usuário que não existe cria um usuário novo (comportamento da ServeRest)', async ({ usuariosApi }) => {
    const idEnviado = 'idInexistente123';

    const resposta = await usuariosApi.editar(idEnviado, novoUsuario());
    const corpo = await resposta.json();

    expect(resposta.status()).toBe(201);
    expect(corpo.message).toBe('Cadastro realizado com sucesso');
    // O id do usuário criado é gerado pela API, e não é o que foi enviado
    expect(corpo._id).toMatch(/^[A-Za-z0-9]{16}$/);
    expect(corpo._id).not.toBe(idEnviado);

    // O usuário criado existe de verdade
    expect((await usuariosApi.buscarPorId(corpo._id)).status()).toBe(200);
  });
});
