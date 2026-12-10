# Levanter · Prototipo de web para orientar el branding

**Autor:** Iván Gutiérrez Mateos (2º DAW, IES Kursaal)

Levanter mide lo que no se ve: el aire de las aulas y el agua de las piscinas, con sensores y un panel en tiempo real. Esta página **no es la web final**. Es un prototipo para ver en contexto real las opciones de la propuesta de marca y decidir con qué quedarse.

## Cómo verlo

Abre `index.html` con un servidor local (los `<link>` de las paletas y `app.js` no cargan bien con `file://` en algunos navegadores):

```powershell
python -m http.server 8790 --directory proyecto/levanter
```

y entra en http://localhost:8790.

## Qué se puede comparar

Abajo a la derecha está la **mesa de marca**, que cambia en toda la página:

| Control | Opciones |
|---|---|
| Paleta | A "Estrecho", B "Levante eléctrico", C "Mediterráneo", D "Bahía" (por defecto) |
| Logo | 1 Nube de levante, 2 La señal, 3 Columnas de Hércules, 4 Solo texto (la "v" es una onda), 5 Bahía estilo "salt" (por defecto) |
| Eslogan | Los siete de la propuesta (cinco en español y dos en inglés) |

La elección se guarda en el navegador (`localStorage`), así que se mantiene al recargar.

La sección **Hoja de marca** reúne todo junto: las cuatro paletas con sus códigos, los colores fijos de estado de los sensores, los cinco logos, los eslóganes, las ilustraciones, las tipografías y ejemplos del tono de voz.

## Guiño a Algeciras

El proyecto es un guiño a Algeciras (Cádiz). Las referencias que dieron la dirección visual están en `referencias/`:

- `medusa.png`: dibujo a tinta de una medusa. Se pasó a fondo transparente (`img/medusa.png`) y se usa como **máscara CSS**, así que toma el color de la paleta. Flota en el agua de la bahía y en la hoja de marca.
- `logo-salt.png`: referencia del logo. De ahí sale el concepto 5: "levanter" en minúsculas con una serif suave (Fraunces, ejes SOFT y WONK) y el lema apilado a la derecha en versalitas (MIDE / LO / INVISIBLE, como FEEL / THE / OCEAN). También salen el azul y el turquesa de la paleta D.
- `penon-rinconcillo.webp`: el Peñón al atardecer desde la playa del Rinconcillo. Su silueta se calcó con un script (borde superior de la roca en cada columna de píxeles) y se suavizó a mano; está en `app.js` como `PENON_PATH`. Aparece en la escena de la bahía bajo el eslogan grande (sol detrás de la roca, reflejos y medusa), en la hoja de marca y como horizonte del pie. Los naranjas de la paleta D salen de esta foto. La foto es solo local (está en `.git/info/exclude`) y no se sube a GitHub; la silueta en SVG sí.

## Marca elegida

- **Paleta D "Bahía"**, **logo 5** (estilo salt) y eslogan **"Lo que el levante trae, Levanter lo mide."** El resto de opciones se queda en la web solo para comparar.

## Logos y tarjeta (`marca/`)

| Página | Qué hace |
|---|---|
| `marca/logos.html` | El logo en diez combinaciones de la paleta D (fondo bahía, espuma, noche, sal, atardecer, poniente, bahía sobre noche, positivo y negativo sin fondo, una tinta). Tres formatos: completo, solo palabra y avatar con la medusa. El lema apilado se cambia para cada producto (marca, aire, agua, panel) o se escribe a mano. Cada logo se descarga en **SVG** o **PNG**. |
| `marca/tarjeta.html` | Tarjeta de contacto de 85 × 55 mm, anverso y reverso. Los datos se editan en el formulario y se guardan en el navegador; el **código QR apunta a la web** que pongas. Se descarga en SVG, en PNG a 300 ppp o se imprime / guarda como PDF al tamaño exacto, con sangrado de 3 mm opcional para imprenta. Los valores por defecto están en `DATOS_POR_DEFECTO`, en `marca/tarjeta.js`. |
| `marca/presentacion.html` | Presentación de marca en cinco láminas A4 apaisadas: portada, el logo en todos los colores, un lema por producto con los avatares de la medusa, la tarjeta (anverso y reverso) y la paleta con las tipografías. "Imprimir o PDF" saca una lámina por página. |
| `marca/marca.js` | Código común: colores, combinaciones, lemas, dibujo del logo y exportación. |
| `marca/tarjeta.js` | Dibujo de la tarjeta (anverso, reverso y QR) y sus datos por defecto. Lo usan el editor y la presentación. |

