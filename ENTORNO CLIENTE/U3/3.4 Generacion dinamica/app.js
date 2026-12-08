/*
 * Tarea 3.4 - Generación dinámica de textos y marcado en el documento
 * Autor: Iván Gutiérrez Mateos
 */
"use strict";

// =====================================================================
// 3.4.1 - Lista creada solo con createElement, createTextNode y appendChild
// =====================================================================
document.getElementById("btnGenerarLista").addEventListener("click", () => {
  const contenedor = document.getElementById("contenedorLista");
  const modulos = ["DWEC", "DWES", "DIW"];

  const ul = document.createElement("ul"); // 1. crear el nodo <ul>
  for (const modulo of modulos) {
    const li = document.createElement("li"); // 2. crear cada <li>
    const texto = document.createTextNode(modulo); // 3. crear su nodo de texto
    li.appendChild(texto); // 4. meter el texto en el <li>
    ul.appendChild(li); // 5. meter el <li> en el <ul>
  }

  // Se vacía antes para que pulsar varias veces no duplique la lista
  while (contenedor.firstChild) {
    contenedor.removeChild(contenedor.firstChild);
  }
  contenedor.appendChild(ul); // 6. insertar la lista en el documento
});

// =====================================================================
// 3.4.2 - Añadir al final / al principio y reiniciar la lista
// =====================================================================
const lista = document.getElementById("listaTareas");
const campoTarea = document.getElementById("textoTarea");

/**
 * Crea un <li> con el texto del campo. Si el campo está vacío devuelve null
 * para que no se añada nada.
 */
function crearTarea() {
  const texto = campoTarea.value.trim();
  if (texto === "") return null;
  const li = document.createElement("li");
  li.textContent = texto;
  campoTarea.value = "";
  campoTarea.focus();
  return li;
}

document.getElementById("btnFinal").addEventListener("click", () => {
  const li = crearTarea();
  if (li) lista.append(li); // al final de la lista
});

document.getElementById("btnPrincipio").addEventListener("click", () => {
  const li = crearTarea();
  if (li) lista.prepend(li); // antes del primer elemento
});

document.getElementById("btnReiniciar").addEventListener("click", () => {
  const li = document.createElement("li");
  li.textContent = "Lista reiniciada";
  lista.replaceChildren(li); // borra todo y deja solo este <li>, en un paso
});

// =====================================================================
// 3.4.3 - Diferencia entre textContent (seguro) e innerHTML (interpreta etiquetas)
// =====================================================================
const destino = document.getElementById("destino");
const explicacion = document.getElementById("explicacion");
const campoInsertar = document.getElementById("textoInsertar");

document.getElementById("btnSeguro").addEventListener("click", () => {
  destino.textContent = campoInsertar.value;
  explicacion.textContent =
    "textContent: las etiquetas se muestran como texto literal y no se interpretan. " +
    "Es la opción segura para mostrar lo que escribe un usuario.";
});

document.getElementById("btnHtml").addEventListener("click", () => {
  destino.innerHTML = campoInsertar.value;
  explicacion.textContent =
    "innerHTML: el navegador interpreta las etiquetas (negrita y color rojo). " +
    "Con datos del usuario es peligroso, porque permitiría inyectar código (XSS).";
});
