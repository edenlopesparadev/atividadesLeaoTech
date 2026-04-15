// 3. Um sistema de caixa precisa calcular o total de uma compra.

// Solicite ao usuário a quantidade de produtos comprados.
// Depois, usando um for:
// 	peça o preço de cada produto
// 	some os valores (dica: soma += valor)

// Ao final, exiba o total da compra.


let quantidadeProdutos = parseInt(prompt("Quantos produtos você comprou?"));

let soma = 0;

for (let i = 1; i <= quantidadeProdutos; i++) {
  let valorProduto = parseFloat(prompt(`Digite o preço do produto ${i}:`));

  soma += valorProduto;
}

console.log(`Total da compra: R$ ${soma.toFixed(2)}`);