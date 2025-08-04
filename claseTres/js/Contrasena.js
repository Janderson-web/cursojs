let usuario= 0, contrasena=0
const user = "Paco"
const pasw = 1234

usuario = prompt ("Usuario")
contrasena = parseInt(prompt("Contraseña"))

if (usuario == user & contrasena == pasw){
    console.log("Bienvenido Paco :)");
}else{
    console.log("Informacion Erronea");
}