let nombreEst, nta1, nta2, nta3, def

nombreEst = prompt("Nombre Del Estudiante")
nta1 = parseFloat (prompt("Nota 1."))
nta2 = parseFloat (prompt("Nota 2."))
nta3 = parseFloat (prompt("Nota 3."))
def = (nta1 + nta2 + nta3)/(3)

console.log("Definitiva del estudiante");
console.log(`Nombre: ${nombreEst}`);
console.log(`Nota 1: ${nta1}`);
console.log(`Nota 2: ${nta2}`);
console.log(`Nota 3: ${nta3}`);
console.log(`Nota Definitiva: ${def}`);