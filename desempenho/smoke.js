// ============================================================
//  desempenho/smoke.js
//  Teste de fumaça (smoke): 1 usuário virtual por 10 segundos.
//
//  Para que serve:
//  Confirmar que o sistema está no ar e responde corretamente antes de
//  gastar tempo com testes de carga maiores. É o teste mais leve e mais
//  rápido, e por isso os critérios são rígidos: nenhum erro é aceito.
//  Quando usar: a cada mudança, como primeira verificação.
//
//  Alvo: quickpizza.grafana.com, um site feito pela própria Grafana
//  para treinar testes com o k6.
//
//  Como rodar (no terminal, na pasta do projeto):
//  k6 run desempenho/smoke.js
// ============================================================

import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  // 1 usuário virtual repetindo a função por 10 segundos
  vus: 1,
  duration: '10s',

  // Critérios de aprovação do teste inteiro
  thresholds: {
    // Nenhuma requisição pode falhar
    http_req_failed: ['rate==0'],

    // 95% das respostas bem-sucedidas devem levar menos de 500 ms.
    // O filtro {expected_response:true} deixa de fora as respostas com erro,
    // que já são controladas pelos critérios de http_req_failed e de checks.
    'http_req_duration{expected_response:true}': ['p(95)<500'],

    // Todas as conferências do check devem passar
    checks: ['rate==1'],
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
