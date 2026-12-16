# language: pt
# Documentação da API de login em formato Gherkin (BDD).
# Este arquivo NÃO é executado; os testes estão em api/tests/login.spec.js.

Funcionalidade: API de login da ServeRest

  Contexto:
    Dado que existe um usuário cadastrado

  # O token é a "credencial" usada nas demais chamadas
  Cenário: Login válido deve retornar 200 e o token
    Quando eu fizer login com o e-mail e a senha do usuário
    Então a resposta deve ter status 200
    E a mensagem deve ser "Login realizado com sucesso"
    E a resposta deve trazer um token no formato "Bearer"

  Cenário: Login com senha errada deve retornar 401
    Quando eu fizer login com o e-mail do usuário e uma senha errada
    Então a resposta deve ter status 401
    E a mensagem deve ser "Email e/ou senha inválidos"

  # A mensagem é a mesma da senha errada: a API não revela se o e-mail existe
  Cenário: Login com e-mail que não existe deve retornar 401
    Quando eu fizer login com um e-mail que não está cadastrado
    Então a resposta deve ter status 401
    E a mensagem deve ser "Email e/ou senha inválidos"

  # Cada campo obrigatório tem a sua própria mensagem de erro
  Esquema do Cenário: Login sem um campo obrigatório deve retornar 400
    Quando eu fizer login sem o campo "<campo>"
    Então a resposta deve ter status 400
    E a mensagem deve ser "<campo> é obrigatório"

    Exemplos:
      | campo    |
      | email    |
      | password |

  Cenário: Login com e-mail inválido deve retornar 400
    Quando eu fizer login com o e-mail "sem-arroba"
    Então a resposta deve ter status 400
    E a mensagem deve ser "email deve ser um email válido"

  Cenário: Login sem enviar dados deve retornar 400 com os dois campos
    Quando eu fizer login sem enviar nenhum dado
    Então a resposta deve ter status 400
    E devo ver as mensagens "email é obrigatório" e "password é obrigatório"
