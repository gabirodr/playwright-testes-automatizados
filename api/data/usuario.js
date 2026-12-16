// ============================================================
//  api/data/usuario.js
//  Gera os dados de usuário usados nos testes de API.
//
//  A ServeRest é compartilhada e não aceita e-mail repetido.
//  Por isso cada usuário sai com um e-mail novo, montado com
//  o horário atual (em milissegundos) mais um número aleatório.
//  O número aleatório evita empate quando dois testes rodam
//  em paralelo no mesmo milissegundo.
// ============================================================

/**
 * Monta um usuário novo, com e-mail que nunca se repete.
 * @param {{administrador?: 'true' | 'false'}} opcoes
 * @returns {{nome: string, email: string, password: string, administrador: string}}
 */
function novoUsuario({ administrador = 'true' } = {}) {
  const id = `${Date.now()}${Math.floor(Math.random() * 1000)}`;

  return {
    nome: `Usuario Teste ${id}`,
    email: `teste.${id}@qa.com`,
    password: 'teste',
    administrador,
  };
}

module.exports = { novoUsuario };
