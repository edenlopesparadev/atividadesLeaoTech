// 8. Catálogo de alunos

// Crie um array de objetos alunos com:
// nome
// nota
// curso

// Percorra com for e mostre:

// os alunos aprovados
// os alunos reprovados

// Depois conte quantos foram aprovados e quantos foram reprovados.

const alunos = [
  { nome: "Alice", nota: 8.5, curso: "Matemática" },
  { nome: "Bob", nota: 5.0, curso: "Física" },
  { nome: "Charlie", nota: 6.0, curso: "Química" },
  { nome: "Diana", nota: 4.5, curso: "Biologia" },
];
let aprovados = 0;
let reprovados = 0;
for (let i = 0; i < alunos.length; i++) {
  if (alunos[i].nota >= 6.0) {
    console.log(`Aluno aprovado: ${alunos[i].nome}`);
    aprovados++;
  } else {
    console.log(`Aluno reprovado: ${alunos[i].nome}`);
    reprovados++;
  }
}
console.log(`Total de alunos aprovados: ${aprovados}`);
console.log(`Total de alunos reprovados: ${reprovados}`);
