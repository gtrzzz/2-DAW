/*
 * Tarea 3.7 - Actividad 3.7.2
 * La actividad 3.5.1 (alta de pacientes con <dialog> y Notification API) con persistencia:
 * el usuario elige si las citas se guardan en localStorage o en sessionStorage.
 * Autor: Iván Gutiérrez Mateos
 */
"use strict";

const modal = document.getElementById("modal-paciente");
const formulario = document.getElementById("form-paciente");
const cuerpoTabla = document.querySelector("#tabla-pacientes tbody");
const aviso = document.getElementById("aviso");
const selectorAlmacen = document.getElementById("almacen");

const CLAVE_CITAS = "citas_pacientes";
const CLAVE_PREFERENCIA = "citas_almacen"; // la elección del usuario se recuerda siempre en localStorage

// ---------------------------------------------------------------------
// Persistencia
// ---------------------------------------------------------------------
/** Devuelve el almacén elegido: localStorage o sessionStorage. */
function almacen() {
  return selectorAlmacen.value === "session" ? sessionStorage : localStorage;
}

function leerCitas() {
  try {
    return JSON.parse(almacen().getItem(CLAVE_CITAS)) ?? [];
  } catch {
    return [];
  }
}

function guardarCitas(citas) {
  almacen().setItem(CLAVE_CITAS, JSON.stringify(citas));
}

/** Reconstruye la tabla con las citas guardadas en el almacén elegido. */
function pintarTabla() {
  cuerpoTabla.replaceChildren();
  for (const cita of leerCitas()) agregarFila(cita);
  const nombre = almacen() === localStorage ? "localStorage" : "sessionStorage";
  aviso.textContent = `Mostrando ${leerCitas().length} cita(s) guardadas en ${nombre}.`;
}

// Recuperar la preferencia de almacén al cargar
selectorAlmacen.value = localStorage.getItem(CLAVE_PREFERENCIA) ?? "local";
selectorAlmacen.addEventListener("change", () => {
  localStorage.setItem(CLAVE_PREFERENCIA, selectorAlmacen.value);
  pintarTabla();
});

document.getElementById("btn-borrar").addEventListener("click", () => {
  almacen().removeItem(CLAVE_CITAS);
  pintarTabla();
});

// ---------------------------------------------------------------------
// Modal y alta (igual que en la 3.5.1, guardando además la cita)
// ---------------------------------------------------------------------
document.getElementById("btn-abrir-modal").addEventListener("click", () => {
  modal.showModal();
});

modal.addEventListener("close", () => {
  if (modal.returnValue === "guardar") {
    const datos = new FormData(formulario);
    const citas = leerCitas();
    const paciente = {
      // El ID sigue la numeración de lo ya guardado
      id: citas.reduce((max, c) => Math.max(max, c.id), 0) + 1,
      nombre: datos.get("nombre").trim(),
      especialidad: datos.get("especialidad"),
      fecha: datos.get("fecha"),
    };
    citas.push(paciente);
    guardarCitas(citas);
    agregarFila(paciente);
    notificar(paciente);
  }
  formulario.reset();
});

function agregarFila(p) {
  const fila = cuerpoTabla.insertRow();
  for (const valor of [p.id, p.nombre, p.especialidad, formatearFecha(p.fecha)]) {
    fila.insertCell().textContent = valor;
  }
}

function formatearFecha(iso) {
  const [anio, mes, dia] = iso.split("-");
  return `${dia}/${mes}/${anio}`;
}

async function notificar(p) {
  const mensaje = `${p.nombre} · ${p.especialidad} · ${formatearFecha(p.fecha)}`;
  if (!("Notification" in window)) {
    aviso.textContent = `Cita guardada: ${mensaje}`;
    return;
  }
  let permiso = Notification.permission;
  if (permiso === "default") permiso = await Notification.requestPermission();
  if (permiso === "granted") {
    new Notification("Cita guardada", { body: mensaje });
    aviso.textContent = `🔔 Cita guardada y notificada: ${mensaje}`;
  } else {
    aviso.textContent = `Cita guardada (notificaciones bloqueadas): ${mensaje}`;
  }
}

// Al cargar la página se recuperan las citas guardadas
pintarTabla();
