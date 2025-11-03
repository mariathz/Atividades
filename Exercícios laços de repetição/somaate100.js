let soma = 0;
let numero = 1;

while (soma <= 100) {
    soma += numero;
    numero++;
}

console.log(`Soma final: ${soma}`);
console.log(`Último número somado: ${numero - 1}`);