import assert from 'node:assert/strict';
import { test } from 'node:test';
import { confirmarPagamento } from '../src/pagamento.js';

test('evento PAID do gateway confirma o pagamento', () => {
  assert.equal(confirmarPagamento({ status: 'PAID' }), 'pago');
});
