// 1. Você está desenvolvendo um sistema simples de menu para um aplicativo.

// Solicite ao usuário uma opção digitando:
// 1 - Cadastrar usuário
// 2 - Listar usuários
// 3 - Sair do sistema

// Utilize switch para exibir a ação correspondente a cada opção. Caso o valor seja inválido, exiba "Opção inválida".

let opcao2 = prompt("Digite uma opção: 1 - Cadastrar usuário, 2 - Listar usuários, 3 - Sair do sistema");

switch (opcao2) {
    case "1":
        console.log("Você escolheu: Cadastrar usuário");
        break;
    case "2":
        console.log("Você escolheu: Listar usuários");
        break;
    case "3":
        console.log("Você escolheu: Sair do sistema");
        break;
    default:
        console.log("Opção inválida");
}
