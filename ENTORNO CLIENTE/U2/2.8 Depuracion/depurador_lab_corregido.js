// Tarea 2.8 - Versión CORREGIDA de depurador_lab.js (lo que queda tras el vídeo)
// Autor: Iván Gutiérrez Mateos
"use strict"; // Corrección 2: el modo estricto prohíbe crear variables globales sin declarar

function calcularRecargo(base) {
  const FACTOR_AJUSTE = 1.05;
  return base * FACTOR_AJUSTE;
}

function procesarLote() {
  // Corrección 1: el valor de un <input> siempre es String; se convierte con Number()
  const unidades = Number(document.getElementById("campoUnidades").value);
  const precioBase = Number(document.getElementById("campoPrecio").value);
  const visor = document.getElementById("pantallaSalida");

  // Corrección 2: variable local declarada con let (ya no se fuga a window)
  let acumuladoTotal = 0;

  debugger;

  const precioConRecargo = calcularRecargo(precioBase);

  const lotes = [10, 20, 30, 40, 50];
  let sumaLotes = 0;
  // Corrección 3: < en lugar de <= (el último índice válido es lotes.length - 1)
  for (let i = 0; i < lotes.length; i++) {
    sumaLotes += lotes[i];
  }

  let contadorAuditoria = 0;
  for (let k = 0; k < 10000; k++) {
    contadorAuditoria += 1; // breakpoint condicional: k === 7420
  }

  acumuladoTotal = (precioConRecargo * unidades) + sumaLotes;

  visor.innerHTML = `
    Subtotal lotes: ${sumaLotes}<br>
    Precio con recargo (unitario): ${precioConRecargo.toFixed(2)} €<br>
    Total final computado: ${acumuladoTotal} €<br>
    Auditoría masiva completada: ${contadorAuditoria} ciclos<br>
    ¿Se contaminó window?: ${typeof window.acumuladoTotal !== "undefined" ? "SÍ (Fuga)" : "NO"}
  `;
}

function alterarEstructuraDOM() {
  const contenedor = document.getElementById("zonaMonitorizada");
  const nodo = document.getElementById("nodoObjetivo");

  contenedor.setAttribute("data-estado", "actualizado"); // dispara "Attribute modifications"

  const nuevoElemento = document.createElement("p");
  nuevoElemento.textContent = `Elemento inyectado a las ${new Date().toLocaleTimeString()}`;
  nuevoElemento.style.color = "#38bdf8";
  contenedor.appendChild(nuevoElemento); // dispara "Subtree modifications"

  if (nodo) {
    nodo.remove(); // dispara "Node removal" (en el propio nodo)
  }
}

document.getElementById("btnEjecutar").addEventListener("click", procesarLote);
document.getElementById("btnModificarDOM").addEventListener("click", alterarEstructuraDOM);
