// respostas/atvs1.js

// 1. Coleta o dado
let idade = prompt("Qual é a sua idade?");

// Converte para número
idade = parseInt(idade);

// 2. Aplica a lógica exigida (If Ternário)
let mensagem = (idade >= 18) ? "Você é MAIOR de idade." : "Você é MENOR de idade.";

// 3. Exibe o resultado
console.log(mensagem);