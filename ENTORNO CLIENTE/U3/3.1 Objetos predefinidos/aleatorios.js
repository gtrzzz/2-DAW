/*
 * Tarea 3.1 - Actividades 3.1.1 y 3.1.2
 * Autor: Iván Gutiérrez Mateos
 *
 * 3.1.1: rangos y decimales de las funciones con Math.random() (la tabla de
 *        respuestas está en actividad1-2.html).
 * 3.1.2: (a) las mismas funciones con cryptoRandomFloat() y
 *        (b) una función genérica generarAleatorio(min, max, decimales, modo).
 */
"use strict";

// =====================================================================
// Funciones originales del enunciado (Math.random)
// =====================================================================
function funcionA() {
  const amplitud = 10; // (20 - 10)
  return Math.floor(Math.random() * (amplitud + 1)) + 10; // [10, 20], 0 decimales
}

function funcionB() {
  const amplitud = 10;
  const enteroBase = Math.floor(Math.random() * (amplitud + 1)); // 0..10
  return Number((enteroBase / 10).toFixed(1)); // [0.0, 1.0], 1 decimal
}

function funcionC() {
  const minEscalado = 500;
  const maxEscalado = 1500;
  const enteroBase =
    Math.floor(Math.random() * (maxEscalado - minEscalado + 1)) + minEscalado;
  return Number((enteroBase / 100).toFixed(2)); // [5.00, 15.00], 2 decimales
}

function funcionD() {
  const amplitud = 5;
  return Math.floor(Math.random() * (amplitud + 1)) + 1; // [1, 6], 0 decimales
}

function funcionE() {
  const minEscalado = -1000;
  const maxEscalado = 1000;
  const enteroBase =
    Math.floor(Math.random() * (maxEscalado - minEscalado + 1)) + minEscalado;
  return Number((enteroBase / 1000).toFixed(3)); // [-1.000, 1.000], 3 decimales
}

const numeroA = () => Math.floor(Math.random() * 101); // [0, 100], 0 decimales
const numeroB = () => Math.floor(Math.random() * 2); // [0, 1], 0 decimales

function F() {
  // Entero entre 0 y 2^53 - 1 dividido entre el máximo -> [0, 1] con hasta ~16 decimales
  const maxGranEntero = 9007199254740991;
  const enteroAleatorio = Math.floor(Math.random() * (maxGranEntero + 1));
  return enteroAleatorio / maxGranEntero;
}

// =====================================================================
// 3.1.2 (a) Versión segura con crypto.getRandomValues()
// =====================================================================

/**
 * Equivalente seguro de Math.random(): devuelve un decimal en [0, 1).
 * Nota: en el apunte aparece `return buffer / 4294967296;`. Hay que usar
 * buffer[0] (el número guardado en el array), porque dividir el array
 * entero no da un número fiable.
 * @returns {number}
 */
function cryptoRandomFloat() {
  const buffer = new Uint32Array(1); // un entero sin signo de 32 bits
  window.crypto.getRandomValues(buffer); // lo rellena con un valor seguro
  return buffer[0] / 4294967296; // 2^32 -> resultado en [0, 1)
}

// Las mismas funciones A-F cambiando Math.random() por cryptoRandomFloat()
const segura = {
  A: () => Math.floor(cryptoRandomFloat() * 11) + 10,
  B: () => Number((Math.floor(cryptoRandomFloat() * 11) / 10).toFixed(1)),
  C: () => Number(((Math.floor(cryptoRandomFloat() * 1001) + 500) / 100).toFixed(2)),
  D: () => Math.floor(cryptoRandomFloat() * 6) + 1,
  E: () => Number(((Math.floor(cryptoRandomFloat() * 2001) - 1000) / 1000).toFixed(3)),
  numeroA: () => Math.floor(cryptoRandomFloat() * 101),
  numeroB: () => Math.floor(cryptoRandomFloat() * 2),
  F: () => {
    const max = 9007199254740991;
    return Math.floor(cryptoRandomFloat() * (max + 1)) / max;
  },
};

// =====================================================================
// 3.1.2 (b) Función genérica
// =====================================================================

/**
 * Genera un número aleatorio en el intervalo cerrado [min, max].
 *
 * Truco: se escala el intervalo a enteros (multiplicando por 10^decimales),
 * se elige un entero al azar y se vuelve a dividir. Así todos los valores
 * con esos decimales, incluidos min y max, tienen la misma probabilidad.
 *
 * @param {number} [min=0]        Límite inferior (incluido).
 * @param {number} [max=1]        Límite superior (incluido).
 * @param {number} [decimales=0]  Cifras decimales del resultado (0 = entero).
 * @param {string} [modo]         "segura" para usar cryptoRandomFloat().
 * @returns {number} Número (tipo Number) aleatorio.
 * @throws {Error} Si min > max o los decimales no son un entero >= 0.
 */
function generarAleatorio(min = 0, max = 1, decimales = 0, modo = "normal") {
  if (min > max) {
    throw new Error(`El mínimo (${min}) no puede ser mayor que el máximo (${max})`);
  }
  if (!Number.isInteger(decimales) || decimales < 0) {
    throw new Error("Los decimales deben ser un entero mayor o igual que 0");
  }

  const azar = modo === "segura" ? cryptoRandomFloat : Math.random;
  const factor = 10 ** decimales;
  const minEscalado = Math.round(min * factor);
  const maxEscalado = Math.round(max * factor);
  const entero =
    Math.floor(azar() * (maxEscalado - minEscalado + 1)) + minEscalado;

  return Number((entero / factor).toFixed(decimales));
}

// Casos de uso pedidos en el enunciado (se ven en la consola, F12)
console.log("Entero [0, 100]:", generarAleatorio(0, 100));
console.log("Coordenada GPS [0.125, 0.875] de 3 cifras:", generarAleatorio(0.125, 0.875, 3));
console.log(
  "Coordenada GPS [0.125, 0.875] de 3 cifras (Segura):",
  generarAleatorio(0.125, 0.875, 3, "segura")
);
try {
  generarAleatorio(10, 1);
} catch (e) {
  console.error("Error controlado:", e.message);
}
