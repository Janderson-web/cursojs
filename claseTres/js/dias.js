let nroDia = parseInt(prompt("Nro de la semana"))

if (nroDia >=1 && nroDia <=7){//Validar que el nro sea correcto
    if (nroDia ===1){
        console.log("Lunes");
    }else if (nroDia ===2){
        console.log("Martes");
    }else if (nroDia === 3){
        console.log("Miercoles");
    }else if (nroDia === 4){
        console.log("Jueves");
    }else if (nroDia === 5){
        console.log("Viernes");
    }else if (nroDia === 6){
        console.log("Sabado");
    }else{
        console.log("Domingo");
    }

}else{
    console.log("Atencion, el numero debe estar entre 1 y 7");  
}