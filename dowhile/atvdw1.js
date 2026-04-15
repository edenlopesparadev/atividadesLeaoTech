// 1. confirmação de operação (simples)

// Um sistema precisa confirmar uma ação.

// Pergunte:
// "Deseja continuar? (s/n)"

// Utilize do while para repetir até o usuário digitar "s" ou "n".

let resposta; 

do {
  resposta = prompt("Deseja continuar? (s/n)");
} while (resposta !== "s" && resposta !== "n");

if (resposta === "s") {
  alert("Você escolheu continuar.");
} else {
  alert("Você escolheu não continuar.");
}