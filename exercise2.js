function SortObjetos(){    
    // Ejercicio 2: Ordenando los Objetos Mágicos
    // Instrucciones: Ordena los objetos mágicos de mayor a menor poder.
    function Descendente(a,b){
        return b-a;
    }
    const objetosMagicos = [20, 60, 45, 80, 90, 30];
    // Escribe tu solución aquí usando sort():
    const resultado = objetosMagicos.sort(Descendente);
    console.log(resultado);
}