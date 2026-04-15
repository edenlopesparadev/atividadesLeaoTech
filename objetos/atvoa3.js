// 3. Controle de funcionário
// Peça:
// nome
// cargo
// salário
// quantidade de faltas

// Crie um objeto funcionário.
// Se tiver mais de 3 faltas, mostre que o funcionário perdeu o bônus.
// Caso contrário, mostre que receberá bônus de 10% sobre o salário.

const funcionario = {
  nome: prompt("Digite o nome do funcionário:"),
  cargo: prompt("Digite o cargo do funcionário:"),
  salario: parseFloat(prompt("Digite o salário do funcionário:")),
  faltas: parseInt(prompt("Digite a quantidade de faltas do funcionário:")),
};

if (funcionario.faltas > 3) {
  console.log("Funcionário perdeu o bônus.");
} else {
  const bonus = funcionario.salario * 0.1;
  console.log(`Funcionário receberá bônus de R$ ${bonus.toFixed(2)}.`);
}