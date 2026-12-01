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

| Página | Hecha por | Plantilla de partida | Otros ejemplos usados | Qué tiene |
| --- | --- | --- | --- | --- |
| `index.html` | Juan Manuel Olmo | **Album** | Features, Badges, Sticky footer | Catálogo de 11 artículos en tarjetas (1, 2 o 3 columnas según la pantalla), sección "¿Por qué comprar en TiendaSur?" |
| `carrito.html` | Iván Gutiérrez | **Pricing** | Breadcrumbs, Dashboard (gráfica), Features, Modals, Badges, Sticky footer | Opciones de envío en tarjetas, tabla del carrito, gráfica de gasto por artículo, ventana para confirmar al quitar un artículo |
| `envio.html` | Iván Gutiérrez | **Checkout** | Breadcrumbs, Jumbotrons, List groups, Dashboard (gráfica), Modals, Cheatsheet (acordeón), Badges, Sticky footer | Formulario de envío y pago con validación, resumen del carrito, gráfica del reparto del total, preguntas frecuentes |
| `factura.html` | Juan Manuel Olmo | **Dashboard** | Pricing, Sticky footer | Menú lateral "Mi cuenta", datos de la factura, tabla con base imponible, IVA y total, gráfica de base e IVA, planes de facturación |

Todas las páginas están enlazadas entre sí (menú de cada plantilla, botones y migas de pan). Al final del pie de cada página se indica quién la ha hecho y en qué ejemplos se basa.

## Estructura de carpetas

```
Trabajo Bootstrap/
├── index.html, carrito.html, envio.html, factura.html
├── assets/        Bootstrap 5.3 (css y js) y color-modes.js, copiados de los ejemplos
├── css/
│   ├── estilos.css        hoja de estilos PROPIA (la usan las cuatro páginas)
│   ├── carrito-envio.css  estilos propios solo de carrito y envío
│   ├── pricing.css        CSS original de la plantilla Pricing
│   ├── checkout.css       CSS original de la plantilla Checkout
│   └── dashboard.css      CSS original de la plantilla Dashboard
├── js/
│   ├── checkout.js        JS original de la plantilla Checkout (validación)
│   ├── grafica-carrito.js datos de la gráfica del carrito (Chart.js)
│   └── grafica-envio.js   datos de la gráfica de envío (Chart.js)
└── img/                   imágenes de los artículos (SVG)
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

Abrir `index.html` en el navegador. Bootstrap está dentro de la carpeta `assets`, así que funciona sin internet, salvo las gráficas: Chart.js se carga desde un CDN (igual que en el ejemplo Dashboard).
