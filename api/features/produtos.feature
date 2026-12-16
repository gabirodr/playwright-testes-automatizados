# language: pt
# Documentação da API de produtos em formato Gherkin (BDD).
# Este arquivo NÃO é executado; os testes estão em api/tests/produtos.spec.js.

Funcionalidade: API de produtos da ServeRest

  # Cadastrar e apagar produtos exigem o token de um administrador.
  # Buscar um produto não exige token.

  Cenário: Cadastrar produto como administrador deve retornar 201 e o id
    Dado que estou logada como administradora
    Quando eu cadastrar um produto com dados válidos
    Então a resposta deve ter status 201
    E a mensagem deve ser "Cadastro realizado com sucesso"
    E a resposta deve trazer o id do produto

  # O nome do produto é único
  Cenário: Cadastrar produto com nome repetido deve retornar 400
    Dado que estou logada como administradora
    E que existe um produto cadastrado
    Quando eu cadastrar outro produto com o mesmo nome
    Então a resposta deve ter status 400
    E a mensagem deve ser "Já existe produto com esse nome"

  Cenário: Cadastrar produto sem token deve retornar 401
    Quando eu cadastrar um produto sem informar o token
    Então a resposta deve ter status 401
    E a mensagem deve falar de token ausente, inválido ou expirado

  Cenário: Cadastrar produto com token inválido deve retornar 401
    Quando eu cadastrar um produto com um token inválido
    Então a resposta deve ter status 401
    E a mensagem deve falar de token ausente, inválido ou expirado

  Cenário: Cadastrar produto como usuário comum deve retornar 403
    Dado que estou logada como usuária comum
    Quando eu cadastrar um produto
    Então a resposta deve ter status 403
    E a mensagem deve ser "Rota exclusiva para administradores"

  # Cada campo obrigatório tem a sua própria mensagem de erro
  Esquema do Cenário: Cadastrar produto sem um campo obrigatório deve retornar 400
    Dado que estou logada como administradora
    Quando eu cadastrar um produto sem o campo "<campo>"
    Então a resposta deve ter status 400
    E a mensagem deve ser "<campo> é obrigatório"

    Exemplos:
      | campo      |
      | nome       |
      | preco      |
      | descricao  |
      | quantidade |

  Esquema do Cenário: Cadastrar produto com preço inválido deve retornar 400
    Dado que estou logada como administradora
    Quando eu cadastrar um produto com o preço <preco>
    Então a resposta deve ter status 400
    E a mensagem deve ser "<mensagem>"

    Exemplos:
      | preco | mensagem                          |
      | -5    | preco deve ser um número positivo |
      | abc   | preco deve ser um número          |

  Cenário: Buscar produto pelo id deve retornar os dados cadastrados
    Dado que existe um produto cadastrado
    Quando eu buscar o produto pelo id
    Então a resposta deve ter status 200
    E os dados devem ser os mesmos do cadastro

  Cenário: Buscar produto que não existe deve retornar 400
    Quando eu buscar um produto com um id que não existe
    Então a resposta deve ter status 400
    E a mensagem deve ser "Produto não encontrado"

  Cenário: Apagar produto sem token deve retornar 401
    Dado que existe um produto cadastrado
    Quando eu apagar o produto sem informar o token
    Então a resposta deve ter status 401
    E o produto deve continuar existindo

  Cenário: Apagar produto como usuário comum deve retornar 403
    Dado que existe um produto cadastrado
    E que estou logada como usuária comum
    Quando eu apagar o produto
    Então a resposta deve ter status 403
    E o produto deve continuar existindo

  Cenário: Apagar produto como administrador deve removê-lo
    Dado que existe um produto cadastrado
    E que estou logada como administradora
    Quando eu apagar o produto
    Então a resposta deve ter status 200
    E a mensagem deve ser "Registro excluído com sucesso"
    E ao buscar o produto de novo, ele não deve ser encontrado
