//  Obtiene el dato Simula una base de datos
function obtenerEdad() {
  return new Promise((resolve) => {
    console.log("Buscando edad ");
    setTimeout(() => {
     
      resolve(20); //se cambia el num por el numero elegido
    }, 2000);
  });
}

//Valida el dato Decide si cumple la condición
function verificarMayorDeEdad(edad) {
  return new Promise((resolve, reject) => {
    if (edad >= 18) {
      resolve("Acceso concedido: Eres mayor de edad");
    } else {
      //El REJECT detiene el flujo normal y busca el .catch()
      reject("Acceso denegado: Eres menor de edad");
    }
  });
}
//flujo de promesas encadenadas
obtenerEdad()
.then((edad) => {
    // El 'return' conecta esta función con lo siguiente
return verificarMayorDeEdad(edad);
})
.then((mensaje) => {
    // Este bloque NO se ejecutará porque la promesa fue rechazada
console.log(mensaje);
})
.catch((error) => {
    // sistema: Aquí cae el mensaje del reject()
console.error(error);
});