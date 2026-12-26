import { test } from '@playwright/test';
import { CENARIOS } from './cenarios.js';

for (const [id, [titulo, executar]] of Object.entries(CENARIOS)) {
  test(`${id} ${titulo}`, ({ page }) => executar(page, ''));
}
