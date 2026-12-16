// ============================================================
//  api/tests/login.spec.js
//  Testes da API de login da ServeRest (https://serverest.dev).
//
//  Cenários:
//  1. Login válido devolve o token
//  2. Login com senha errada
//  3. Login com e-mail que não existe
//  4. Login sem um campo obrigatório (um teste para cada campo)
//  5. Login com e-mail inválido
//  6. Login sem enviar nada
//
//  Como rodar:
//  npm run test:api
//
//  Os testes que precisam de um usuário pedem a fixture usuarioCriado,
//  que cadastra um usuário novo e o apaga no final.
// ============================================================

const { test, expect } = require('../fixtures');

// Campos que a API exige no login
const CAMPOS_OBRIGATORIOS = ['email', 'password'];

test.describe('API de login da ServeRest', () => {
  // ============================================================
  // Cenário 1: login válido devolve o token
  // ============================================================
  test('login válido deve retornar 200 e o token', async ({ loginApi, usuarioCriado }) => {
    const resposta = await loginApi.fazerLogin({
      email: usuarioCriado.email,
      password: usuarioCriado.password,
    });
    const corpo = await resposta.json();

    expect(resposta.status()).toBe(200);
    expect(corpo.message).toBe('Login realizado com sucesso');
    // O token vem no formato "Bearer " seguido de um JWT (três partes separadas por ponto)
    expect(corpo.authorization).toMatch(/^Bearer [\w-]+\.[\w-]+\.[\w-]+$/);
  });

  // ============================================================
  // Cenário 2: senha errada
  // ============================================================
  test('login com senha errada deve retornar 401', async ({ loginApi, usuarioCriado }) => {
    const resposta = await loginApi.fazerLogin({
      email: usuarioCriado.email,
      password: 'senhaErrada',
    });

    expect(resposta.status()).toBe(401);
    expect(await resposta.json()).toEqual({ message: 'Email e/ou senha inválidos' });
  });

  // ============================================================
  // Cenário 3: e-mail que não existe
  // A mensagem é a mesma da senha errada: a API não revela
  // se o e-mail existe ou não.
  // ============================================================
  test('login com e-mail que não existe deve retornar 401', async ({ loginApi }) => {
    const resposta = await loginApi.fazerLogin({
      email: `nao.existe.${Date.now()}@qa.com`,
      password: 'teste',
    });

    expect(resposta.status()).toBe(401);
    expect(await resposta.json()).toEqual({ message: 'Email e/ou senha inválidos' });
  });

  // ============================================================
  // Cenário 4: cada campo obrigatório, um teste para cada
  // O teste é gerado por um "for" a partir da lista de campos.
  // ============================================================
  for (const campo of CAMPOS_OBRIGATORIOS) {
    test(`login sem ${campo} deve retornar 400`, async ({ loginApi, usuarioCriado }) => {
      const credenciais = { email: usuarioCriado.email, password: usuarioCriado.password };
      delete credenciais[campo];

      const resposta = await loginApi.fazerLogin(credenciais);

      expect(resposta.status()).toBe(400);
      // A API devolve a mensagem com o nome do campo que faltou
      expect(await resposta.json()).toEqual({ [campo]: `${campo} é obrigatório` });
    });
  }

  // ============================================================
  // Cenário 5: e-mail em formato inválido
  // ============================================================
  test('login com e-mail inválido deve retornar 400', async ({ loginApi }) => {
    const resposta = await loginApi.fazerLogin({ email: 'sem-arroba', password: 'teste' });

    expect(resposta.status()).toBe(400);
    expect(await resposta.json()).toEqual({ email: 'email deve ser um email válido' });
  });

  // ============================================================
  // Cenário 6: sem enviar nada, a API lista tudo o que falta
  // ============================================================
  test('login sem enviar dados deve retornar 400 com os dois campos', async ({ loginApi }) => {
    const resposta = await loginApi.fazerLogin({});

    expect(resposta.status()).toBe(400);
    expect(await resposta.json()).toEqual({
      email: 'email é obrigatório',
      password: 'password é obrigatório',
    });
  });
});
