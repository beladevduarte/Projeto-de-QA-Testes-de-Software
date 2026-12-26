# Fluxo de trabalho e ciclo de vida do bug

## Fluxo do time

```mermaid
flowchart LR
  A[A fazer] --> B[Refinamento]
  B -->|critérios de aceite claros| C[Em desenvolvimento]
  B -->|falta informação| A
  C --> D[Revisão de código]
  D -->|ajustes| C
  D --> E[Em teste]
  E -->|bug encontrado| C
  E -->|casos aprovados| F[Pronto]
```

O QA entra no **refinamento**, antes do código. É quando fica barato perguntar o que acontece com um Pix vencido ou com uma conta bloqueada.

Uma história só vai para **Pronto** quando todos os casos de prioridade alta passam e não há bug crítico ou alto aberto.

## Ciclo do bug

```mermaid
stateDiagram-v2
  direction LR
  [*] --> Novo
  Novo --> Confirmado: reproduzido
  Novo --> Recusado: não é bug ou repetido
  Confirmado --> Corrigindo
  Corrigindo --> Reteste
  Reteste --> Reaberto: ainda acontece
  Reaberto --> Corrigindo
  Reteste --> Fechado: corrigido e regressão ok
  Recusado --> [*]
  Fechado --> [*]
```

| Passagem | Quem | O que precisa existir |
| --- | --- | --- |
| Novo → Confirmado | QA | Passos que reproduzem o bug, resultado esperado e obtido |
| Corrigindo → Reteste | Dev | Correção publicada no ambiente de teste |
| Reteste → Fechado | QA | O caso que falhou agora passa, e a regressão também |
| Reteste → Reaberto | QA | Nova evidência, no mesmo relatório |

## Gravidade e prioridade

A **gravidade** mede o estrago. A **prioridade** diz quando corrigir. Uma pode ser alta sem a outra.

| Gravidade | Quando usar | Exemplo nesta loja |
| --- | --- | --- |
| Crítica | Dinheiro ou acesso indevido, sem contorno | Cobrar menos do que o cliente leva |
| Alta | Função principal falha | Remover o item errado |
| Média | Função falha, mas há contorno | Carrinho cheio depois de pagar |
| Baixa | Detalhe visual ou de texto | Botão desalinhado |
