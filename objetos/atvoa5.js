// 5. Cadastro de carro
// Peça:
// marca
// modelo
// ano
// valor

// Crie um objeto carro.
// Verifique:

// se o carro tem menos de 10 anos, mostre “Seminovo”
// senão, mostre “Usado”

// Depois exiba todos os dados do objeto.

const carro = {
  marca: prompt("Digite a marca do carro:"),
  modelo: prompt("Digite o modelo do carro:"),
  ano: parseInt(prompt("Digite o ano do carro:")),
  valor: parseFloat(prompt("Digite o valor do carro:")),
};
const anoAtual = new Date().getFullYear();
const idadeCarro = anoAtual - carro.ano;
if (idadeCarro < 10) {
  console.log("Seminovo");
} else {
  console.log("Usado");
}
console.log(`Marca: ${carro.marca}`);
console.log(`Modelo: ${carro.modelo}`);
console.log(`Ano: ${carro.ano}`);
console.log(`Valor: R$ ${carro.valor.toFixed(2)}`);