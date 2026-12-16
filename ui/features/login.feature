# language: pt
# Documentação do login em formato Gherkin (BDD).
# Este arquivo NÃO é executado; os testes estão em ui/tests/login.spec.js.

Funcionalidade: Login no Saucedemo

  Contexto:
    Dado que estou na página de login do Saucedemo

  # Usuário válido deve entrar na loja
  Cenário: Login com usuário padrão deve entrar na loja
    Quando eu preencher o usuário com "standard_user"
    E eu preencher a senha com "secret_sauce"
    E eu clicar no botão de entrar
    Então a página deve carregar a lista de produtos

  # Usuário bloqueado deve ver uma mensagem de erro
  Cenário: Login com usuário bloqueado deve mostrar erro
    Quando eu preencher o usuário com "locked_out_user"
    E eu preencher a senha com "secret_sauce"
    E eu clicar no botão de entrar
    Então devo ver uma mensagem de erro indicando que o usuário está bloqueado

  # Senha errada deve ver uma mensagem de erro
  Cenário: Login com senha inválida deve mostrar erro
    Quando eu preencher o usuário com "standard_user"
    E eu preencher a senha com "senha-errada"
    E eu clicar no botão de entrar
    Então devo ver uma mensagem de erro indicando que o login falhou
