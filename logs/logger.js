// ============================================================
//  logs/logger.js
//  Logger personalizado que registra eventos e erros em um arquivo.
//  Assim fica fácil rastrear o que aconteceu durante uma execução
//  do teste, inclusive se ele falhar.
// ============================================================

const { join } = require('path');
const { appendFileSync, existsSync, mkdirSync } = require('fs');

// Caminho absoluto para a pasta logs/
// process.cwd() = diretório onde o Playwright está rodando (a raiz do projeto)
const LOG_DIR = join(process.cwd(), 'logs');

// Garante que a pasta logs/ existe
if (!existsSync(LOG_DIR)) {
  mkdirSync(LOG_DIR, { recursive: true });
}

// Nome do arquivo de log: logs/execucao-YYYY-MM-DD.log
const today = new Date().toISOString().split('T')[0];
const LOG_FILE = join(LOG_DIR, `execucao-${today}.log`);

/**
 * Registra uma mensagem de info no arquivo de log.
 * @param {string} message - O texto a ser registado
 * @param {any} [data] - Dados extras opcionais (objeto, que é convertido para string)
 */
function info(message, data) {
  const line = `[INFO]  ${new Date().toISOString()}  ${message}`;
  log(line, data);
}

/**
 * Registra uma mensagem de erro no arquivo de log.
 * @param {string} message - A mensagem de erro
 * @param {any} [error] - O erro ou stack, se disponível
 */
function error(message, error) {
  let detail = '';
  if (error) {
    detail = typeof error === 'string' ? error : error.stack || error.message || String(error);
  }
  const line = `[ERROR] ${new Date().toISOString()}  ${message}${detail ? '  ->  ' + detail : ''}`;
  log(line);
}

/**
 * Escreve a linha no arquivo e também exibe no terminal.
 * Por padrão o Playwright já mostra o que o teste faz, mas
 * nosso log é útil para ter um registro permanente em disco.
 */
function log(line, data) {
  // Formato legível
  console.log(line);
  // Versão extensa no arquivo (se habilitado no config)
  const full = data
    ? `${line}  |  Detalhe: ${JSON.stringify(data)}`
    : line;
  appendFileSync(LOG_FILE, full + '\n');
}

module.exports = { info, error };
