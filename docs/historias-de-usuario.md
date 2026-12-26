# Histórias de usuário

As duas primeiras são do desafio original. A terceira foi escrita para cobrir o carrinho, que fica entre elas.

## US-01: Login

**Como** cliente com cadastro, **quero** entrar na loja **para** acessar minha conta e comprar.

| Critério de aceite | Casos |
| --- | --- |
| Credenciais válidas levam à lista de produtos | CT-01, CT-15 |
| Credenciais erradas mostram a mesma mensagem, sem revelar se o usuário existe | CT-02 |
| Usuário e senha são obrigatórios | CT-03 |
| Uma conta bloqueada não entra | CT-04 |
| Quem não entrou não acessa as páginas internas | CT-05 |
| Sair encerra a sessão, mesmo depois de recarregar a página | CT-06 |

## US-02: Pagamento por Pix

**Como** cliente da loja, **quero** pagar por Pix **para** concluir a compra na hora.

| Critério de aceite | Casos |
| --- | --- |
| Só dá para pagar com pelo menos um item | CT-10 |
| O código traz o valor do carrinho e vale 10 minutos | CT-11 |
| O pagamento confirmado esvazia o carrinho | CT-12 |
| Um código vencido não pode ser pago | CT-13 |
| Depois do vencimento, dá para gerar outro código | CT-14 |
| O fluxo cabe na tela de um celular de 360 px | CT-16 |

## US-03: Carrinho

**Como** cliente da loja, **quero** ajustar o carrinho **para** pagar só pelo que vou levar.

| Critério de aceite | Casos |
| --- | --- |
| O total é a soma de preço vezes quantidade | CT-07 |
| A quantidade de cada item vai de 1 a 10 | CT-08 |
| Remover um item não altera os outros | CT-09 |

## Revisão pelo INVEST

| Critério | US-01 | US-02 | US-03 |
| --- | --- | --- | --- |
| Independente | Sim | Precisa do carrinho | Precisa do login |
| Negociável | Bloqueio por tentativas ficou de fora | Validade do código pode mudar | Limite de 10 pode mudar |
| Valiosa | Dá acesso à compra | Conclui a compra | Evita cobrança errada |
| Estimável | Sim | Sim, com o pagamento simulado | Sim |
| Pequena | Sim | Sim | Sim |
| Testável | 7 casos | 6 casos | 3 casos |
