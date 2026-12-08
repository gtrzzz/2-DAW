# Entorno cliente · Unidad 3: objetos predefinidos, BOM y persistencia

Autor: Iván Gutiérrez Mateos

Cada tarea tiene su código, sus capturas (`capturas/`) y el PDF que se entrega en Moodle.

| Tarea | Dónde está | Qué hay |
| --- | --- | --- |
| 3.1 Objetos predefinidos | `3.1 Objetos predefinidos/` | Rangos de Math.random(), crypto, `generarAleatorio()`, validador de IVA y matrículas DGT/UUID |
| 3.1.1 Objeto global Temporal | `ej3-1-1.html`, `ej3-1-1.js` | Plazos de matrícula con PlainDate, add(), until() y withTimeZone() |
| 3.2 BOM | `3.2 BOM/` | Auditar el entorno, analizador de URL, monitor online/offline, autoevaluación y enrutador SPA con la History API |
| 3.3 Ventanas | `ej3-3.*`, `ej3-3-3.*`, `principal.html`, `auxiliar.html` | classList, scroll suave, estado de error y modo oscuro, y control de ventanas emergentes |
| 3.4 Generación dinámica | `3.4 Generacion dinamica/` | createElement, append, prepend, replaceChildren y textContent vs innerHTML |
| 3.5 Interacción con el usuario | `3.5 Interaccion con el usuario/` | Alta de pacientes con `<dialog>` y la Notification API |
| 3.7 Persistencia | `3.7 Persistencia/` | Biblioteca de cookies, localStorage y sessionStorage, carrito multipestaña, banner RGPD y matrícula multipaso |

Los PDF de 3.1.1 y 3.3 están en `entregas/`.

## Cómo probarlo

Algunas actividades (cookies, `crypto.randomUUID()`, notificaciones) necesitan abrirse por `http://localhost`, no con doble clic. Usa la extensión Live Server de VS Code o copia la carpeta a `C:\xampp\htdocs`.

- **3.2.5 (SPA):** cambia la URL a `/inicio`, `/modulos`... Son rutas virtuales: si recargas con F5 en una de ellas, el servidor no la encuentra. Vuelve a abrir `spa.html`.
- **3.3.4 (ventanas):** permite las ventanas emergentes si el navegador las bloquea.
- **3.7.4 (carrito):** ábrelo en dos pestañas a la vez para ver la sincronización.
