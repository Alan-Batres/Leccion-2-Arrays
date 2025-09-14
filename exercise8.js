// Ejercicio 8: Verificando si Algún Hechizo es lo Suficientemente Poderoso
function hechizoSome(){
    // Instrucciones: Verifica si al menos un hechizo tiene un poder mayor a 100.
    const hechizos = [60, 80, 110, 95, 85];
    // Escribe tu solución aquí usando some():
    const resultado = hechizos.some((hechizo) => hechizo > 100);
    console.log(resultado);
}
