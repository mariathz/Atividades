let a = 5;
let b = 5;
let c = 8;

if (a + b > c && a + c > b && b + c > a) {
    if (a === b && b === c) {
        console.log("Triângulo Equilátero");
    } else if (a === b || a === c || b === c) {
        console.log("Triângulo Isósceles");
    } else {
        console.log("Triângulo Escaleno");
    }
} else {
    console.log("Não é possível formar um triângulo com essas medidas");
}
