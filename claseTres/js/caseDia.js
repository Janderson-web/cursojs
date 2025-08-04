let nroDias = parseInt(prompt("Nro de la semana"))

switch (nroDias){
    case 1: console.log("lUNES"); break
    case 2: console.log("MARTES"); break
    case 3: console.log("MIERCOLES"); break
    case 4: console.log("JUEVES"); break
    case 5: console.log("VIERNES"); break
    case 6: console.log("SABADO"); break
    case 7: console.log("DOMINGO"); break
    default: console.log("Atencion, el numero debe estar entre 1 y 7");
}