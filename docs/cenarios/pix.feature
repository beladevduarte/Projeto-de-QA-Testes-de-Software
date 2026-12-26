# language: pt
Funcionalidade: Pagamento por Pix
  Como cliente da loja
  Quero pagar por Pix
  Para concluir a compra na hora

  Contexto:
    Dado que entrei como "cliente"

  @CT-10
  Cenário: Carrinho vazio
    Quando abro o carrinho sem itens
    Então não consigo pagar

  @CT-11
  Cenário: Gerar o código
    Dado que o carrinho tem 1 unidade de "Caneca esmaltada"
    Quando escolho pagar com Pix
    Então vejo um código no valor de "R$ 39,90"
    E o código vence em 10 minutos

  @CT-12
  Cenário: Pagamento confirmado
    Dado que gerei um código Pix
    Quando o pagamento é feito
    Então vejo a confirmação
    E o carrinho fica vazio

  @CT-13
  Cenário: Código vencido
    Dado que gerei um código Pix
    Quando passam mais de 10 minutos
    Então não consigo pagar com esse código

  @CT-14
  Cenário: Novo código depois do vencimento
    Dado que meu código Pix venceu
    Quando gero um novo código
    Então o código é diferente do anterior
    E consigo pagar
