// Ejercicio 1: Filtrando Objetos Mágicos Válidos
function FiltrarObjetosMagicos(){
    function Mas_De_50(objeto){
        return objeto > 50;
    }
    // Instrucciones: Filtra los objetos mágicos cuyo nivel de poder sea mayor a 50.
    const objetosMagicos = [20, 60, 45, 80, 90, 30];
    // Escribe tu solución aquí usando filter():
    const Mayor50 = objetosMagicos.filter(Mas_De_50);
    console.log(Mayor50);
}
