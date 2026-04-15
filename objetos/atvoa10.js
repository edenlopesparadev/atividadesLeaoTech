// 10. Sistema de login simples
// Crie um objeto usuário com:
// login
// senha
// tipo

// Peça via prompt login e senha.
// Use if e else para verificar se os dados batem.
// Se estiver correto:

// se o tipo for “admin”, mostre “Acesso total”
// senão, mostre “Acesso limitado”


const usuario = {
  login: "admin",
  senha: "12345",
  tipo: "admin",
};
const loginInput = prompt("Digite seu login:");
const senhaInput = prompt("Digite sua senha:");
if (loginInput === usuario.login && senhaInput === usuario.senha) {
  if (usuario.tipo === "admin") {
    console.log("Acesso total");
  } else {
    console.log("Acesso limitado");
  }
} else {
  console.log("Login ou senha incorretos");
}
