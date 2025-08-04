let contPos = 0; let contNeg = 0; let contCero = 0;
let acumPos = 0; let acumNeg = 0;

let N = parseInt(prompt("Cantidad de Nros: "));
for (let i =1; i <= N; i++) {
    let numero = parseInt(prompt("Ingrese un numero: "));
    if (numero > 0) {
        contPos++
        acumPos += numero
    } else if (numero < 0) {
        contNeg++
        acumNeg  += numero
    } else {
        contCero++
    }
}
console.log("informe de numeros");
console.log("_________________________________");
console.log(`Cantidad de positivos: ${contPos}`);
console.log(`Cantidad de negativos: ${contNeg}`);
console.log(`Cantidad de ceros: ${contCero}`);
console.log(`Suma de positivos: ${acumPos}`);
console.log(`Suma de negativos: ${acumNeg}`);
