const prompt = require("prompt-sync")();

const usuarioCorreto = "Maria";
const senhaCorreta = "12345";

const usuario = prompt("Digite seu nome de usuário: ");
const senha = prompt("Digite sua senha: ");

if (usuario === usuarioCorreto && senha === senhaCorreta) {
  console.log("Login bem-sucedido! Bem-vindo(a), " + usuario + "!");
} else {
  console.log("Usuário ou senha incorretos. Acesso negado.");
}
