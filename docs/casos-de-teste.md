# Casos de teste

**Pré-condição geral:** abrir a loja em uma aba anônima. Contas de treino: `cliente` e `bloqueado`, senha `treino123`.

"Entrar" significa usar a conta `cliente`.

| Caso | Prioridade | Passos | Resultado esperado |
| --- | --- | --- | --- |
| **CT-01** Credenciais válidas | Alta | 1. Informar `cliente` e `treino123`<br>2. Escolher **Entrar** | A lista de produtos abre e o botão **Sair** aparece |
| **CT-02** Credenciais erradas | Alta | 1. Entrar com `cliente` e a senha `errada`<br>2. Entrar com `ninguem` e a senha `errada` | Nas duas vezes: "Usuário ou senha incorretos." |
| **CT-03** Campos vazios | Média | 1. Escolher **Entrar** sem preencher nada<br>2. Preencher só o usuário e tentar de novo | "Informe o usuário." e depois "Informe a senha." |
| **CT-04** Conta bloqueada | Alta | 1. Informar `bloqueado` e `treino123`<br>2. Escolher **Entrar** | Mensagem de conta bloqueada, sem acesso à loja |
| **CT-05** Acesso direto sem login | Alta | 1. Abrir o endereço da loja com `#carrinho` no fim | A tela de login aparece |
| **CT-06** Sair | Alta | 1. Entrar<br>2. Escolher **Sair**<br>3. Recarregar a página | A tela de login continua aberta |
| **CT-07** Total do carrinho | Alta | 1. Entrar<br>2. Adicionar 2 cadernos e 1 mochila<br>3. Abrir o carrinho | Total de R$ 208,80 |
| **CT-08** Limites de quantidade | Média | 1. Entrar e adicionar 1 garrafa<br>2. Abrir o carrinho<br>3. Aumentar até 10 | **−** desativado em 1 e **+** desativado em 10 |
| **CT-09** Remover item | Alta | 1. Entrar e adicionar caderno e mochila<br>2. Remover a mochila | Só o caderno continua no carrinho |
| **CT-10** Carrinho vazio | Média | 1. Entrar<br>2. Abrir o carrinho sem adicionar nada | Aviso de carrinho vazio e pagamento desativado |
| **CT-11** Gerar Pix | Alta | 1. Entrar e adicionar 1 caneca<br>2. Escolher **Pagar com Pix** | Valor de R$ 39,90, código e contagem a partir de 10 minutos |
| **CT-12** Pagar | Alta | 1. Gerar o Pix de uma caneca<br>2. Escolher **Simular pagamento** | Pagamento confirmado e carrinho com 0 itens |
| **CT-13** Pix vencido | Alta | 1. Gerar o Pix<br>2. Esperar mais de 10 minutos | Aviso de código vencido e pagamento desativado |
| **CT-14** Novo código | Média | 1. Deixar o Pix vencer<br>2. Escolher **Gerar novo código** | Código diferente e pagamento liberado |
| **CT-15** Só teclado | Média | 1. Preencher o login usando Tab e Enter<br>2. Adicionar um caderno com Enter | O item entra no carrinho e o foco continua no botão |
| **CT-16** Celular | Média | 1. Abrir em uma tela de 360 px<br>2. Ver Pix, carrinho e produtos | Nenhuma tela rola para o lado |
