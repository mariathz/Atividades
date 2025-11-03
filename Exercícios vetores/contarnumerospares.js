let vetor = [2, 5, 8, 3, 10, 7];
let contadorPares = 0;

for (let i = 0; i < vetor.length; i++) {
    if (vetor[i] % 2 === 0) {
        contadorPares++;
    }
}

console.log(`Quantidade de números pares: ${contadorPares}`);
