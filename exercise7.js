// Ejercicio 7: Comprobando si Todos los Pergaminos son Legibles
function pergaminosTodos(){    
    // Instrucciones: Verifica si todos los pergaminos tienen un valor mayor a 60.
    function Mayor60(num){
        if (num > 60){
            return true;
        }
        else{
            return;
        }
    }
    const pergaminos = [65, 70, 85, 90, 50];
    // Escribe tu solución aquí usando every():
    const resultado = pergaminos.every(Mayor60);
    console.log(resultado);
}