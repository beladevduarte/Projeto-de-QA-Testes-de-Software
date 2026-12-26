# language: pt
Funcionalidade: Login
  Como cliente com cadastro
  Quero entrar na loja
  Para acessar minha conta e comprar

  Contexto:
    Dado que a tela de login está aberta

  @CT-01
  Cenário: Credenciais válidas
    Quando entro com o usuário "cliente" e a senha "treino123"
    Então vejo a lista de produtos

  @CT-02
  Esquema do Cenário: Credenciais erradas
    Quando entro com o usuário "<usuario>" e a senha "errada"
    Então vejo a mensagem "Usuário ou senha incorretos."

    Exemplos:
      | usuario |
      | cliente |
      | ninguem |

  @CT-03
  Esquema do Cenário: Campos obrigatórios
    Quando entro com o usuário "<usuario>" e a senha ""
    Então vejo a mensagem "<mensagem>"

    Exemplos:
      | usuario | mensagem           |
      |         | Informe o usuário. |
      | cliente | Informe a senha.   |

  @CT-04
  Cenário: Conta bloqueada
    Quando entro com o usuário "bloqueado" e a senha "treino123"
    Então vejo que a conta está bloqueada

  @CT-05
  Cenário: Acesso direto sem login
    Quando abro o endereço do carrinho
    Então continuo na tela de login

  @CT-06
  Cenário: Sair da conta
    Dado que entrei como "cliente"
    Quando saio da conta
    E recarrego a página
    Então continuo na tela de login
