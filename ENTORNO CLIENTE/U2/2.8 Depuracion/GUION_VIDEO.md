# Guion del vídeo · Tarea 2.8 (CE 2.h)

**Máximo 5 minutos**, de un tirón y con tu voz explicando. Graba la pantalla con **Win + Alt + R** (Xbox Game Bar) o con OBS.

**Antes de grabar**
1. Abre `index.html` en Chrome o Edge. Si lo sirves con Live Server o XAMPP, mejor.
2. Pulsa **F12**, pon las DevTools acopladas a la derecha y abre la pestaña **Sources**.
3. Ten `depurador_lab.js` **sin corregir**: las correcciones se hacen en directo.

Resultado esperado:
- **Antes de corregir**: Subtotal `NaN`, Total `NaN €` y "¿Se contaminó window?: **SÍ (Fuga)**".
- **Después de corregir**: Subtotal `150`, Precio con recargo `21.00 €`, Total `255 €` y "¿Se contaminó window?: **NO**".

---

## Fase 1 · Ámbitos y paso a paso (≈ 1:30)

| Haz | Di (más o menos) |
| --- | --- |
| Clic en **"1. Ejecutar y Depurar Algoritmo"**: se para en `debugger;` | "Con las DevTools abiertas, la instrucción `debugger` pausa la ejecución en esta línea." |
| Señala el panel **Scope**, a la derecha | "En Scope veo las variables locales: `unidades` vale `"5"` **entre comillas**, o sea, es un **String**, porque el valor de un input siempre es texto. Y `acumuladoTotal` no aparece en Local, sino en **Global**: al no estar declarada se ha fugado a `window`." |
| En el editor de Sources, cambia la línea a `const unidades = Number(document.getElementById("campoUnidades").value);` | "Lo corrijo envolviéndolo en `Number()`." |
| Añade `"use strict";` en la primera línea y `let` delante de `acumuladoTotal = 0;`. Guarda con **Ctrl+S** y recarga | "Activo el modo estricto, que no deja crear globales sin declarar, y declaro la variable con `let`." |
| Vuelve a ejecutar. **F10** hasta la línea de `calcularRecargo` | "F10, Step Over, avanza línea a línea sin entrar en las funciones." |
| **F11** | "F11, Step Into, entra dentro de `calcularRecargo`. Aquí veo la constante `FACTOR_AJUSTE = 1.05`." |
| **Shift + F11** | "Shift + F11, Step Out, termina la función y vuelve a donde se llamó." |

> 💡 Si añades `"use strict"` **antes** de poner el `let`, al ejecutar saldrá `ReferenceError: acumuladoTotal is not defined`. Enséñalo: demuestra para qué sirve el modo estricto.

## Fase 2 · Watch y breakpoint condicional (≈ 1:30)

| Haz | Di |
| --- | --- |
| En el panel **Watch**, pulsa **+** y escribe `lotes[i]` | "Vigilo la expresión `lotes[i]` mientras recorro el bucle." |
| **F10** dentro del primer `for` hasta que `i` valga **5** | "Con `i = 5`, `lotes[i]` es **undefined**: el array tiene 5 elementos, de 0 a 4. Al sumar undefined la suma se convierte en **NaN**." |
| Cambia `<=` por `<` en el `for`, guarda y recarga | "El fallo es el `<=`: tiene que ser `<`, porque el último índice es `length - 1`." |
| Clic derecho en el número de la línea `contadorAuditoria += 1;` → **Add conditional breakpoint…** → escribe `k === 7420` | "Pongo un breakpoint condicional: solo se para cuando k vale 7420." |
| Ejecuta y, en el `debugger`, pulsa **F8** | "F8, Resume, continúa. El navegador no se congela 10.000 veces: se para **solo** cuando k es 7420." Señala `k: 7420` en Scope. |

## Fase 3 · Breakpoints del DOM (≈ 1:00)

| Haz | Di |
| --- | --- |
| Quita los breakpoints anteriores. Pestaña **Elements** → clic derecho en `<div id="zonaMonitorizada">` → **Break on** → marca **subtree modifications**, **attribute modifications** y **node removal** | "Le digo al navegador que se pare si un script cambia este nodo: sus hijos, sus atributos o si lo elimina." |
| Clic en **"2. Provocar Mutación DOM"** | "Se ha parado justo en `setAttribute("data-estado", ...)`: es la línea que modifica el atributo. Si continúo con F8, se para en el `appendChild`, que añade un hijo." |

## Fase 4 · Event Listener Breakpoints (≈ 0:45)

| Haz | Di |
| --- | --- |
| Quita los breakpoints del DOM. En **Sources**, a la derecha → **Event Listener Breakpoints** → **Mouse** → marca **click** | "Ahora no sé dónde está programado el clic, pero puedo pedir que se pare en cualquier evento click." |
| Pulsa cualquiera de los dos botones de la página | "El depurador se para en la primera línea del manejador: me ha llevado directamente a la función que responde al clic." |

**Cierre (≈ 0:15):** desmarca todo, pulsa F8 y enseña el resultado correcto: 150, 21.00 €, 255 € y "Fuga: NO".

---

## Rúbrica de autoevaluación (rellénala al terminar)

| Bloque | Indicador | Puntos |
| --- | --- | --- |
| **Fase 1** | ▢ Muestra la parada en `debugger` y explica Scope | 2,5 |
| | ▢ Corrige el String con `Number()` | 2,5 |
| | ▢ Soluciona la fuga con `"use strict"` + `let` | 2,5 |
| | ▢ Usa F10, F11 y Shift+F11 | 2,5 |
| | **Subtotal fase 1** | ___ / 10 |
| **Fase 2** | ▢ Sigue `lotes[i]` con Watch hasta ver `undefined` | 2,5 |
| | ▢ Corrige `<=` por `<` (se acaba el NaN) | 2,5 |
| | ▢ Configura el breakpoint condicional `k === 7420` | 2,5 |
| | ▢ Reanuda con F8 y se para solo en ese ciclo | 2,5 |
| | **Subtotal fase 2** | ___ / 10 |
| **Fases 3 y 4** | ▢ Activa las tres opciones de Break on | 2,5 |
| | ▢ Intercepta el cambio del DOM en la línea exacta | 2,5 |
| | ▢ Activa el Event Listener Breakpoint de click | 2,5 |
| | ▢ Explica la parada en el manejador | 2,5 |
| | **Subtotal fases 3 y 4** | ___ / 10 |
| | **Nota final = (S1 + S2 + S3) / 3** | ___ / 10 |
