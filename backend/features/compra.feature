# language: pt
# Documentação do fluxo de compra (backend end-to-end) em formato Gherkin (BDD).
# Este arquivo NÃO é executado; os testes estão em backend/tests/compra.spec.js.

Funcionalidade: Fluxo de compra na ServeRest

  # Cada cenário conta uma história com várias chamadas e confere o efeito
  # entre elas, principalmente o estoque do produto.

  Contexto:
    Dado que um administrador cadastrou um produto com 10 unidades em estoque
    E que existe um usuário comum logado

  Cenário: Compra concluída deve manter o estoque reduzido e remover o carrinho
    Quando o usuário colocar 2 unidades do produto no carrinho
    Então o estoque do produto deve ser 8
    E o carrinho deve ter 2 unidades e o preço total calculado
    Quando o usuário concluir a compra
    Então o carrinho não deve mais existir
    E o estoque do produto deve continuar 8

  Cenário: Compra cancelada deve devolver o estoque e remover o carrinho
    Quando o usuário colocar 3 unidades do produto no carrinho
    Então o estoque do produto deve ser 7
    Quando o usuário cancelar a compra
    Então o carrinho não deve mais existir
    E o estoque do produto deve voltar a ser 10

  Cenário: Pedir mais que o estoque deve ser recusado sem alterar o estoque
    Quando o usuário pedir 9999 unidades do produto
    Então a API deve recusar com a mensagem "Produto não possui quantidade suficiente"
    E a resposta deve informar que o estoque é 10
    E o estoque do produto deve continuar 10
    E nenhum carrinho deve ter sido criado

  # A API protege os produtos que estão em compra
  Cenário: Produto que está num carrinho não pode ser apagado até a compra ser cancelada
    Dado que o usuário colocou 1 unidade do produto no carrinho
    Quando o administrador tentar apagar o produto
    Então a API deve recusar com a mensagem "Não é permitido excluir produto que faz parte de carrinho"
    E a resposta deve indicar o carrinho em que o produto está
    Quando o usuário cancelar a compra
    E o administrador apagar o produto
    Então o produto deve ser apagado com sucesso
