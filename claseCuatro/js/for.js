//for, es un ciclo que se conoce el nro de veces que se va a repetir
//ejemplo: solicitar un numero y mostrar su tabla de multiplicar
let numero = parseInt(prompt("Ingrese un numero a multiplicar:"));
    for (let i = 1; i <= 10; i++) {
        console.log(`${numero} * ${i} = ${numero * i}`);
    }
