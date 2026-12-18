// ============================================================
//  desempenho/carga.js
//  Teste de carga (load): sobe até 5 usuários virtuais, mantém por
//  20 segundos e desce. Duração total: 40 segundos.
//
//  Para que serve:
//  Verificar se o sistema atende bem a carga que se espera no uso normal,
//  com tempos de resposta dentro do limite e sem erros. A carga fica
//  estável no platô, para medir o desempenho nessa condição.
//  Quando usar: antes de uma entrega importante e de forma periódica,
//  para perceber se o desempenho piorou.
//
//  Alvo: quickpizza.grafana.com, um site feito pela própria Grafana
//  para treinar testes com o k6.
//
//  Como rodar (no terminal, na pasta do projeto):
//  k6 run desempenho/carga.js
// ============================================================

import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  // Etapas da carga: o número de usuários virtuais muda gradualmente
  // até o valor de "target" durante o tempo de "duration".
  stages: [
    { duration: '10s', target: 5 }, // sobe de 0 até 5 usuários
    { duration: '20s', target: 5 }, // mantém 5 usuários (platô)
    { duration: '10s', target: 0 }, // desce de 5 até 0 usuários
  ],

  // Critérios de aprovação do teste inteiro
  thresholds: {
    // Menos de 1% das requisições podem falhar (0.01 = 1%)
    http_req_failed: ['rate<0.01'],

    // 95% das respostas bem-sucedidas devem levar menos de 500 ms.
    // O filtro {expected_response:true} deixa de fora as respostas com erro,
    // que já são controladas pelos critérios de http_req_failed e de checks.
    'http_req_duration{expected_response:true}': ['p(95)<500'],

    // Mais de 99% das conferências do check devem passar.
    // Sem este critério, um check que falha não reprova o teste.
    checks: ['rate>0.99'],
  },
};

export default function () {
  const resposta = http.get('https://quickpizza.grafana.com/api/quotes');

  check(resposta, {
    'status é 200': (r) => r.status === 200,
  });

  // Pausa de 1 segundo antes da próxima repetição, como uma pessoa
  // que lê a tela antes de fazer a próxima ação.
  sleep(1);
}
