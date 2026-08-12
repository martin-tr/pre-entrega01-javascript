//Pregunta por el nombre

let nombre = prompt("Ingresa tu nombre");
let apellido = prompt("Ingresa tu apellido");
let participante = nombre + " " + apellido;
console.log("Participante: " + participante);

//Año de nacimiento

const nacimiento = prompt("Ingresa tu año de nacimiento");
console.log("Año: " + nacimiento);

//Ingreso del juego

let juego = prompt("En que juego estas participando?");
console.log("Juego: " + juego);

//Puntaje obtenido

let numeroA = parseInt(prompt("Ingrese el puntaje de la primera ronda"));
let numeroB = parseInt(prompt("Ingrese el puntaje de la segunda ronda"));
let resultado = numeroA + numeroB;
console.log(resultado);