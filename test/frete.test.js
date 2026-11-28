import assert from 'node:assert/strict';
import { test } from 'node:test';
import { calcularFrete } from '../src/frete.js';

test('frete da região 0 é mais barato', () => {
  assert.equal(calcularFrete('01000-000'), 1500);
  assert.equal(calcularFrete('90000-000'), 2500);
});
