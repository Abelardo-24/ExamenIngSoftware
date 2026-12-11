function propinita(total,propina){
    const propinitota= Number(propina);
    let resultado = (1+(propinitota/100))*total;
    return resultado;
    
}

function calcularPropina(){

    let totalCuenta = document.getElementById("total").value;
    let propinaCuenta = Number(document.getElementById("propina").value);
    let personasCuenta= document.getElementById("personas").value;

    console.log(totalCuenta);
    console.log(propinaCuenta);
    console.log(personasCuenta);
    
    
    if(document.getElementById("total").value == "" || document.getElementById("personas").value== ""
    || document.getElementById("propina").value == "" || totalCuenta <= 0 || personasCuenta <= 0 || propinaCuenta < 0){
        document.getElementById("resultadoPropina").innerHTML= "<p>Datos invalidos</p>";
        document.getElementById("resultadoTotal").innerHTML= "";
        document.getElementById("cantidadPorPersona").innerHTML= "";
        return;
     }

     const cuentaTotal= propinita(totalCuenta,propinaCuenta);
     console.log(cuentaTotal);
     let totalPorPersona= cuentaTotal/personasCuenta;
     let propinaFinal= cuentaTotal-totalCuenta;

        document.getElementById("resultadoPropina").innerHTML= "Propina: "+propinaFinal.toFixed(2);
        document.getElementById("resultadoTotal").innerHTML= "Cuenta total: "+cuentaTotal.toFixed(2);
        document.getElementById("cantidadPorPersona").innerHTML= "Cantidad por persona: "+totalPorPersona.toFixed(2);
 


}
