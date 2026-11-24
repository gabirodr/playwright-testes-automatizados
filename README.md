# Playwright E2E - Loja Saucedemo

Projeto de testes automatizados de ponta a ponta (E2E) usando **Playwright em JavaScript** (sem TypeScript).
A automação testa o fluxo de login em https://www.saucedemo.com.

## Estrutura do projeto

```
playwright-js/
├── constants/          # URLs, tempos, usuários, produtos (valores globais)
├── elements/           # Seletores de DOM (buttons, inputs, etc.)
├── features/           # Especificação em Gherkin (BDd, documentação)
├── logs/               # Arquivos de log gerados em cada execução
├── pages/              # Page Object Model (comportamento da página)
├── tests/              # Arquivos de teste reais (specs)
├── playwright.config.js# Configuração do Playwright
├── package.json        # Dependências e scripts
└── README.md           # Este arquivo
```

## O que cada pasta faz

| Pasta | Arquivo | O que é |
|-------|---------|---------|
| `features/` | `login.feature` | 📖 **Documentação em Gherkin** (BDD) — regras do negócio |
| `tests/` | `login.spec.js` | 💻 **Código que roda** — o teste real no navegador |
| `pages/` | `loginPage.js` | 🧠 Comportamento da página (Page Object Model) |
| `elements/` | `loginForm.js` | 🔍 Seletores de DOM (inputs, botões) |
| `constants/` | `index.js` | 🔢 URLs, tempos, usuários, produtos |
| `logs/` | `logger.js` | 📝 Eventos gravados em arquivo a cada execução |

### Como funciona a separação

- **`features/`**: arquivo `.feature` em formato Gherkin com sintaxe `Given/When/Then`.
  Serve como **documentação** da regra de negócio. Pode ser lida por pessoa não-técnica.
- **`tests/`**: arquivos `.js` com o **código real** do Playwright.
  São os testes que o navegador executa automaticamente.
- **`pages/`**: classes que encapsulam o comportamento de cada página.
  Evita duplicação de código e facilita a manutenção.
- **`elements/`**: arquivos com os seletores de DOM (não devem mudar com o design).
- **`constants/`**: valores globais (senhas, tempos, URLs) centralizados.

## Regras de ouro usadas

1. **Page Object Model** - cada página tem uma classe com comportamento,
   não os seletores ficam espalhados no código de teste.
2. **Seletores estáveis** - prefere `data-testid`, `name` e `role` em
   vez de CSS/XPath posicionais (quebram com mudanças de design).
3. **Constantes centralizadas** - tudo que pode mudar (URL, senha,
   timeout) fica em `constants/`.
4. **BDd em português** - os arquivos `.feature` documentam o que o
   teste faz, sem depender do código.
5. **Event log** - `logs/logger.js` grava cada passo em um arquivo.

## Ferramentas usadas

- **Playwright** - framework de testes E2E (navegador chromium)
- **JavaScript (Node.js)** - linguagem usada em todos os arquivos
- **Gherkin** - linguagem de especificação para BDD (arquivos `.feature`)
- **Node.js** - runtime JavaScript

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

# Somente o teste de login
npm run test:login

# Com relatório HTML
npx playwright test --reporter=html
npx playwright show-report
```

O navegador abre **visível** por padrão. Para rodar sem janela, troque
`headless: false` por `headless: true` no `playwright.config.js`.

### 3. Modo debug

```bash
npm run test:debug
```

Isso abre o **Playwright Inspector**, uma janela que executa o teste passo a passo.

## Como adicionar um novo teste

1. Crie uma nova pasta `tests/novo-teste.spec.js`
2. Importe o Page Object da página que você vai usar
3. Siga o padrão `test.describe` → `test.beforeEach` → `test(...)`
4. Execute com `npx playwright test`

## Como atualizar o BDD (`features/*.feature`)

O arquivo `.feature` é **apenas documentação**. Ele não é executado pelo
Playwright. Se quiser manter os cenários atualizados, edite o arquivo
`features/login.feature` seguindo a sintaxe Gherkin:

```gherkin
Feature: Título da funcionalidade

  Scenario: Descrição do cenário
    Dado que [estado inicial]
    Quando [ação]
    Então [resultado esperado]
```

## Dicas de boas práticas

- **Não hardcode** dados em testes, use `constants/`
- **Use selectors estáveis** (`data-testid`, `name`, `role`)
- **Crie classes Page** para ações repetidas
- **Facilite a manutenção**: o que muda hoje, pode quebrar amanhã

## Licença

MIT
