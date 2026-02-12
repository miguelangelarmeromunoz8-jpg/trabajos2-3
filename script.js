//La función retorna una "Promesa" odjeto de valor a futuro posible
function saludar(nombre) {
    return new Promise((resolve, reject) => {
        // ASINCRONÍA: setTimeout simula un proceso que tarda los segundos que  me piden2000 milisegundos (2 segundos)
        setTimeout(() => {
            //funcion de validacion de llamado "miguel"
    if (nombre === "miguel") {
        // Si todo sale bien, usamos resolve() para "cumplir" la promesa
        resolve("Hola Miguel, bienvenido"); //E
    } else {
        // Si falla, usamos reject() para "rechazar" la promesa
        reject("No te conozco"); //F
    }
}, 2000);// El tiempo asignado
    });
}
// //  consumo-función asíncrona
saludar("miguel")
//.t se ejecuta  si la promesa se resolvió 
.then((mensaje) => {
console.log(mensaje);
})
//.c se ejecuta SOLO si la promesa es rechazada 
.catch((error) => {
console.error(error);
});