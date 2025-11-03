let original = [1, 2, 3, 4, 5];
let invertido = [];

for (let i = original.length - 1; i >= 0; i--) {
    invertido.push(original[i]);
}

console.log("Array original:", original);
console.log("Array invertido:", invertido);
