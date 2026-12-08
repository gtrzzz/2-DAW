/*
 * Tarea 3.1.1 - Actividad Práctica 3.1.8:
 * "Gestor de Plazos de Matrícula y Convocatorias con Temporal"
 * Autor: Iván Gutiérrez Mateos
 *
 * Se ejecuta desde ej3-1-1.html. Los resultados se ven en la consola (F12)
 * y también en la página.
 */
"use strict";

// Muestra una línea en la consola y en el panel de la página
function mostrar(texto) {
  console.log(texto);
  const salida = document.getElementById("salida");
  if (salida) salida.textContent += texto + "\n";
}

// ---------------------------------------------------------------------
// 1. Definición de fechas base mediante Temporal.PlainDate
// ---------------------------------------------------------------------
const fechaPublicacionNotas = Temporal.PlainDate.from("2027-06-15"); // El formato de la fecha es YYYY-MM-DD
mostrar(`Publicación provisional de notas: ${fechaPublicacionNotas}`);

// ---------------------------------------------------------------------
// 2. Cálculo de plazos legales (inmutabilidad) sumando con add()
// ---------------------------------------------------------------------
// Alegaciones: 3 días hábiles (se toman como 3 días naturales)
const finAlegaciones = fechaPublicacionNotas.add({ days: 3 }); // add() devuelve una fecha NUEVA
mostrar(`Fin del periodo de alegaciones: ${finAlegaciones}`);

// Resolución definitiva: 2 semanas después del FIN de las alegaciones (no de la publicación)
const resolucionDefinitiva = finAlegaciones.add({ weeks: 2 });
mostrar(`Resolución definitiva: ${resolucionDefinitiva}`);

// La fecha original no ha cambiado tras las sumas: Temporal es inmutable
mostrar(
  `¿La fecha original sigue siendo 2027-06-15?: ${fechaPublicacionNotas.toString() === "2027-06-15"}`
);

// ---------------------------------------------------------------------
// 3. Auditoría de cuenta atrás
// ---------------------------------------------------------------------
// Temporal.Now.plainDateISO() (con "p" minúscula) devuelve la fecha de hoy
const fechaActual = Temporal.Now.plainDateISO();

// Las alegaciones empiezan el día de la publicación de las notas.
// until() se llama desde la fecha de HOY hacia la fecha futura, y
// largestUnit: "months" hace que el resultado venga en meses y días.
const tiempoRestante = fechaActual.until(fechaPublicacionNotas, { largestUnit: "months" });
mostrar(
  `Hoy es ${fechaActual}. Faltan ${tiempoRestante.months} meses y ${tiempoRestante.days} días ` +
    `para el inicio de las alegaciones (${tiempoRestante.toString()})`
);

// ---------------------------------------------------------------------
// 4. Sincronización de apertura de sede internacional
// ---------------------------------------------------------------------
// La plataforma abre a las 09:00:00 hora de Madrid el día de la publicación de las notas
const aperturaMadrid = fechaPublicacionNotas.toZonedDateTime({
  timeZone: "Europe/Madrid",
  plainTime: Temporal.PlainTime.from("09:00:00"),
});

// withTimeZone() representa EL MISMO instante en otra zona horaria
const aperturaTokio = aperturaMadrid.withTimeZone("Asia/Tokyo");

mostrar(`Apertura en Madrid: ${aperturaMadrid.toPlainDateTime()} (${aperturaMadrid.timeZoneId})`);
mostrar(`Mismo instante en Tokio: ${aperturaTokio.toPlainDateTime()} (${aperturaTokio.timeZoneId})`);
mostrar(`¿Es el mismo instante?: ${aperturaMadrid.equals(aperturaTokio.withTimeZone("Europe/Madrid"))}`);
