import assert from 'node:assert/strict';
import { test } from 'node:test';
import { gerarQrCodePix } from '../src/pix.js';

test('monta o conteúdo do QR Code com o valor em reais', () => {
  assert.equal(gerarQrCodePix(1990, 'loja@exemplo.test'), 'PIX|loja@exemplo.test|19.90');
});

test('recusa valor zero', () => {
  assert.throws(() => gerarQrCodePix(0, 'loja@exemplo.test'), RangeError);
});
