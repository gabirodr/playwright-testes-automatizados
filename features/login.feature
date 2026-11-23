# Teste de Login - Saucedemo
# Descrição em formato Gherkin (BDD) com sintaxe Given/When/Then

Feature: Login no Saucedemo

  # Cenário 1: Usuário válido deve entrar na loja com sucesso
  Scenario: Login com usuário padrão deve entrar na loja
    Dado que estou na página de login do Saucedemo
    Quando eu preencher o usuario com "standard_user"
     E eu preencher a senha com "secret_sauce"
     E eu clicar no botao de entrar
    Então a pagina deve carregar a lista de produtos

  # Cenário 2: Usuário bloqueado deve mostrar mensagem de erro
  Scenario: Login com usuario bloqueado deve mostrar erro
    Dado que estou na página de login do Saucedemo
    Quando eu preencher o usuario com "locked_out_user"
     E eu preencher a senha com "secret_sauce"
     E eu clicar no botao de entrar
    Então devo ver uma mensagem de erro indicando que o usuario esta bloqueado

  # Cenário 3: Senha inválida deve mostrar mensagem de erro
  Scenario: Login com senha invalida deve mostrar erro
    Dado que estou na página de login do Saucedemo
    Quando eu preencher o usuario com "standard_user"
     E eu preencher a senha com "senha-errada"
     E eu clicar no botao de entrar
    Então devo ver uma mensagem de erro indicando que o login falhou
