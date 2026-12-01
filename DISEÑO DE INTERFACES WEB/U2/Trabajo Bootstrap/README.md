# Trabajo de Bootstrap: web de compras de artículos

Diseño de Interfaces Web, 2º DAW.

**Autores:** Iván Gutiérrez y Juan Manuel Olmo

**Proyecto asignado:** 3. Web de compras de artículos, con carrito, facturas y detalles de envío.

"TiendaSur" es una tienda online hecha a partir de **cuatro plantillas** de los
[ejemplos de Bootstrap 5.3](https://getbootstrap.com/docs/5.3/examples/). De cada
plantilla se ha mantenido casi todo el código original (estructura, componentes,
iconos SVG, selector de modo claro/oscuro, CSS y JS propios de la plantilla) y se
ha cambiado el contenido. Encima va una hoja de estilos propia, `css/estilos.css`.

## Páginas y plantilla de cada una

| Página | Plantilla de partida | Qué tiene |
| --- | --- | --- |
| `index.html` | **Album** | Catálogo: 9 artículos en tarjetas (rejilla de 1, 2 o 3 columnas según la pantalla), menú desplegable con enlaces a las demás páginas |
| `carrito.html` | **Pricing** | Las tarjetas de precios son ahora las opciones de envío. La tabla "Compare plans" es la tabla del carrito con subtotal y total |
| `envio.html` | **Checkout** | Formulario de dirección de envío, método de envío y pago, con validación (`checkout.js`). A la derecha, el resumen del carrito |
| `factura.html` | **Dashboard** | Menú lateral de "Mi cuenta", datos de vendedor/cliente/envío (en lugar de la gráfica) y tabla con las líneas de la factura, base imponible, IVA y total. Botón para imprimir |

Todas las páginas están enlazadas entre sí (menú de cada plantilla, botones y migas de pan).

## Estructura de carpetas

```
Trabajo Bootstrap/
├── index.html, carrito.html, envio.html, factura.html
├── assets/        Bootstrap 5.3 (css y js) y color-modes.js, copiados de los ejemplos
├── css/
│   ├── estilos.css    hoja de estilos PROPIA
│   ├── pricing.css    CSS original de la plantilla Pricing
│   ├── checkout.css   CSS original de la plantilla Checkout
│   └── dashboard.css  CSS original de la plantilla Dashboard
├── js/checkout.js     JS original de la plantilla Checkout (validación)
└── img/               imágenes de los artículos (SVG)
```

## Contenidos del tema en `css/estilos.css`

- **Selectores:** universal, de etiqueta, de clase, de id (`#pagina-catalogo`), descendiente, hijo (`>`), hermano adyacente (`+`), de atributo (`[aria-current="page"]`, `[href^="https"]`, `[required]`), pseudo-clases (`:root`, `:hover`, `:focus`, `:checked`, `:nth-child`, `:has`) y pseudo-elementos (`::before`, `::after`).
- **Texto:** `font-family`, `font-size`, `font-weight`, `line-height`, `letter-spacing`, `text-transform`, `text-align`, `text-shadow`, `white-space`.
- **Imágenes:** `object-fit`, `object-position`, `aspect-ratio`, `border-radius`, `filter`, `transform` y transiciones al pasar el ratón.
- **Tablas:** `border-collapse`, `caption-side`, `vertical-align`, filas alternas con `:nth-child(even)`, columnas numéricas alineadas a la derecha, fila de total.
- **Contenedores:** modelo de caja (`padding`, `margin`, `border`, `box-sizing`), `border-radius`, `box-shadow`, `position: sticky`, `max-width` en `ch`, `overflow`.
- **Colores:** variables CSS, hexadecimal, `rgb()`, `rgba()`, `hsl()` y degradados.
- **Media queries:** para móvil y para imprimir la factura.

## Cómo verlo

Abrir `index.html` en el navegador. No hace falta internet: Bootstrap está dentro de la carpeta `assets`.
