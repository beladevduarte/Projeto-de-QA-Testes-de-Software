// A documentação só vale se acompanhar os testes.
import { readFileSync, readdirSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { CENARIOS, DETECTADO_POR } from './cenarios.js';

const ler = (nome) => readFileSync(new URL(`../docs/${nome}`, import.meta.url), 'utf8');
const ids = (texto, padrao) => [...new Set(texto.match(padrao) ?? [])].sort();
const casos = Object.keys(CENARIOS).sort();

test('os casos documentados são os automatizados', () => {
  expect(ids(ler('casos-de-teste.md'), /CT-\d\d/g)).toEqual(casos);
  expect(ids(ler('historias-de-usuario.md'), /CT-\d\d/g)).toEqual(casos);
});

test('os cenários em Gherkin apontam para casos que existem', () => {
  const texto = readdirSync(new URL('../docs/cenarios/', import.meta.url)).map((f) => ler(`cenarios/${f}`)).join('\n');
  expect(ids(texto, /CT-\d\d/g)).toEqual(casos.filter((c) => c <= 'CT-14'));
});

test('cada defeito tem relatório e cita o caso que o encontrou', () => {
  const secoes = ler('relatorios-de-bug.md').split(/^## /m).slice(1);
  expect(secoes).toHaveLength(Object.keys(DETECTADO_POR).length);
  for (const [bug, caso] of Object.entries(DETECTADO_POR)) expect(secoes.find((s) => s.startsWith(bug))).toContain(caso);
});
