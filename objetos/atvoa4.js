// 4. Pedido de lanchonete
// Crie um objeto pedido com:
// nome do cliente
// nome do lanche
// quantidade
// preço unitário

// Calcule o total do pedido.
// Se o total for maior que 30, aplique 5% de desconto.
// Mostre o resumo final do pedido.

const pedido = {
  nomeCliente: prompt("Digite o nome do cliente:"),
  nomeLanche: prompt("Digite o nome do lanche:"),
  quantidade: parseInt(prompt("Digite a quantidade:")),
  precoUnitario: parseFloat(prompt("Digite o preço unitário:")),
};
const total = pedido.quantidade * pedido.precoUnitario;
if (total > 30) {
  const desconto = total * 0.05;
  console.log(
    `Resumo do pedido:\nCliente: ${pedido.nomeCliente}\nLanche: ${pedido.nomeLanche}\nQuantidade: ${pedido.quantidade}\nPreço unitário: R$ ${pedido.precoUnitario.toFixed(2)}\nTotal: R$ ${total.toFixed(2)}\nDesconto: R$ ${desconto.toFixed(2)}\nTotal com desconto: R$ ${(total - desconto).toFixed(2)}`,
  );
} else {
  console.log(
    `Resumo do pedido:\nCliente: ${pedido.nomeCliente}\nLanche: ${pedido.nomeLanche}\nQuantidade: ${pedido.quantidade}\nPreço unitário: R$ ${pedido.precoUnitario.toFixed(2)}\nTotal: R$ ${total.toFixed(2)}`,
  );
}
