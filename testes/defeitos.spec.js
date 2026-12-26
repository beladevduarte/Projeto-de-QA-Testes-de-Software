// Testa os próprios testes: com o defeito ligado, o caso correspondente precisa falhar.
import { expect, test } from '@playwright/test';
import { CENARIOS, DETECTADO_POR } from './cenarios.js';
import { DEFEITOS } from '../loja/regras.js';

test('todo defeito tem um caso de teste que o detecta', () => {
  expect(Object.keys(DETECTADO_POR)).toEqual(Object.keys(DEFEITOS));
});

for (const [bug, caso] of Object.entries(DETECTADO_POR)) {
  test(`${bug} é detectado pelo ${caso}`, async ({ page }) => {
    const erro = await CENARIOS[caso][1](page, `?defeitos=${bug}`).then(() => null, (e) => e);
    expect(erro, 'o cenário deveria falhar').not.toBeNull();
    expect(erro.matcherResult, `falhou por outro motivo: ${erro.message}`).toBeDefined();
  });
}
