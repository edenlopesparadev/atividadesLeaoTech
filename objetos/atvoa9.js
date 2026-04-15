// 9. Controle de vendas
// Crie um array de objetos vendas com:
// cliente
// produto
// quantidade
// precoUnitario

// Percorra o array e calcule:

// total de cada venda
// valor total de todas as vendas somadas

// Se uma venda passar de 100 reais, exiba “Venda alta”.

const vendas = [
  { cliente: "João", produto: "Produto A", quantidade: 3, precoUnitario: 100.0 },
  { cliente: "Maria", produto: "Produto B", quantidade: 2, precoUnitario: 20.0 },
  { cliente: "Carlos", produto: "Produto C", quantidade: 5, precoUnitario: 15.0 },
];
let valorTotalVendas = 0;

for (let i = 0; i < vendas.length; i++) {
  const totalVenda = vendas[i].quantidade * vendas[i].precoUnitario;
  valorTotalVendas += totalVenda;

  console.log(`Total da venda para ${vendas[i].cliente}: R$ ${totalVenda.toFixed(2)}`);

  if (totalVenda > 100) {
    console.log(`Venda alta para ${vendas[i].cliente}`);
  }
}

console.log(`Valor total de todas as vendas: R$ ${valorTotalVendas.toFixed(2)}`);
