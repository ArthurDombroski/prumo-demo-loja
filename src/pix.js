export function gerarQrCodePix(valorEmCentavos, chave) {
  if (!Number.isInteger(valorEmCentavos) || valorEmCentavos <= 0) {
    throw new RangeError('Valor inválido.');
  }
  return `PIX|${chave}|${(valorEmCentavos / 100).toFixed(2)}`;
}
