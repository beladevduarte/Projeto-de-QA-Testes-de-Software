# Projeto de QA: do requisito ao relatório de bug

[![testes](https://github.com/beladevduarte/Projeto-de-QA-Testes-de-Software/actions/workflows/testes.yml/badge.svg)](https://github.com/beladevduarte/Projeto-de-QA-Testes-de-Software/actions/workflows/testes.yml)

O trabalho de QA em uma loja com login, carrinho e Pix: histórias de usuário, casos de teste, automação e relatórios de bug. A loja tem uma versão correta e outra com seis defeitos, para provar que os testes encontram problemas.

**[Abrir a loja](https://beladevduarte.github.io/Projeto-de-QA-Testes-de-Software/loja/)** · **[Procurar os seis defeitos](https://beladevduarte.github.io/Projeto-de-QA-Testes-de-Software/loja/?defeitos=todos)**

![Carrinho da loja de treino com o modo de defeitos ligado](docs/loja.png)

A loja é fictícia: nada é vendido, e o Pix é simulado. As contas de treino aparecem na tela de login.

## Entregas

| Etapa | Onde está |
| --- | --- |
| Fluxo do time e ciclo de vida do bug | [docs/fluxo-e-ciclo-do-bug.md](docs/fluxo-e-ciclo-do-bug.md) |
| Histórias de usuário, critérios de aceite e INVEST | [docs/historias-de-usuario.md](docs/historias-de-usuario.md) |
| 16 casos de teste passo a passo | [docs/casos-de-teste.md](docs/casos-de-teste.md) |
| Cenários em BDD (Dado, Quando, Então) | [docs/cenarios](docs/cenarios) |
| Ciclo de testes e resultado | [docs/ciclo-de-testes.md](docs/ciclo-de-testes.md) |
| Seis relatórios de bug | [docs/relatorios-de-bug.md](docs/relatorios-de-bug.md) |
| Mapas mentais da entrega original | [entrega-2025](entrega-2025) |

## Como os testes provam que funcionam

Um teste que passa sempre não diz nada. Aqui, cada defeito é ligado sozinho, e o caso correspondente precisa falhar:

| Defeito | Caso que encontra |
| --- | --- |
| BUG-01 O login revela quais usuários existem | CT-02 |
| BUG-02 O total ignora a quantidade | CT-07 |
| BUG-03 Um Pix vencido ainda pode ser pago | CT-13 |
| BUG-04 O carrinho continua cheio depois do pagamento | CT-12 |
| BUG-05 Remover um item tira outro do carrinho | CT-09 |
| BUG-06 Sair não encerra a sessão | CT-06 |

Outro teste confere se a documentação acompanha a automação: um caso documentado sem teste, ou o contrário, quebra o CI.

## Rodar no seu computador

Com [Node.js](https://nodejs.org) 22 ou mais novo:

```bash
npm ci
npx playwright install chromium
npm test
```

Para abrir só a loja, use `npm run loja`.

## Origem

O projeto começou em novembro de 2025, no desafio "O dia a dia de um QA", da DIO, com histórias e mapas mentais sobre o SauceDemo. Em dezembro de 2026, ganhou a loja própria, porque o SauceDemo não tem Pix, além dos casos detalhados, da automação e dos relatórios.

## Licença

Todos os direitos reservados. O código está público para leitura e avaliação; para reutilizar, peça autorização. Veja o arquivo [LICENSE](LICENSE).
