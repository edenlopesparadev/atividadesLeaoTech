// 6. Lista de produtos
// Crie manualmente um array de objetos chamado produtos com pelo menos 4 produtos.
// Cada produto deve ter:
// nome
// preço
// estoque

// Faça um for para mostrar apenas os produtos com estoque maior que 0.

const produtos = [
  { nome: "Produto A", preco: 10.0, estoque: 5 },
  { nome: "Produto B", preco: 20.0, estoque: 0 },
  { nome: "Produto C", preco: 15.0, estoque: 3 },
  { nome: "Produto D", preco: 25.0, estoque: 10 },
];

for (let i = 0; i < produtos.length; i++) {
  if (produtos[i].estoque > 0) {
    console.log(`Produto: ${produtos[i].nome}, Preço: R$ ${produtos[i].preco.toFixed(2)}, Estoque: ${produtos[i].estoque}`);
  }
}
