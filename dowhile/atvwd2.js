// 2. sistema de menu com operações

// Um sistema possui o menu:

// 1 - Somar dois números
// 2 - Subtrair dois números
// 3 - Sair

// Utilize do while para:

// exibir o menu
// executar a operação escolhida (usar switch)
// repetir até o usuário escolher sair

let opcao;
do {
  opcao = prompt(
    "Menu:\n1 - Somar dois números\n2 - Subtrair dois números\n3 - Sair"
  );
    switch (opcao) {
    case "1":
      const num1 = parseFloat(prompt("Digite o primeiro número:"));
      const num2 = parseFloat(prompt("Digite o segundo número:"));
      alert("Resultado: " + (num1 + num2));
      break;
    case "2":
      const num3 = parseFloat(prompt("Digite o primeiro número:"));
      const num4 = parseFloat(prompt("Digite o segundo número:"));
      alert("Resultado: " + (num3 - num4));
      break;
    case "3":
      alert("Saindo...");
      break;
    default:
      alert("Opção inválida!");
  }
} while (opcao !== "3");

