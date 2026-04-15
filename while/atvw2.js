// 2 . Menu até sair
// sistema de saque/depósito (simulação de caixa eletrônico)

// Você está desenvolvendo um sistema simples de caixa eletrônico.

// O sistema deve iniciar com um saldo fictício de R$ 1000.

// Mostre o seguinte menu:

// 1 - Consultar saldo
// 2 - Sacar dinheiro
// 3 - Depositar dinheiro
// 4 - Sair

// Regras:

// 1 (Consultar saldo):
// 	exibir o saldo atual
// 2 (Sacar dinheiro):
// 	pedir o valor do saque
// 	verificar:
// 	se o valor é menor ou igual ao saldo → realizar saque
// 	senão → exibir "Saldo insuficiente"
// 		atualizar o saldo
// 	exibir novo saldo
// 3 (Depositar dinheiro):
// 	pedir o valor do depósito
// 	adicionar ao saldo
// 	exibir novo saldo
// 4 (Sair):
// 	Se o usuário selecionar o 4 deve encerrar o programa, se for qualquer outra opção deve pedir novamente a opção solicitada

let saldo = 1000;
let opcao1;
while (opcao1 !== "4") {
  opcao1 = prompt(
    "Menu:\n1 - Consultar saldo\n2 - Sacar dinheiro\n3 - Depositar dinheiro\n4 - Sair"
  );
    switch (opcao) {
      case "1":
        alert("Seu saldo é: R$ " + saldo.toFixed(2));
        break;
      case "2":
        let valorSaque = parseFloat(prompt("Digite o valor do saque:"));
        if (valorSaque <= saldo) {
          saldo -= valorSaque;
          alert("Saque realizado com sucesso. Seu novo saldo é: R$ " + saldo.toFixed(2));
        } else {
          alert("Saldo insuficiente.");
        }
        break;
      case "3":
        let valorDeposito = parseFloat(prompt("Digite o valor do depósito:"));
        saldo += valorDeposito;
        alert("Depósito realizado com sucesso. Seu novo saldo é: R$ " + saldo.toFixed(2));
        break;
      case "4":
        alert("Obrigado por usar nosso caixa eletrônico!");
        break;
      default:
        alert("Opção inválida. Por favor, escolha uma opção válida.");
    }
}
