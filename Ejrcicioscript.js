//F1
function obtenerNumero() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("p1 Número obtenido: 10");
            resolve(10);
        }, 2000);
    });
}
//F2
function multiplicarPorDos(numero) {
    return new Promise((resolve) => {
        setTimeout(() => {
            const operacion = numero * 2;
            console.log(`p2 Multiplicando ${numero} x 2`);
            resolve(operacion);
        }, 2000);
    });
}
//flujo de promesas encadenadas
obtenerNumero()
    .then((num) => {
        //El 'return' permite que la siguiente promesa pase al próximo .then()
        return multiplicarPorDos(num); 
    })
    .then((resultado) => {
        //Recibe el '20' de la función anterior
        console.log("Resultado final:", resultado); 
    })
    .catch((error) => {
        console.error("Hubo un error:", error);
    });
/*Responder:
¿Qué imprime?R/Imprime= undefined y lo hace casi de inmediato después de que obtenerNumero termina
¿Por qué?R/Porque dentro del primer .then() la función que no tiene una instrucción de salida (return).
 En JavaScript cualquier función que no retorna algo explícitamente retorna undefined por defecto
-Aunque la función multiplicarPorDos(num) se está ejecutando internamente, su resultado "se pierde" 
en el vacío porque no se lo entregamos al siguiente eslabón de la cadena
¿Qué faltó?R/Faltó la palabra clave return antes de multiplicarPorDos(num)
Sin return: El segundo .then recibe undefined.
Con return: El segundo .then recibe la Promesa de la multiplicación y espera a que esta se resuelva
¿Qué retorna realmente .then() ?R/Esta es la clave técnica: .then() siempre retorna una nueva Promesa.
-Si retornas un valor simple (como un 5) el .then() retorna una promesa resuelta con ese 5
-Si retornas una Promesa el .then() "se asimila" a ella y espera a que termine
-Si no retornas nada el .then() retorna una promesa resuelta con undefined*/