/*
 * Tarea 3.5 - Actividad 3.5.1
 * Alta de pacientes en una tabla usando <dialog> modal y la Notification API.
 * Autor: Iván Gutiérrez Mateos
 */
"use strict";

const modal = document.getElementById("modal-paciente");
const formulario = document.getElementById("form-paciente");
const cuerpoTabla = document.querySelector("#tabla-pacientes tbody");
const aviso = document.getElementById("aviso");
let siguienteId = 1;

// ---------------------------------------------------------------------
// Apertura del modal: showModal() bloquea la interacción con el fondo
// (a diferencia de show(), que lo deja usable)
// ---------------------------------------------------------------------
document.getElementById("btn-abrir-modal").addEventListener("click", () => {
  modal.showModal();
});

// ---------------------------------------------------------------------
// Al cerrarse el diálogo, returnValue dice qué botón se pulsó
// ---------------------------------------------------------------------
modal.addEventListener("close", () => {
  if (modal.returnValue === "guardar") {
    const datos = new FormData(formulario);
    const paciente = {
      id: siguienteId++,
      nombre: datos.get("nombre").trim(),
      especialidad: datos.get("especialidad"),
      fecha: datos.get("fecha"),
    };
    agregarFila(paciente);
    notificar(paciente);
  }
  formulario.reset(); // limpiar el formulario para la próxima cita
});

/** Inserta una fila en la tabla con los datos del paciente. */
function agregarFila(p) {
  const fila = cuerpoTabla.insertRow();
  // textContent (no innerHTML) para que un nombre con etiquetas no se interprete
  for (const valor of [p.id, p.nombre, p.especialidad, formatearFecha(p.fecha)]) {
    fila.insertCell().textContent = valor;
  }
}

/** Convierte "2026-12-15" en "15/12/2026". */
function formatearFecha(iso) {
  const [anio, mes, dia] = iso.split("-");
  return `${dia}/${mes}/${anio}`;
}

// ---------------------------------------------------------------------
// Notification API: aviso del sistema operativo cuando se guarda la cita
// ---------------------------------------------------------------------
async function notificar(p) {
  const mensaje = `${p.nombre} · ${p.especialidad} · ${formatearFecha(p.fecha)}`;

  if (!("Notification" in window)) {
    aviso.textContent = `Cita guardada (este navegador no admite notificaciones): ${mensaje}`;
    return;
  }

  // El permiso se pide solo la primera vez
  let permiso = Notification.permission;
  if (permiso === "default") {
    permiso = await Notification.requestPermission();
  }

  if (permiso === "granted") {
    new Notification("Cita guardada", { body: mensaje });
    aviso.textContent = `🔔 Notificación enviada: ${mensaje}`;
  } else {
    aviso.textContent = `Cita guardada (notificaciones bloqueadas): ${mensaje}`;
  }
}
