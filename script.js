function propinita(total,porcentaje,personas){

    let porcentajeEnValor= (porcentaje/100)*total;
    let resultado = (total + porcentajeEnValor)/personas;
    return resultado;
    
}

function calcularPropina(){

    let totalCuenta = document.getElementById("total").value;
    let propinaCuenta = document.getElementById("propina").value;
    let personasCuenta= document.getElementById("personas").value;

    console.log(totalCuenta);
    console.log(propinaCuenta);
    console.log(personasCuenta);
    
    /*
    if(document.getElementById("total").value== ""|| document.getElementById("personas").value== ""||
     document.getElementById("propina").value == "" || total <= 0 || propina < 0 || personas < 0 ){
        document.getElementById("resultadoPropina").innerHTML("Datos invalidos");
        document.getElementById("resultadoTotal").innerHTML("");
        document.getElementById("cantidadPorPersona").innerHTML("");
        return;
     }

     let cantidadPorPersonaCuenta= propinita(totalCuenta,propinaCuenta,personasCuenta);
     let cuentaTotal= cantidadPorPersonaCuenta*personasCuenta;
     let propinaFinal= cuentaTotal-totalCuenta;

        document.getElementById("resultadoPropina").innerHTML("Propina: "+propinaFinal);
        document.getElementById("resultadoTotal").innerHTML("Cuenta total: "+cuentaTotal);
        document.getElementById("cantidadPorPersona").innerHTML("Cantidad por persona: "+cantidadPorPersonaCuenta);
 */


}