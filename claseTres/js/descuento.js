/*solicitar cantidad y precio, y calcular el subtotal y el descuento.

si la cantidad es mayor a 12 el descuento sera del 10%
de lo contrario sera del 5%
imprimir el subtotal, y el valor del descuento
*/

let cantidad=0, precio=0, subtotalU=0, descuentoUno=0, descuentoDos=0

const descuento = 0.10
const descuentoU = 0.05

cantidad = parseFloat(prompt("Cantidad"))
precio = parseFloat(prompt ("Precio Unitario"))
console.log(`Cantidad: ${cantidad}`);
console.log(`Precio Unitario: ${precio}`);

subtotalU = cantidad * precio
console.log(`El subtotal es de: ${subtotalU}`);

if (cantidad >= 12){
    subtotalU = cantidad * precio * descuento
    console.log(`Su descuento es de: 10%  ${subtotalU}`);
} else{
    subtotalU = cantidad * precio * descuentoU
    console.log(`Su descuento es de: 5%  ${subtotalU}`);
}



