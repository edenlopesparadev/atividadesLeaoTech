// 7. Sistema de estoque
// Usando um array de objetos produtos, percorra a lista e:
// exiba o nome dos produtos com estoque baixo (menor que 5)
// exiba o valor total de cada item em estoque (preço × estoque)

const produtos = [
  { nome: "Produto A", preco: 10.0, estoque: 5 },
  { nome: "Produto B", preco: 20.0, estoque: 0 },
  { nome: "Produto C", preco: 15.0, estoque: 3 },
  { nome: "Produto D", preco: 25.0, estoque: 10 },
];

for (let i = 0; i < produtos.length; i++) {
  if (produtos[i].estoque < 5) {
    console.log(`Produto com estoque baixo: ${produtos[i].nome}`);
  }
  const valorTotal = produtos[i].preco * produtos[i].estoque;
  console.log(`Valor total do ${produtos[i].nome}: R$ ${valorTotal.toFixed(2)}`);
}
