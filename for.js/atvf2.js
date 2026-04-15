//2. Crie um programa que receba um valor de compra e depois um número de parcelas, e depois mostre na tela o valor de cada parcela utilizando um for

for (let i = 1; i <= 3; i++) {
  let valorCompra = parseFloat(prompt("Digite o valor da compra:"));
  let numParcelas = parseInt(prompt("Digite o número de parcelas:"));
  let valorParcela = valorCompra / numParcelas;
  console.log(`Valor de cada parcela (${numParcelas}x): R$ ${valorParcela.toFixed(2)}`);
}