let nota = prompt("Digite a nota do aluno:");

nota = parseFloat(nota);

let resultado2 = (nota >= 7) ? "Aprovado" : "Recuperação";
console.log(`O aluno está: ${resultado2}`);