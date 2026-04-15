// 4. validação de entrada

// Um sistema precisa garantir que o usuário digite um valor válido.

// Solicite um número entre 1 e 10.
// Utilize while para repetir a pergunta até o valor ser válido.

let numero = 0;

while (numero < 1 || numero > 10 || isNaN(numero)) {
  numero = parseFloat(prompt("Digite um número entre 1 e 10:"));
}

console.log("Número válido: " + numero);