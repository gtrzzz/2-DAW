/*
 * Tarea 3.3 - Actividades 3.3.1 y 3.3.2
 * Autor: Iván Gutiérrez Mateos
 */
"use strict";

// ---------------------------------------------------------------------
// 3.3.1 - Cambiar y restablecer el aspecto de la caja con classList
// ---------------------------------------------------------------------
const caja = document.getElementById("caja");

// Botón 1: alterna la clase .grande (300x250, borde discontinuo verde)
document.getElementById("btn1").addEventListener("click", () => {
  caja.classList.toggle("grande");
});

// Botón 2: vuelve al aspecto inicial quitando la clase
document.getElementById("btn2").addEventListener("click", () => {
  caja.classList.remove("grande");
});

// ---------------------------------------------------------------------
// 3.3.2 - Documento extenso y botón "Subir al inicio"
// ---------------------------------------------------------------------
// Se generan varios párrafos para forzar la barra de desplazamiento vertical
const texto = document.getElementById("texto");
for (let i = 1; i <= 15; i++) {
  const p = document.createElement("p");
  p.textContent =
    `Párrafo ${i}. El objeto window controla la ventana del navegador: su tamaño, ` +
    "su posición y el desplazamiento del documento. Con scrollTo() se puede llevar " +
    "la vista a cualquier punto de la página, y con el parámetro behavior: 'smooth' " +
    "el movimiento es suave en lugar de un salto brusco.";
  texto.appendChild(p);
}

// Desplazamiento suave hasta arriba del todo
document.getElementById("btnSubir").addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
