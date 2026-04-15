// 2. Cadastro de aluno
// Peça via prompt:
// nome do aluno
// nota 1
// nota 2

// Monte um objeto aluno com essas informações.
// Calcule a média e mostre:

// “Aprovado” se média >= 7
// “Recuperação” se média >= 5 e < 7
// “Reprovado” se média < 5

const aluno = {
  nome: prompt("Digite o nome do aluno:"),
  nota1: parseFloat(prompt("Digite a nota 1:")),
  nota2: parseFloat(prompt("Digite a nota 2:")),
};
const media = (aluno.nota1 + aluno.nota2) / 2;
if (media >= 7) {
  console.log("Aprovado");
} else if (media >= 5) {
  console.log("Recuperação");
} else {
  console.log("Reprovado");
}