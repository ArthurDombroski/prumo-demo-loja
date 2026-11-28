export function calcularFrete(cep) {
  const digitos = cep.replace(/\D/g, '');
  if (digitos.length !== 8) throw new RangeError('CEP inválido.');
  return digitos.startsWith('0') ? 1500 : 2500;
}
