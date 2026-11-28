export function confirmarPagamento(evento) {
  return evento.status === 'paid' ? 'pago' : 'pendente';
}
