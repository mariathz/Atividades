const prompt = require("prompt-sync")();

let idade = prompt("Digite sua idade: ");
idade = Number(idade);

if (idade >= 16) {
  console.log("Você tem idade suficiente para votar!");
} else {
  console.log("Você ainda não tem idade suficiente para votar.");
}
