# Testes automatizados com Playwright (interface e API)

[![Testes Playwright](https://github.com/gabirodr/playwright-testes-automatizados/actions/workflows/playwright.yml/badge.svg)](https://github.com/gabirodr/playwright-testes-automatizados/actions/workflows/playwright.yml)

Projeto de testes automatizados usando **Playwright em JavaScript** (sem TypeScript), em duas frentes:

- **Interface (E2E):** login, produtos, carrinho, checkout e controle de acesso em https://www.saucedemo.com,
  um site de demonstração feito para treinar automação de testes.
- **API:** usuários, login e produtos em https://serverest.dev, uma API pública feita para treinar testes de API.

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
│   ├── clients/           # Como chamar cada endpoint (usuariosApi, loginApi, produtosApi)
│   ├── data/              # Geração de dados únicos (usuário com e-mail novo, produto com nome novo)
│   ├── features/          # Especificação em Gherkin (BDD, documentação)
│   ├── fixtures/          # Preparações prontas (clientes, tokens, usuário e produto criados, limpeza)
│   └── tests/             # Arquivos de teste reais (specs)
├── playwright.config.js   # Configuração do Playwright (projects ui e api)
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
| `api/clients/` | `usuariosApi.js`, `loginApi.js`, `produtosApi.js` | 🌐 Como chamar os endpoints (sem asserts) |
| `api/data/` | `usuario.js`, `produto.js` | 🔢 Gera usuário e produto novos, com e-mail e nome que nunca se repetem |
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
- **`playwright.config.js`**: configuração do Playwright, dividida em dois **projects**:
  `ui` (navegador, Saucedemo) e `api` (sem navegador, ServeRest), cada um com a sua pasta e o seu `baseURL`.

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
7. **Dados únicos e limpeza na API** - cada teste de API gera os seus próprios dados
   e apaga o que criou, para os testes não dependerem uns dos outros nem sujarem a API compartilhada.
8. **Evidências de falha** - quando um teste falha, o Playwright guarda uma captura
   de tela e o trace (passo a passo) em `test-results/`. Para abrir um trace:
   `npx playwright show-trace test-results/<pasta-do-teste>/trace.zip`.

## Ferramentas usadas

- **Playwright** - framework de testes E2E (navegador Chromium)
- **JavaScript (Node.js 20 ou mais recente)** - linguagem e ambiente de execução
- **Playwright `request`** - chamadas HTTP dos testes de API, sem navegador
- **Gherkin** - linguagem de especificação para BDD (arquivos `.feature`)

## Como rodar os testes

### Requisitos

- **Node.js 20 ou mais recente** (https://nodejs.org)

### 1. Instalar as dependências

```bash
npm install
npx playwright install chromium
```

O segundo comando baixa o navegador que o Playwright usa nos testes.

### 2. Rodar os testes

```bash
# Todos os testes (interface e API)
npm test

# Somente interface ou somente API
npm run test:interface
npm run test:api

# Somente uma área da interface
npm run test:login
npm run test:produtos
npm run test:checkout

# Com relatório HTML
npx playwright test --reporter=html
npx playwright show-report
```

Por padrão os testes rodam **sem janela** (headless), que é mais rápido.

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

Os testes (interface e API) rodam sozinhos no **GitHub Actions** a cada Pull Request e a cada push na `main`
(arquivo `.github/workflows/playwright.yml`). Também dá para rodar na hora, pelo botão
**Run workflow** da aba Actions. O selo no topo mostra o resultado da última execução.

Se algum teste falhar, o relatório HTML e os traces ficam disponíveis como **artefato**
da execução, na aba **Actions** do repositório, por 7 dias.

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

## Como atualizar o BDD (`ui/features/*.feature` e `api/features/*.feature`)

Os arquivos `.feature` são **apenas documentação**. Eles não são executados pelo
Playwright. Cada um descreve o teste de mesmo nome em `ui/tests/` ou `api/tests/`. Se quiser manter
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
