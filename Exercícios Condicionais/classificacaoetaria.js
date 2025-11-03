let idade = 25;
let faixa;

if (idade >= 0 && idade <= 12) {
    faixa = "Criança";
} else if (idade >= 13 && idade <= 17) {
    faixa = "Adolescente";
} else if (idade >= 18 && idade <= 59) {
    faixa = "Adulto";
} else if (idade >= 60) {
    faixa = "Idoso";
} else {
    faixa = "Idade inválida";
}

console.log(`Faixa etária: ${faixa}`);