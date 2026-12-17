# language: pt
# Documentação da API de usuários em formato Gherkin (BDD).
# Este arquivo NÃO é executado; os testes estão em api/tests/usuarios.spec.js.

Funcionalidade: API de usuários da ServeRest

  Cenário: Cadastrar um usuário válido deve retornar 201 e o id
    Quando eu cadastrar um usuário com dados válidos
    Então a resposta deve ter status 201
    E a mensagem deve ser "Cadastro realizado com sucesso"
    E a resposta deve trazer o id do usuário

  # O e-mail é único: o mesmo e-mail não pode ser cadastrado duas vezes
  Cenário: Cadastrar com e-mail já usado deve retornar 400
    Dado que existe um usuário cadastrado
    Quando eu cadastrar outro usuário com o mesmo e-mail
    Então a resposta deve ter status 400
    E a mensagem deve ser "Este email já está sendo usado"

  # Cada campo obrigatório tem a sua própria mensagem de erro
  Esquema do Cenário: Cadastrar sem um campo obrigatório deve retornar 400
    Quando eu cadastrar um usuário sem o campo "<campo>"
    Então a resposta deve ter status 400
    E a mensagem deve ser "<campo> é obrigatório"

    Exemplos:
      | campo         |
      | nome          |
      | email         |
      | password      |
      | administrador |

  Cenário: Cadastrar com e-mail inválido deve retornar 400
    Quando eu cadastrar um usuário com o e-mail "sem-arroba"
    Então a resposta deve ter status 400
    E a mensagem deve ser "email deve ser um email válido"

  Cenário: Buscar usuário pelo id deve retornar os dados cadastrados
    Dado que existe um usuário cadastrado
    Quando eu buscar o usuário pelo id
    Então a resposta deve ter status 200
    E os dados devem ser os mesmos do cadastro

  Cenário: Buscar usuário que não existe deve retornar 400
    Quando eu buscar um usuário com um id que não existe
    Então a resposta deve ter status 400
    E a mensagem deve ser "Usuário não encontrado"

  Cenário: Apagar usuário deve removê-lo
    Dado que existe um usuário cadastrado
    Quando eu apagar o usuário
    Então a resposta deve ter status 200
    E a mensagem deve ser "Registro excluído com sucesso"
    E ao buscar o usuário de novo, ele não deve ser encontrado

  # O que prova a edição é a busca depois: o status 200 sozinho não basta
  Cenário: Editar usuário com dados válidos deve alterar os dados
    Dado que existe um usuário cadastrado
    Quando eu editar o nome e a senha do usuário
    Então a resposta deve ter status 200
    E a mensagem deve ser "Registro alterado com sucesso"
    E ao buscar o usuário, ele deve ter os dados novos

  Cenário: Editar usuário mantendo o próprio e-mail deve retornar 200
    Dado que existe um usuário cadastrado
    Quando eu editar o nome do usuário mantendo o mesmo e-mail
    Então a resposta deve ter status 200

  Cenário: Editar usuário com o e-mail de outro usuário deve retornar 400
    Dado que existem dois usuários cadastrados
    Quando eu editar o primeiro usuário com o e-mail do segundo
    Então a resposta deve ter status 400
    E a mensagem deve ser "Este email já está sendo usado"

  Esquema do Cenário: Editar usuário sem um campo obrigatório deve retornar 400
    Dado que existe um usuário cadastrado
    Quando eu editar o usuário sem o campo "<campo>"
    Então a resposta deve ter status 400
    E a mensagem deve ser "<campo> é obrigatório"

    Exemplos:
      | campo         |
      | nome          |
      | email         |
      | password      |
      | administrador |

  # Comportamento observado da ServeRest, provavelmente um defeito dela:
  # em vez de erro, o PUT cria um usuário novo, com um id gerado pela API
  Cenário: Editar usuário que não existe cria um usuário novo
    Quando eu editar um usuário com um id que não existe
    Então a resposta deve ter status 201
    E a mensagem deve ser "Cadastro realizado com sucesso"
    E o id devolvido deve ser diferente do id enviado
    E o usuário criado deve existir
