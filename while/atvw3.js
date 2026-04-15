// 3. caixa com múltiplas compras

// Um sistema de caixa permite registrar várias compras.

// Enquanto o usuário digitar "s" (sim), o sistema deve:

// pedir o valor da compra
// somar ao total

// Quando o usuário parar, exibir:

// total arrecadado

let totalArrecadado = 0;

let resposta = "s"; 

while (resposta === "s") {
  
  let valorCompra = parseFloat(prompt("Digite o valor da compra:"));
  
  totalArrecadado += valorCompra;
  
  resposta = prompt("Deseja registrar outra compra? (s/n)");
}

console.log("Total arrecadado: R$ " + totalArrecadado.toFixed(2));