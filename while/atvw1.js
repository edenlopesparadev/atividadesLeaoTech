// 1. login até acertar (simples)

// Um sistema pede senha para acesso.

// Defina uma senha fixa (ex: "1234").

// Utilize um while para continuar pedindo a senha até o usuário acertar.

// Quando acertar, exiba: "Acesso liberado".

let senhaFixa = "1234";
let senhaDigitada;

while (senhaDigitada !== senhaFixa) {
  senhaDigitada = prompt("Digite a senha:");
}

console.log("Acesso liberado.");