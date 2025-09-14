// Ejercicio 6: Mapeando los Niveles de Poder de los Anillos de Protección
function AnillosMultiplicacion(){
    // Instrucciones: Multiplica los niveles de protección por 1.5.
    const anillosProteccion = [10, 20, 30, 40, 50];
    // Escribe tu solución aquí usando map():
    const resultado = anillosProteccion.map(function(num){
        return num * 1.5;
    })
    console.log(resultado);
}