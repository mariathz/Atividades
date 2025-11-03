let valorCompra = 120;

let valorFinal;

if (valorCompra >= 100) {
    valorFinal = valorCompra * 0.9;
    console.log(`Desconto aplicado! Valor final: R$${valorFinal.toFixed(2)}`);
} else {
    valorFinal = valorCompra;
    console.log(`Sem desconto. Valor final: R$${valorFinal.toFixed(2)}`);
}
