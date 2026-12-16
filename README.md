# Playwright E2E - Loja Saucedemo

[![Testes Playwright](https://github.com/gabirodr/playwright-testes-automatizados/actions/workflows/playwright.yml/badge.svg)](https://github.com/gabirodr/playwright-testes-automatizados/actions/workflows/playwright.yml)

Projeto de testes automatizados de ponta a ponta (E2E) usando **Playwright em JavaScript** (sem TypeScript).
A automação testa login, produtos, carrinho e checkout em https://www.saucedemo.com, um site de demonstração feito para treinar automação de testes.
Os usuários e senhas usados no projeto são os **públicos** do próprio Saucedemo.

## O que os testes cobrem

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
├── playwright.config.js   # Configuração do Playwright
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
- **`playwright.config.js`**: configuração do Playwright, incluindo a URL do site (`baseURL`) e o tempo padrão de cada ação (`actionTimeout`).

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
7. **Evidências de falha** - quando um teste falha, o Playwright guarda uma captura
   de tela e o trace (passo a passo) em `test-results/`. Para abrir um trace:
   `npx playwright show-trace test-results/<pasta-do-teste>/trace.zip`.

## Ferramentas usadas

- **Playwright** - framework de testes E2E (navegador Chromium)
- **JavaScript (Node.js 20 ou mais recente)** - linguagem e ambiente de execução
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
# Todos os testes
npx playwright test

# Somente uma área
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

Os testes rodam sozinhos no **GitHub Actions** a cada Pull Request e a cada push na `main`
(arquivo `.github/workflows/playwright.yml`). Também dá para rodar na hora, pelo botão
**Run workflow** da aba Actions. O selo no topo mostra o resultado da última execução.

Se algum teste falhar, o relatório HTML e os traces ficam disponíveis como **artefato**
da execução, na aba **Actions** do repositório, por 7 dias.

## Como adicionar um novo teste

1. Crie um novo arquivo `ui/tests/novo-teste.spec.js`
2. Importe `test` e `expect` de `../fixtures` e peça as fixtures que você precisa
   (por exemplo, `async ({ productPage }) => { ... }`)
3. Siga o padrão `test.describe` → `test(...)`
4. Execute com `npx playwright test`

## Como atualizar o BDD (`ui/features/*.feature`)

Os arquivos `.feature` são **apenas documentação**. Eles não são executados pelo
Playwright. Cada um descreve o teste de mesmo nome em `ui/tests/`. Se quiser manter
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
