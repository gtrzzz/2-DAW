# Actividad 3.2.4: Autoevaluación

Autor: Iván Gutiérrez Mateos

| Pregunta | Respuesta | Por qué |
| --- | --- | --- |
| 1. Relación entre `window` y `document` | **b)** | `window` es el objeto global, la raíz del BOM, y `document` es una de sus propiedades (`window.document`). |
| 2. `location.assign(url)` vs `location.replace(url)` | **b)** | `assign()` añade una entrada al historial y se puede volver con "Atrás". `replace()` sustituye la entrada actual, así que no se puede volver. |
| 3. Ancho útil sin contar las barras del sistema | **c)** | `screen.availWidth` descuenta la barra de tareas. `screen.width` es la resolución completa. |
| 4. Por qué `history` no deja leer las URL visitadas | **b)** | Por privacidad: si lo permitiera, una web podría espiar el historial del usuario en otros sitios. |
