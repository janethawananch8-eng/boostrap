// Callback

// function obtenerDatos(callback){
//     setTimeout(() => {
//     callback("Obtener Datos");
// }, 2000);
// }
//
// obtenerDatos((respuesta) => {
//     console.log(respuesta);
// });


// Promesas resolve reject

// const promesa = new Promise((resolve, reject) => {
//     setTimeout(() => {
//         resolve("promesa");
//     }, 2000)
// })

// promesa
//     .then((respuesta) => { console.log(respuesta); })
//     .catch((err) => { console.log(err) });

// Async / awayt

// async function obtenerdatos() {
//     const resultado  = await promesa
//     console.log(resultado);
// }
//
// obtenerdatos();

async function obtenerData(){
    const data = await fetch("https://api.thecatapi.com/v1/images/search");
    const res = await data.json()


    // Renderizar el contenedor

    const contenedor = document.getElementById("contenedor");
    contenedor.innerHTML = "";

    // Crear la imagen
    const img = document.createElement("img");
    img.src = res[0].url;
    contenedor.appendChild(img);
}