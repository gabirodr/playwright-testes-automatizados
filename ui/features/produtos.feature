# language: pt
# Documentação da lista de produtos e do carrinho em formato Gherkin (BDD).
# Este arquivo NÃO é executado; os testes estão em ui/tests/produtos.spec.js.

Funcionalidade: Produtos e carrinho no Saucedemo

  Contexto:
    Dado que estou logada com o usuário "standard_user"
    E estou na lista de produtos

  # A lista mostra todos os produtos disponíveis
  Cenário: Lista de produtos deve exibir 6 produtos
    Então devo ver 6 produtos na lista
    E devo ver o produto "Sauce Labs Backpack"

  # Adicionar um produto atualiza o contador e o conteúdo do carrinho
  Cenário: Adicionar produto deve atualizar o carrinho
    Quando eu adicionar o produto "Sauce Labs Backpack" ao carrinho
    Então o contador do carrinho deve mostrar "1"
    Quando eu abrir o carrinho
    Então devo ver 1 item no carrinho
    E devo ver o produto "Sauce Labs Backpack" no carrinho

  # Remover o único produto esvazia o carrinho
  Cenário: Remover produto deve esvaziar o carrinho
    Dado que adicionei o produto "Sauce Labs Bike Light" ao carrinho
    Quando eu remover o produto "Sauce Labs Bike Light"
    Então o contador do carrinho não deve ser exibido

  # A lista já abre ordenada por nome
  Cenário: A ordem padrão da lista deve ser por nome, de A a Z
    Então os produtos devem estar em ordem alfabética

  # Cada opção de ordenação muda a ordem da lista
  Cenário: Ordenar por nome de Z a A deve inverter a ordem alfabética
    Quando eu ordenar a lista por "Name (Z to A)"
    Então os produtos devem estar em ordem alfabética inversa

  Cenário: Ordenar por preço do menor para o maior
    Quando eu ordenar a lista por "Price (low to high)"
    Então os preços devem estar em ordem crescente

  Cenário: Ordenar por preço do maior para o menor
    Quando eu ordenar a lista por "Price (high to low)"
    Então os preços devem estar em ordem decrescente
