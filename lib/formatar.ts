// Funções pequenas usadas em vários componentes.

// Remove acentos e deixa tudo em minúsculas para a busca funcionar melhor.
// Exemplo: "Cívíc" vira "civic".
export function normalizarTexto(valor: string): string {
  return (
    valor
      .toLowerCase() // deixa tudo minúsculo
      .normalize("NFD") // separa a letra do acento
      .replace(/[\u0300-\u036f]/g, "") // apaga os acentos
  );
}

// O Intl.NumberFormat já conhece o formato brasileiro: 100000 -> "100.000".
const formatador = new Intl.NumberFormat("pt-BR");

export function formatarPreco(valor: number): string {
  return formatador.format(valor);
}
