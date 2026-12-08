/*
 * Tarea 3.3 - Actividad 3.3.3
 * Ejemplo completo de manipulación de clases con dos ampliaciones:
 *   A) Botón #btn-error que pone la tarjeta en estado de error (replace + CSS).
 *   B) El texto del botón #btn-oscuro cambia según el modo (contains).
 * Autor: Iván Gutiérrez Mateos
 */
"use strict";

// 1. SELECCIÓN DE ELEMENTOS DEL DOM
const tarjeta = document.querySelector("#tarjeta");
const btnOscuro = document.querySelector("#btn-oscuro");
const btnOcultar = document.querySelector("#btn-ocultar");
const btnExito = document.querySelector("#btn-exito");
const btnError = document.querySelector("#btn-error");
const btnBorde = document.querySelector("#btn-borde");
const btnReset = document.querySelector("#btn-reset");

// Los tres estados posibles de la tarjeta
const ESTADOS = ["estado-pendiente", "estado-completado", "estado-error"];

/**
 * Cambia la tarjeta al estado indicado SIN tocar el resto de clases
 * (.caja, .resaltado, .oculto). Busca qué estado tiene ahora y lo
 * sustituye con classList.replace().
 */
function cambiarEstado(nuevoEstado) {
  const actual = ESTADOS.find((e) => tarjeta.classList.contains(e));
  if (actual) {
    tarjeta.classList.replace(actual, nuevoEstado);
  } else {
    tarjeta.classList.add(nuevoEstado);
  }
}

// 2. EVENTOS Y MANIPULACIÓN DE CLASES

// CASO A: classList.toggle() -> interruptores (on/off)
// B) Además, el texto del botón cambia comprobando la clase con contains()
btnOscuro.addEventListener("click", () => {
  document.body.classList.toggle("modo-oscuro");
  btnOscuro.textContent = document.body.classList.contains("modo-oscuro")
    ? "Modo Claro" // ahora está en oscuro: el botón ofrece volver a claro
    : "Modo Oscuro";
});

btnOcultar.addEventListener("click", () => {
  tarjeta.classList.toggle("oculto");
});

// CASO B: classList.replace() -> sustituir un estado por otro
btnExito.addEventListener("click", () => {
  cambiarEstado("estado-completado");
  tarjeta.textContent = "Estado actual: ¡Tarea completada!";
});

// A) Nuevo estado de error: funciona tanto si estaba pendiente como completada
btnError.addEventListener("click", () => {
  cambiarEstado("estado-error");
  tarjeta.textContent = "Estado actual: Error en la tarea.";
});

// CASO C: contains(), add() y remove() -> lógica condicional
btnBorde.addEventListener("click", () => {
  if (tarjeta.classList.contains("resaltado")) {
    tarjeta.classList.remove("resaltado");
  } else {
    tarjeta.classList.add("resaltado");
  }
});

// CASO D: className -> sobrescribir TODAS las clases de golpe
btnReset.addEventListener("click", () => {
  tarjeta.className = "caja estado-pendiente";
  tarjeta.textContent = "Estado actual: Tarea pendiente de revisión.";
});
