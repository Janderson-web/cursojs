console.log("Variables con Var, uso no recomendado");
console.log("Por buenas practicas en desarrollo todas las variables se declaran al inicio");


var userName = "Roberto Carlos"
var salary = 1400000

console.log(`Empleado: ${userName}\nSalario: ${salary}`);

var userName = "Negro Cirilo"
var salary = 4000000
console.log(`Empleado: ${userName}\nSalario: ${salary}`);

console.log("Declarar variables con let");
let student = "Mia K"
let nota = 5.0
console.log(`Estudiante: ${student}\n Nota: ${nota}`);


student = "Calvo Bz"
nota = 4.3
console.log(`Estudiante: ${student}\n Nota: ${nota}`);

teacher = "Juan Jose"
console.log("Su profe es:", teacher);
//SI NO SE DECLARA UNA VARIABLE POR DEFECTO ES VAR 
teacher = "Alexander Villa"
console.log("Su profe es:", teacher);


console.log("++++++++++++++++Constantes NO CAMBIAN+++++++++++++++");
const genero = "Masculino"
console.log("Tu genero es: ", genero);
/*genero = "Femenino"         si ya se asigno un valor al constante este no puede cambiar 
console.log("Tu genero es: ", genero);*/

//se unsa parseFloat para cambiar de string a numero, y lo mismo aplica para el parseInt

let nro1 = parseFloat(prompt("Digite Nro1 "))
let nro2 = parseFloat(prompt("Digite Nro2 "))
let suma = nro1 + nro2
console.log(`Resultado ${nro1} + ${nro2} = ${suma}`);
