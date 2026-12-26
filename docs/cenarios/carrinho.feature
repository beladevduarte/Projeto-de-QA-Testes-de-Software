# language: pt
Funcionalidade: Carrinho
  Como cliente da loja
  Quero ajustar o carrinho
  Para pagar só pelo que vou levar

  Contexto:
    Dado que entrei como "cliente"

  @CT-07
  Cenário: Total com quantidades diferentes
    Quando adiciono 2 unidades de "Caderno pautado"
    E adiciono 1 unidade de "Mochila urbana"
    Então o total do carrinho é "R$ 208,80"

  @CT-08
  Cenário: Limites de quantidade
    Dado que o carrinho tem 1 unidade de "Garrafa térmica"
    Então não consigo diminuir a quantidade
    Quando aumento a quantidade até 10
    Então não consigo aumentar mais

  @CT-09
  Cenário: Remover um item
    Dado que o carrinho tem "Caderno pautado" e "Mochila urbana"
    Quando removo "Mochila urbana"
    Então o carrinho tem só "Caderno pautado"