Los SVG llevan **texto real con las fuentes incrustadas** (Fraunces y DM Sans en base64), así que se ven igual en cualquier navegador y el texto se puede editar en Inkscape, Illustrator o Figma (si tienes las fuentes instaladas). Para enviarlos a imprenta lo normal es pasar el texto a curvas en el programa de diseño.

Datos de ejemplo de la tarjeta: `hola@levanter.es` y `https://levanter.es` son inventados; cámbialos por los reales.

## Demo de clase (`demo-clase/`)

Primera versión de la demo, hecha en clase antes de elegir la marca: símbolo de las columnas de Hércules, Inter, tres paletas y el eslogan antiguo. Se guarda tal cual para no perderla; la web buena es la de esta carpeta.

## Archivos

| Archivo | Qué hace |
|---|---|
| `index.html` | Estructura de la página: hero, qué mide, eslogan grande, cómo funciona, para quién, hoja de marca, preguntas y formulario. |
| `paleta1.css` … `paleta4.css` | Cada paleta solo define variables CSS (`--c-principal`, `--c-fondo`, `--bahia-sol`…). Cambiar de paleta es activar un `<link>` y desactivar los otros, como en la demo original. |
| `img/medusa.png` | Medusa con fondo transparente, para la máscara CSS. |
| `referencias/` | Las tres imágenes de referencia originales. |
| `estilos.css` | Todo el diseño, usando solo esas variables. |
| `app.js` | Datos de marca, mesa de marca, panel de sensores simulado, animaciones y validación del formulario. |

## Decisiones de diseño

- **Paleta D y logo 5 por defecto**, porque son la dirección de las referencias. La propuesta inicial recomendaba la A con el panel oscuro de B: en la paleta A el panel ya usa los colores de B.
- **Escena de la bahía con colores planos** (sin degradados): el atardecer de la foto se resume en cielo, sol, roca y mar de un solo color cada uno.
- **Colores de estado fijos** en todas las paletas (correcto `#22C55E`, precaución `#F5B400`, peligro `#EF4444`), para que el color de marca no se confunda con una alerta.
- **Tipografías:** Coolvetica para logo y titulares, Fraunces solo para el logo 5, DM Sans para textos y JetBrains Mono con cifras de ancho fijo para las lecturas del panel (así "7,42 pH" no baila al actualizarse).
- **Coolvetica no se incrusta en la web** porque su licencia gratuita no cubre `@font-face`. Se usa con `local()`: si está instalada en el equipo se ve, y si no, la sustituye DM Sans en negrita (la hoja de marca lo avisa).
- **Tono de voz** aplicado en los avisos: al pulsar "Simular aviso" el pH sube y aparece un mensaje claro y sin alarmismo ("Tu piscina tiene el pH alto…").
- Sistema visual de la skill *landing-page-design*: escala de letra de Tailwind, espaciados fijos, radios anidados, fondos planos, animaciones con curva de muelle y `IntersectionObserver` (nunca el evento `scroll`), y estados de foco, carga y error.

## Pendiente (fuera del prototipo)

- Datos reales del panel (ahora son simulados en `app.js`).
- Páginas legales (aviso legal, privacidad, cookies) y página 404.
- Envío real del formulario (ahora solo valida y no manda nada).
- Logo definitivo en vectorial, cuando se elija concepto.
