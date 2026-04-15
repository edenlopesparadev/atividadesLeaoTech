// 1. Cadastro de produto
// Crie um programa que peça via prompt:
// nome do produto
// preço
// quantidade em estoque

// Depois monte um objeto chamado produto com essas informações e exiba:

// nome
// valor total em estoque (preço × quantidade)

const produto = {
  nome: prompt("Digite o nome do produto:"),
  preco: parseFloat(prompt("Digite o preço do produto:")),
  quantidade: parseInt(prompt("Digite a quantidade em estoque:")),
};
console.log(`Nome: ${produto.nome}`);
console.log(`Valor total em estoque: R$ ${ (produto.preco * produto.quantidade).toFixed(2) }`);