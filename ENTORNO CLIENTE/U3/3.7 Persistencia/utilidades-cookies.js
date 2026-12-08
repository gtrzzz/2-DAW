/*
 * Tarea 3.7 - Actividad 3.7.1: biblioteca de utilidades para cookies
 * Autor: Iván Gutiérrez Mateos
 *
 * Funciones canónicas para crear, leer y borrar cookies con document.cookie.
 */
"use strict";

/**
 * Crea o actualiza una cookie.
 * @param {string} nombre
 * @param {string} valor           Se codifica con encodeURIComponent (espacios, tildes, ;, =...).
 * @param {number} diasExpiracion  Días de vida; se convierte a segundos para max-age.
 * @param {string} [ruta="/"]      Ruta en la que la cookie es visible.
 */
function setCookie(nombre, valor, diasExpiracion, ruta = "/") {
  const segundos = Math.round(diasExpiracion * 24 * 60 * 60);
  document.cookie =
    `${encodeURIComponent(nombre)}=${encodeURIComponent(valor)}; ` +
    `max-age=${segundos}; path=${ruta}; SameSite=Lax`;
}

/**
 * Lee una cookie.
 * document.cookie devuelve TODAS las cookies en una cadena "a=1; b=2; c=3",
 * así que hay que trocearla y buscar la que se llama igual.
 * @param {string} nombre
 * @returns {string|null} Valor decodificado o null si no existe.
 */
function getCookie(nombre) {
  const buscado = encodeURIComponent(nombre) + "=";
  for (const parte of document.cookie.split(";")) {
    const cookie = parte.trim();
    if (cookie.startsWith(buscado)) {
      return decodeURIComponent(cookie.substring(buscado.length));
    }
  }
  return null;
}

/**
 * Borra una cookie dándole max-age=0 (caduca inmediatamente).
 * La ruta tiene que ser la misma con la que se creó.
 * @param {string} nombre
 * @param {string} [ruta="/"]
 */
function deleteCookie(nombre, ruta = "/") {
  document.cookie = `${encodeURIComponent(nombre)}=; max-age=0; path=${ruta}`;
}
