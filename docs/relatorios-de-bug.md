# Relatórios de bug

Os seis defeitos foram colocados na loja de propósito e só aparecem quando ligados pelo endereço. Servem para treinar e para provar que os casos de teste encontram problemas.

Para ver todos: [loja com defeitos](https://beladevduarte.github.io/Projeto-de-QA-Testes-de-Software/loja/?defeitos=todos). Para ver só um, troque `todos` pelo código, como `?defeitos=BUG-02`.

## BUG-01: O login revela quais usuários existem

**Gravidade:** alta · **Prioridade:** alta · **Encontrado por:** CT-02

1. Tentar entrar com `cliente` e a senha `errada`.
2. Tentar entrar com `ninguem` e a senha `errada`.

- **Esperado:** a mesma mensagem nas duas vezes.
- **Obtido:** a primeira diz "Senha incorreta para este usuário."
- **Impacto:** quem ataca descobre quais contas existem e testa senhas só nelas.

## BUG-02: O total ignora a quantidade

**Gravidade:** crítica · **Prioridade:** alta · **Encontrado por:** CT-07

1. Entrar e adicionar 2 cadernos e 1 mochila.
2. Abrir o carrinho.

- **Esperado:** R$ 208,80.
- **Obtido:** R$ 183,90, como se houvesse um só caderno.
- **Impacto:** a loja cobra menos do que entrega, e o Pix sai com o valor errado.

## BUG-03: Um Pix vencido ainda pode ser pago

**Gravidade:** crítica · **Prioridade:** alta · **Encontrado por:** CT-13

1. Gerar um Pix.
2. Esperar mais de 10 minutos.
3. Escolher **Simular pagamento**.

- **Esperado:** botão desativado.
- **Obtido:** a tela avisa que o código venceu, mas o pagamento é aceito.
- **Impacto:** o cliente paga um pedido cujo preço ou estoque pode ter mudado.

## BUG-04: O carrinho continua cheio depois do pagamento

**Gravidade:** média · **Prioridade:** alta · **Encontrado por:** CT-12

1. Gerar um Pix e simular o pagamento.
2. Olhar o contador do carrinho.

- **Esperado:** Carrinho (0).
- **Obtido:** Carrinho (1).
- **Impacto:** o cliente pode pagar duas vezes pela mesma compra.

## BUG-05: Remover um item tira outro do carrinho

**Gravidade:** alta · **Prioridade:** alta · **Encontrado por:** CT-09

1. Adicionar um caderno e depois uma mochila.
2. Remover a mochila.

- **Esperado:** o caderno continua no carrinho.
- **Obtido:** o caderno sai e a mochila fica. Sempre sai o item adicionado primeiro.
- **Impacto:** o cliente compra o que não quer.
- **Observação:** com um só item no carrinho o defeito não aparece. Por isso o caso usa dois.

## BUG-06: Sair não encerra a sessão

**Gravidade:** crítica · **Prioridade:** alta · **Encontrado por:** CT-06

1. Entrar e escolher **Sair**. A tela de login aparece.
2. Recarregar a página.

- **Esperado:** a tela de login continua.
- **Obtido:** a lista de produtos abre, com a conta conectada.
- **Impacto:** em um computador compartilhado, a próxima pessoa usa a conta.
- **Observação:** sem recarregar, parece que está tudo certo.
