let respuesta = (parseInt(prompt("1. Ingresar usuario\n2. Salir\nIngrese una opción:")));
let i=1;
while (respuesta === 1) {
    let usuario = "samuell"; 
    let contraseña = "123";
    usuario = prompt("Ingrese su nombre de usuario:");  
    contraseña = prompt("Ingrese su contraseña:");
    if (usuario === "samuell" && contraseña === "123") {
    console.log(`Usuario: ${usuario}`);
    i++;
    respuesta = parseInt(prompt("1.Ingresar usuario\n2.Salir\nIngrese una opción:"));
    }else {
        console.log("Usuario o contraseña incorrectos. Intente nuevamente.");
        i++;
        respuesta = parseInt(prompt("1. Ingresar usuario\n2. Salir\nIngrese una opción:"));
        console.log(`Intento #${i}`);
    }
    if(i > 3) {
        console.log("Cuenta bloqueada.");
        respuesta = 2;
    }
}
console.log("Fin del programa");