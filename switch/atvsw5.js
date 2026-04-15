// 5. sistema de saque/depósito (simulação de caixa eletrônico)

// Você está desenvolvendo um sistema simples de caixa eletrônico.

// O sistema deve iniciar com um saldo fictício de R$ 1000.

// Mostre o seguinte menu:

// 1 - Consultar saldo
// 2 - Sacar dinheiro
// 3 - Depositar dinheiro

// Utilize switch para controlar o fluxo do sistema.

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

let saldo = 1000;
const opcao3 = prompt("Escolha uma opção:\n1 - Consultar saldo\n2 - Sacar dinheiro\n3 - Depositar dinheiro");

switch (opcao3) {
  case "1":
    console.log(`Saldo atual: R$ ${saldo.toFixed(2)}`);
    break;
  case "2":
    const valorSaque = parseFloat(prompt("Digite o valor do saque:"));
    if (valorSaque <= saldo) {
      saldo -= valorSaque;
      console.log(`Saque realizado com sucesso. Novo saldo: R$ ${saldo.toFixed(2)}`);
    } else {
      console.log("Saldo insuficiente.");
    }
    break;
  case "3":
    const valorDeposito = parseFloat(prompt("Digite o valor do depósito:"));
    saldo += valorDeposito;
    console.log(`Depósito realizado com sucesso. Novo saldo: R$ ${saldo.toFixed(2)}`);
    break;
  default:
    console.log("Opção inválida.");
}