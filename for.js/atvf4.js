// 4. Um professor tem 10 alunos e precisa saber quantos foram aprovados, crie um programa que peça a nota de cada um dos 10 alunos e se a nota for maior ou igual a 7, mostre aprovado, se não, recuperação.
// no final mostre o total de alunos aprovados e de recuperação

let totalAprovados = 0;
let totalRecuperacao = 0;

for (let i = 1; i <= 10; i++) {
  let nota = parseFloat(prompt(`Digite a nota do aluno ${i}:`));

  if (nota >= 7) {
    totalAprovados++;
  } else {
    totalRecuperacao++;
  }
}

console.log(`Total de alunos aprovados: ${totalAprovados}`);
console.log(`Total de alunos em recuperação: ${totalRecuperacao}`);