/*Digitar el nombre y la nota de un estudiante e imprimir el 
siguiente mensaje 
Nota 0.0 entre 2.0 "pedio por vago"
nota 2.1 entre 2.9 "perdio pero puede recuperar"
nota 3.0 entre 3.9 "Gano, puede mejorar"
nota 4.0 entre 4.6 "Eres sobresaliente"
nota > 4.6 "Eres excelente"
validar que la nota se encuentre en el rango de 0 -5*/

let nombre = prompt("Nombre")
let nota = parseFloat(prompt("Nota"))

console.log(`Nombre estudiante ${nombre}`);

if (nota >=0.0 && nota <=5.0){
    if (nota>=0.0 && nota <=2.0){
        console.log("perdio");
    }else if (nota>=2.1 && nota <=2.9){
        console.log("Perdio pero puede recuperar");
    }
    else if (nota>=3.0 && nota <=3.9){
        console.log("Gano, puede mejorar");
    }
    else if (nota>=4.0 && nota <=4.6){
        console.log("Eres sobresaliente");
    }
    else {
        console.log("Eres excelente");
    }
    
}else{
    console.log("Atencion, la nota debe estar en un rango de 0.0 y 5.0");  
}


