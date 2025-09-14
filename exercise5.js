// Ejercicio 5: Conteo de Espadas Potentes
function EspadaPoder(){
    // Instrucciones: Cuenta cuántas espadas tienen un poder mayor a 50.
    const espadas = [20, 60, 45, 80, 90, 30];
    // Escribe tu solución aquí usando reduce():
    const resultado = espadas.reduce((acumulador, item)=>{ 
    if(item > 50) acumulador.push(item);
    return acumulador;
},[]);
console.log(resultado);
}