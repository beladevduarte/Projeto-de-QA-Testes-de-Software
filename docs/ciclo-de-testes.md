# Ciclo de testes

**Objetivo:** aprovar login, carrinho e Pix na loja de treino.
**Execução registrada:** 26 de dezembro de 2026, automatizada com Playwright, no Microsoft Edge.

## Resultado

| Etapa | Casos | Passaram | Falharam |
| --- | :---: | :---: | :---: |
| Loja correta, todos os casos | 16 | 16 | 0 |
| Loja com um defeito por vez | 6 | 0 | 6, como esperado |

A segunda etapa testa os próprios testes. Um caso que passa com o defeito ligado não serve para nada.

## Como o ciclo é organizado

1. **Fumaça:** CT-01, CT-07 e CT-12. Se um falhar, o ciclo para.
2. **Funcional:** os demais casos, começando pelos de prioridade alta.
3. **Exploratório:** 30 minutos sem roteiro, com foco em trocar de aba, voltar no navegador e recarregar no meio do pagamento.
4. **Reteste:** o caso que falhou, na versão corrigida.
5. **Regressão:** a suíte inteira, a cada mudança enviada ao GitHub.

As etapas 1, 2, 4 e 5 estão automatizadas. A exploratória é manual e não foi registrada neste ciclo.

## O que ficou de fora

- Firefox, Safari e leitor de tela.
- Carga e desempenho.
- Integração com banco: o Pix da loja é simulado.
