import assert from 'node:assert/strict';
import { test } from 'node:test';
import { tituloDaPagina } from '../src/produto.js';

test('o título leva o nome do produto e da loja', () => {
  assert.equal(tituloDaPagina({ nome: 'Caneca' }), 'Caneca · Loja Demo');
});
