// 1. Crie um programa que seria uma lista de desejos, onde o usuário pode pedir 3 coisas e você mostra cada um dos pedidos na tela.

for (let i = 1; i <= 3; i++) {
  let pedido = prompt(`Digite o pedido ${i}:`);
  console.log(`Pedido ${i}: ${pedido}`);
}