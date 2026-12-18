// ============================================================
//  desempenho/estresse.js
//  Teste de estresse (stress): a carga sobe em degraus, de 5 para 10 e
//  para 15 usuários virtuais, e cada degrau se mantém por 10 segundos.
//  Duração total: 55 segundos.
//
//  Para que serve:
//  Descobrir como o sistema se comporta quando a carga passa do uso normal:
//  em qual degrau o tempo de resposta começa a subir, quando aparecem os
//  erros e se o sistema volta ao normal quando a carga diminui. Por isso
//  os critérios são mais folgados do que os do teste de carga: o objetivo é
//  observar onde o desempenho piora, e não exigir o desempenho ideal.
//  Quando usar: para conhecer o limite do sistema e planejar a capacidade.
//
//  Alvo: quickpizza.grafana.com, um site feito pela própria Grafana
//  para treinar testes com o k6. A carga máxima é mantida baixa de
//  propósito, pois o site é compartilhado.
//
//  Como rodar (no terminal, na pasta do projeto):
//  k6 run desempenho/estresse.js
// ============================================================

import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  // Etapas da carga: cada degrau sobe e depois se mantém.
  // O número de usuários virtuais muda gradualmente até o valor de
  // "target" durante o tempo de "duration".
  stages: [
    { duration: '5s', target: 5 },   // sobe de 0 até 5 usuários
    { duration: '10s', target: 5 },  // mantém 5 usuários (degrau 1)
    { duration: '5s', target: 10 },  // sobe de 5 até 10 usuários
    { duration: '10s', target: 10 }, // mantém 10 usuários (degrau 2)
    { duration: '5s', target: 15 },  // sobe de 10 até 15 usuários
    { duration: '10s', target: 15 }, // mantém 15 usuários (degrau 3)
    { duration: '10s', target: 0 },  // desce de 15 até 0 usuários (recuperação)
  ],

  // Critérios de aprovação do teste inteiro, mais folgados que os da carga
  thresholds: {
    // Até 5% das requisições podem falhar (0.05 = 5%)
    http_req_failed: ['rate<0.05'],

    // 95% das respostas bem-sucedidas devem levar menos de 1 segundo.
    // O filtro {expected_response:true} deixa de fora as respostas com erro,
    // que já são controladas pelos critérios de http_req_failed e de checks.
    'http_req_duration{expected_response:true}': ['p(95)<1000'],

    // Mais de 95% das conferências do check devem passar
    checks: ['rate>0.95'],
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
