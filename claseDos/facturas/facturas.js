let nombreProd, cantidad, precio, subtotal, vlrDescuento, vlrIva, neto
const iva = 0.19
const desc = 0.15
nombreProd = prompt ("Producto")
precio = parseInt (prompt("precio"))
cantidad = parseInt (prompt("Cantidad"))
subtotal = precio * cantidad
vlrDescuento = subtotal * desc
vlrIva = (subtotal - vlrDescuento) * iva
neto = subtotal - vlrDescuento + vlrIva

console.log("*********FACTURA DE VENTA*********");
console.log(`Producto: ${nombreProd}`);
console.log(`Precio-----> ${precio}`);
console.log(`Cantidad---> ${cantidad}`);
console.log(`Subtotal---> ${subtotal}`);
console.log(`Valor Descuento---> ${vlrDescuento}`);
console.log(`Valor Iva---> ${vlrIva}}`);
console.log(`Total---> ${neto}}`);
console.log(`Gracias por su compra :)`);


/*
Estudiante
Nota1
Nota2
Nota3
Imprima Definitiva
*/