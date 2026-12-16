# language: pt
# Documentação do controle de acesso em formato Gherkin (BDD).
# Este arquivo NÃO é executado; os testes estão em ui/tests/acesso.spec.js.

Funcionalidade: Acesso sem login no Saucedemo

  Contexto:
    Dado que não estou logada

  # Cada página interna é protegida: abrir pela URL leva ao login
  Esquema do Cenário: Abrir uma página interna sem login deve voltar para o login
    Quando eu abrir diretamente a página "<caminho>"
    Então devo ver a mensagem de erro "You can only access '<caminho>' when you are logged in"
    E devo estar na tela de login

    Exemplos:
      | caminho                 |
      | /inventory.html         |
      | /cart.html              |
      | /checkout-step-one.html |
