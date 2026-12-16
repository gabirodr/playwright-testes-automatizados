# language: pt
# Documentação do checkout (fluxo de compra) em formato Gherkin (BDD).
# Este arquivo NÃO é executado; os testes estão em tests/ui/checkout.spec.js.

Funcionalidade: Checkout no Saucedemo

  Contexto:
    Dado que estou logada com o usuário "standard_user"
    E adicionei o produto "Sauce Labs Backpack" ao carrinho
    E cliquei em "Checkout" no carrinho
    E estou na tela "Checkout: Your Information"

  # Compra completa, do preenchimento dos dados até o pedido concluído
  Cenário: Compra completa deve concluir o pedido
    Quando eu preencher nome, sobrenome e CEP
    E eu clicar em "Continue"
    Então devo ver o resumo do pedido
    Quando eu clicar em "Finish"
    Então devo ver a tela "Checkout: Complete!"
    E devo ver a mensagem "Thank you for your order!"

  # O resumo confere com o que foi adicionado ao carrinho
  Cenário: Resumo do pedido deve mostrar o produto e o valor
    Quando eu preencher nome, sobrenome e CEP
    E eu clicar em "Continue"
    Então devo ver 1 item no resumo
    E devo ver o produto "Sauce Labs Backpack" no resumo
    E o total dos itens deve ser "$29.99"

  # Os dados do cliente são obrigatórios
  Cenário: Enviar sem preencher os dados deve mostrar erro
    Quando eu clicar em "Continue" sem preencher os dados
    Então devo ver a mensagem de erro "First Name is required"
    E devo continuar na tela "Checkout: Your Information"

  # Sem o sobrenome, o site pede o campo que falta
  Cenário: Enviar sem o sobrenome deve mostrar erro
    Quando eu preencher somente o nome
    E eu clicar em "Continue"
    Então devo ver a mensagem de erro "Last Name is required"
    E devo continuar na tela "Checkout: Your Information"

  # Sem o CEP, o site pede o campo que falta
  Cenário: Enviar sem o CEP deve mostrar erro
    Quando eu preencher nome e sobrenome
    E eu clicar em "Continue"
    Então devo ver a mensagem de erro "Postal Code is required"
    E devo continuar na tela "Checkout: Your Information"

  # Cancelar volta para o carrinho sem perder o produto
  Cenário: Cancelar o checkout deve voltar ao carrinho com o produto
    Quando eu clicar em "Cancel"
    Então devo ver 1 item no carrinho
    E devo ver o produto "Sauce Labs Backpack" no carrinho
