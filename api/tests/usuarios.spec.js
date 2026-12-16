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
});
