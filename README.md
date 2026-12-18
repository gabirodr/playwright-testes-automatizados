# Portfólio de automação de testes: interface, API, backend e desempenho

[![Testes Playwright](https://github.com/gabirodr/playwright-testes-automatizados/actions/workflows/playwright.yml/badge.svg)](https://github.com/gabirodr/playwright-testes-automatizados/actions/workflows/playwright.yml)

Projeto de automação de testes em quatro frentes. Interface, API e backend usam **Playwright em JavaScript**
(sem TypeScript), e o desempenho usa o **k6**:

- **Interface (E2E):** login, produtos, carrinho, checkout e controle de acesso em https://www.saucedemo.com,
  um site de demonstração feito para treinar automação de testes.
- **API:** usuários, login e produtos em https://serverest.dev, uma API pública feita para treinar testes de API.
- **Backend end-to-end:** o fluxo de compra na mesma API, encadeando várias chamadas (produto, carrinho, estoque).
- **Desempenho (k6):** testes de fumaça, carga e estresse contra https://quickpizza.grafana.com, um serviço da
  Grafana feito para treinar testes com o k6.

Os usuários e senhas da interface são os **públicos** do próprio Saucedemo. Nos testes de API,
cada teste cria os seus próprios dados (com e-mail único) e apaga tudo no final.

## O que os testes cobrem

### Interface (Saucedemo)

1. Login com usuário válido (`standard_user`) entra na loja
2. Login com usuário bloqueado (`locked_out_user`) mostra erro
3. Login com senha inválida mostra erro
4. A lista de produtos exibe os 6 produtos
5. Adicionar um produto atualiza o carrinho
6. Remover um produto esvazia o carrinho
7. A compra completa conclui o pedido
8. O resumo do pedido mostra o produto e o valor
9. Enviar o checkout sem preencher os dados mostra erro
10. Enviar o checkout sem o sobrenome mostra erro
11. Enviar o checkout sem o CEP mostra erro
12. Cancelar o checkout volta ao carrinho com o produto
13. Abrir a lista de produtos, o carrinho ou o checkout sem login volta para a tela de login com erro (3 testes, um por página)
14. A ordem padrão da lista é por nome, de A a Z
15. Ordenar por nome de Z a A inverte a ordem alfabética
16. Ordenar por preço, do menor para o maior
17. Ordenar por preço, do maior para o menor

### API (ServeRest)

- Cadastrar um usuário válido retorna 201 e o id
- Cadastrar com e-mail já usado retorna 400
- Cadastrar sem um campo obrigatório (nome, e-mail, senha ou administrador) retorna 400 com a mensagem do campo
- Cadastrar com e-mail inválido retorna 400
- Buscar um usuário pelo id retorna os dados cadastrados
- Buscar um usuário que não existe retorna 400
- Apagar um usuário o remove de verdade
- Editar um usuário altera os dados de verdade (conferido com uma busca depois), inclusive mantendo o próprio e-mail
- Editar um usuário com o e-mail de outro retorna 400, e sem um campo obrigatório retorna 400 com a mensagem do campo
- Editar um usuário que não existe **cria** um usuário novo (201), um comportamento da ServeRest registrado em teste
- Login válido retorna 200 e o token (formato Bearer)
- Login com senha errada ou com e-mail inexistente retorna 401, com a mesma mensagem (a API não revela se o e-mail existe)
- Login sem e-mail ou sem senha retorna 400 com a mensagem do campo
- Login com e-mail inválido retorna 400
- Login sem enviar dados retorna 400 listando os dois campos
- Cadastrar um produto como administrador retorna 201 e o id
- Cadastrar um produto com nome repetido retorna 400
- Cadastrar um produto sem token ou com token inválido retorna 401
- Cadastrar um produto como usuário comum retorna 403 (rota exclusiva para administradores)
- Cadastrar um produto sem um campo obrigatório (nome, preço, descrição ou quantidade) retorna 400 com a mensagem do campo
- Cadastrar um produto com preço negativo ou em texto retorna 400
- Buscar um produto pelo id retorna os dados cadastrados; buscar um que não existe retorna 400
- Apagar um produto sem token retorna 401, como usuário comum retorna 403 e como administrador o remove de verdade
- Editar um produto como administrador altera os dados de verdade; sem token (401) ou como usuário comum (403) não altera nada
- Editar um produto com o nome de outro, sem um campo obrigatório ou com preço negativo retorna 400
- Editar um produto que não existe **cria** um produto novo (201), um comportamento da ServeRest registrado em teste

### Backend end-to-end (ServeRest)

Cada teste conta uma história com várias chamadas e confere o **efeito** entre elas, principalmente o estoque:

- Compra concluída: o estoque fica reduzido, o carrinho guarda os itens com o preço calculado e depois some
- Compra cancelada: o estoque volta ao que era e o carrinho some
- Pedir mais do que existe no estoque é recusado, sem alterar o estoque nem criar carrinho
- Um produto que está num carrinho não pode ser apagado, e só pode depois que a compra é cancelada

### Desempenho (k6)

Cada teste tem critérios de aprovação (`thresholds`): se algum for ultrapassado, o k6 termina com erro.

- **Fumaça (smoke):** 1 usuário virtual por 10 segundos, sem nenhum erro aceito. Confirma que o sistema responde.
- **Carga (load):** sobe até 5 usuários, mantém por 20 segundos e desce. Verifica o desempenho no uso normal
  (menos de 1% de erros e 95% das respostas em menos de 500 ms).
- **Estresse (stress):** degraus de 5, 10 e 15 usuários, com critérios mais folgados. Mostra como o sistema se
  comporta quando a carga passa do normal.

## Estrutura do projeto

```
playwright-testes-automatizados/
├── ui/                    # Tudo dos testes de interface (navegador)
│   ├── constants/         # Usuários, produtos, dados do cliente (valores dos testes)
│   ├── elements/          # Seletores de DOM (botões, campos, etc.)
│   ├── features/          # Especificação em Gherkin (BDD, documentação)
│   ├── fixtures/          # Preparações prontas que os testes recebem (ex.: já logada)
│   ├── pages/             # Page Object Model (comportamento da página)
│   └── tests/             # Arquivos de teste reais (specs)
├── api/                   # Tudo dos testes de API (sem navegador)
│   ├── clients/           # Como chamar cada endpoint (usuariosApi, loginApi, produtosApi, carrinhosApi)
│   ├── data/              # Geração de dados únicos (usuário com e-mail novo, produto com nome novo)
│   ├── features/          # Especificação em Gherkin (BDD, documentação)
│   ├── fixtures/          # Preparações prontas (clientes, tokens, usuário e produto criados, limpeza)
│   └── tests/             # Arquivos de teste reais (specs)
├── backend/               # Testes de backend end-to-end (fluxos com várias chamadas)
│   ├── features/          # Especificação em Gherkin (BDD, documentação)
│   ├── fixtures/          # Estende as fixtures de api/ (acrescenta o cliente de carrinhos)
│   └── tests/             # Arquivos de teste reais (specs)
├── desempenho/            # Testes de desempenho com o k6 (smoke, carga e estresse)
├── playwright.config.js   # Configuração do Playwright (projects ui, api e backend)
├── package.json           # Dependências e scripts
└── README.md              # Este arquivo
```

## O que cada pasta faz

| Pasta | Arquivo | O que é |
|-------|---------|---------|
| `ui/features/` | `login.feature`, `produtos.feature`, `checkout.feature`, `acesso.feature` | 📖 **Documentação em Gherkin** (BDD) — regras do negócio |
| `ui/tests/` | `login.spec.js` | 💻 **Código que roda** — o teste real no navegador |
| `ui/tests/` | `produtos.spec.js` | 💻 Testes da lista de produtos e do carrinho |
| `ui/tests/` | `checkout.spec.js` | 💻 Testes do fluxo de compra (checkout) |
| `ui/tests/` | `acesso.spec.js` | 💻 Testes de controle de acesso (páginas internas sem login) |
| `ui/fixtures/` | `index.js` | 🧩 Preparações reutilizáveis (login pronto, páginas prontas) |
| `ui/pages/` | `loginPage.js`, `productPage.js`, `cartPage.js`, `checkoutPage.js` | 🧠 Comportamento de cada página (Page Object Model) |
| `ui/elements/` | `loginForm.js`, `productList.js`, `cart.js`, `checkout.js` | 🔍 Seletores de DOM (campos, botões) |
| `ui/constants/` | `index.js` | 🔢 Usuários, produtos, dados do cliente |
| `api/features/` | `usuarios.feature`, `login.feature` | 📖 Documentação em Gherkin da API |
| `api/tests/` | `usuarios.spec.js` | 💻 Testes da API de usuários (cadastro, busca, exclusão) |
| `api/tests/` | `login.spec.js` | 💻 Testes da API de login (token, senha errada, campos obrigatórios) |
| `api/tests/` | `produtos.spec.js` | 💻 Testes da API de produtos (permissões, validações, busca, exclusão) |
| `api/clients/` | `usuariosApi.js`, `loginApi.js`, `produtosApi.js`, `carrinhosApi.js` | 🌐 Como chamar os endpoints (sem asserts) |
| `api/data/` | `usuario.js`, `produto.js` | 🔢 Gera usuário e produto novos, com e-mail e nome que nunca se repetem |
| `backend/features/` | `compra.feature` | 📖 Documentação em Gherkin do fluxo de compra |
| `backend/tests/` | `compra.spec.js` | 💻 Fluxo de compra: concluir, cancelar, estoque insuficiente, produto em carrinho |
| `backend/fixtures/` | `index.js` | 🧩 Reaproveita as fixtures de `api/` e acrescenta o cliente de carrinhos |
| `desempenho/` | `smoke.js`, `carga.js`, `estresse.js` | ⏱️ Testes de desempenho com o k6, um para cada tipo (explicados no topo de cada arquivo) |
| `api/fixtures/` | `index.js` | 🧩 Clientes, tokens (administrador e comum), usuário e produto criados; apaga o que foi cadastrado no fim |

### Como funciona a separação

- **`ui/features/`**: arquivos `.feature` em formato Gherkin, escritos em português (`Dado/Quando/Então`).
  Serve como **documentação** da regra de negócio e pode ser lido por pessoas não técnicas.
- **`ui/tests/`**: arquivos `.js` com o **código real** do Playwright para a interface.
  São os testes que o navegador executa automaticamente.
- **`ui/pages/`**: classes que encapsulam o comportamento de cada página.
  Evitam duplicação de código e facilitam a manutenção.
- **`ui/fixtures/`**: preparações que os testes pedem como parâmetro (por exemplo, `productPage` já logada),
  para não repetir o login em cada arquivo.
- **`ui/elements/`**: arquivos com os seletores de DOM, que ficam isolados para que uma mudança na tela seja corrigida em um lugar só.
- **`ui/constants/`**: valores usados pelos testes (usuários e senhas de demonstração, produtos, dados do cliente) centralizados.
- **`api/clients/`**: classes que sabem **como chamar** cada endpoint. Fazem o papel do Page Object,
  mas para a API, e não conferem nada: quem confere a resposta é o teste.
- **`api/data/`**: gera os dados de cada teste. A API é compartilhada e não aceita e-mail repetido,
  então cada usuário sai com um e-mail novo.
- **`api/fixtures/`**: entrega os clientes da API, tokens prontos (administrador e usuário comum) e um usuário
  ou produto já cadastrado. Tudo que o teste cadastrar é apagado no fim, **mesmo se o teste falhar**.
  Os produtos são apagados antes dos usuários, porque o token de um administrador apagado deixa de valer.
- **`backend/`**: fluxos que encadeiam várias chamadas da API. Não repete código: as fixtures **estendem** as de
  `api/` (a dependência vai só de `backend` para `api`, nunca o contrário).
- **`desempenho/`**: scripts do k6 (JavaScript, mas executados pelo próprio k6, e não pelo Node). Cada arquivo
  traz no topo para que serve o teste e quando usá-lo.
- **`playwright.config.js`**: configuração do Playwright, dividida em três **projects**:
  `ui` (navegador, Saucedemo), `api` e `backend` (sem navegador, ServeRest), cada um com a sua pasta e o seu `baseURL`.

## Regras de ouro usadas

1. **Page Object Model** - cada página tem uma classe com o seu comportamento,
   para que os seletores não fiquem espalhados pelo código dos testes.
2. **Seletores estáveis** - prefere o atributo de teste do site (`data-test`),
   `name` e `role` em vez de CSS/XPath posicionais, que quebram com mudanças de design.
3. **Valores centralizados** - usuários, senhas e dados de teste ficam em `ui/constants/`,
   e a URL e o tempo de espera ficam no `playwright.config.js`, sem valores
   escritos direto nos testes.
4. **Esperas em vez de checagem única** - as verificações esperam o resultado
   aparecer (por exemplo, `expect(page).toHaveURL(...)` e `waitFor`), em vez de olhar a tela uma vez só.
5. **BDD em português** - os arquivos `.feature` documentam o que o
   teste faz, sem depender do código.
6. **Fixtures para a preparação** - o que todo teste precisa antes de começar
   (como estar logada) fica em `ui/fixtures/`, e o teste só pede o que usa.
7. **Dados únicos e limpeza na API e no backend** - cada teste de API gera os seus próprios dados
   e apaga o que criou, para os testes não dependerem uns dos outros nem sujarem a API compartilhada.
   A ordem importa: carrinhos, depois produtos, depois usuários (um produto em carrinho não pode ser apagado,
   e o token de um usuário apagado deixa de valer).
8. **Evidências de falha** - quando um teste falha, o Playwright guarda uma captura
   de tela e o trace (passo a passo) em `test-results/`. Para abrir um trace:
   `npx playwright show-trace test-results/<pasta-do-teste>/trace.zip`.

## Ferramentas usadas

- **Playwright** - framework de testes E2E (navegador Chromium)
- **JavaScript (Node.js 20 ou mais recente)** - linguagem e ambiente de execução
- **Playwright `request`** - chamadas HTTP dos testes de API, sem navegador
- **k6** - ferramenta da Grafana para testes de desempenho (carga e estresse)
- **Gherkin** - linguagem de especificação para BDD (arquivos `.feature`)

## Como rodar os testes

### Requisitos

- **Node.js 20 ou mais recente** (https://nodejs.org)
- **k6** (opcional): só para os testes de desempenho (instalação explicada mais abaixo)
- **Conexão com a internet**, porque os testes usam sites públicos feitos para treino

### 1. Instalar as dependências

```bash
npm install
npx playwright install chromium
```

O segundo comando baixa o navegador que o Playwright usa nos testes.

### 2. Rodar os testes

```bash
# Todos os testes do Playwright (interface, API e backend)
npm test

# Somente interface, somente API ou somente backend end-to-end
npm run test:interface
npm run test:api
npm run test:backend

# Somente uma área da interface
npm run test:login
npm run test:produtos
npm run test:checkout
npm run test:acesso

# Com relatório HTML
npx playwright test --reporter=html
npx playwright show-report
```

Por padrão os testes rodam **sem janela** (headless), que é mais rápido.

### Testes de desempenho (k6)

O k6 é um programa à parte (não vem do `npm`). Instale-o seguindo
https://grafana.com/docs/k6/latest/set-up/install-k6/ (no Windows: `winget install GrafanaLabs.k6`).

```bash
npm run test:smoke      # 1 usuário, 10 segundos
npm run test:carga      # sobe até 5 usuários, 40 segundos
npm run test:estresse   # degraus até 15 usuários, 55 segundos
```

Se algum critério de aprovação for ultrapassado, o k6 mostra o critério com `✗` e termina com código de saída
diferente de zero. Os alvos são mantidos com carga baixa de propósito, porque o serviço é compartilhado.

### 3. Acompanhar os testes na tela

```bash
# Abre o navegador visível enquanto o teste roda
npm run test:headed

# Abre o UI Mode: lista de testes, botão de play e linha do tempo com cada passo
npm run test:ui
```

### 4. Modo debug

```bash
npm run test:debug
```

Isso abre o **Playwright Inspector**, uma janela que executa o teste passo a passo.

## Integração contínua (CI)

Os testes (interface, API e backend) rodam sozinhos no **GitHub Actions** a cada Pull Request e a cada push na `main`
(arquivo `.github/workflows/playwright.yml`). Também dá para rodar na hora, pelo botão
**Run workflow** da aba Actions. O selo no topo mostra o resultado da última execução.

Se algum teste falhar, o relatório HTML e os traces ficam disponíveis como **artefato**
da execução, na aba **Actions** do repositório, por 7 dias.

### Testes de desempenho na CI

Os testes de desempenho têm um workflow à parte (`.github/workflows/desempenho.yml`) que **só roda sob demanda**:
na aba **Actions**, escolha **Testes de desempenho**, clique em **Run workflow** e selecione `smoke`, `carga`
ou `estresse`. Eles não rodam a cada Pull Request, porque teste de carga não deve ser disparado automaticamente
contra um serviço compartilhado. O resumo de cada execução fica como artefato por 7 dias.

## Como adicionar um novo teste

**Interface:**

1. Crie um novo arquivo `ui/tests/novo-teste.spec.js`
2. Importe `test` e `expect` de `../fixtures` e peça as fixtures que você precisa
   (por exemplo, `async ({ productPage }) => { ... }`)
3. Siga o padrão `test.describe` → `test(...)`
4. Execute com `npm run test:interface`

**API:**

1. Crie o arquivo em `api/tests/` e importe `test` e `expect` de `../fixtures`
2. Peça as fixtures que precisar: os clientes (`usuariosApi`, `loginApi`, `produtosApi`), os tokens (`tokenAdmin`, `tokenComum`) e os dados prontos (`usuarioCriado`, `produtoCriado`)
3. Gere os dados com `novoUsuario()` ou `novoProduto()`, para o e-mail e o nome nunca repetirem
4. Execute com `npm run test:api`

**Backend end-to-end:**

1. Crie o arquivo em `backend/tests/` e importe `test` e `expect` de `../fixtures` (que já traz tudo o que as fixtures de `api/` oferecem, mais o `carrinhosApi`)
2. Conte uma história com várias chamadas e confira o **efeito** entre elas (por exemplo, o estoque)
3. Execute com `npm run test:backend`

## Como atualizar o BDD (`ui/features`, `api/features` e `backend/features`)

Os arquivos `.feature` são **apenas documentação**. Eles não são executados pelo
Playwright. Cada um descreve o teste de mesmo nome em `ui/tests/`, `api/tests/` ou `backend/tests/`. Se quiser manter
os cenários atualizados, edite o arquivo correspondente seguindo a sintaxe Gherkin.
A primeira linha `# language: pt` faz as palavras-chave serem em português:

```gherkin
# language: pt
Funcionalidade: Título da funcionalidade

  Cenário: Descrição do cenário
    Dado que [estado inicial]
    Quando [ação]
    Então [resultado esperado]
```
