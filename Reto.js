let nombreEst=0, conocimientoNotaUno=0, desempeñoNotaDos=0, productoNotaTres=0, porcentajeUno=0, porcentajeDos=0, porcentajeTres=0, definitiva=0

const conocimiento = 0.2
const desempeño = 0.3
const producto = 0.5

nombreEst = prompt("Nombre Estudiante")
conocimientoNotaUno = parseFloat (prompt("Nota #1"))
desempeñoNotaDos = parseFloat (prompt("Nota #2"))
productoNotaTres = parseFloat (prompt("Nota #3"))

porcentajeUno = conocimientoNotaUno * conocimiento
porcentajeDos = desempeñoNotaDos * desempeño
porcentajeTres = productoNotaTres * producto
definitiva = porcentajeUno + porcentajeDos + porcentajeTres

console.log("----- Informe Notas -----");
console.log(`Estudiante----> ${nombreEst}`);
console.log(`Conocimiento--> ${conocimientoNotaUno} vlr 20% ${porcentajeUno.toFixed(2)}`);
console.log(`Desempeño ----> ${desempeñoNotaDos} vlr 30% ${porcentajeDos.toFixed(2)}`);
console.log(`Producto -----> ${productoNotaTres} vlr 50% ${porcentajeTres.toFixed(2)}`);
console.log(`Definitiva -------------\\-----------> ${definitiva}`);
