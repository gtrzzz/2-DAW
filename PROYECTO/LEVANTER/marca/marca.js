/*
 * Levanter · Código común de marca (logos y tarjeta)
 * Autor: Iván Gutiérrez Mateos
 *
 * - Colores de la paleta D "Bahía" y combinaciones de logo.
 * - crearLogo(): dibuja el logo 5 ("levanter" + lema apilado) como SVG.
 * - Exportación: SVG autónomo (fuentes incrustadas en base64) y PNG.
 *
 * Los logos usan texto real con Fraunces. Para que el SVG descargado se vea
 * igual en cualquier navegador, las fuentes se incrustan dentro del archivo.
 */
'use strict';

const NS = 'http://www.w3.org/2000/svg';

/* ---------------- Paleta D "Bahía" ---------------- */
const COLORES = {
    bahia: '#566F90',      // Azul bahía
    sal: '#A8E2E4',        // Turquesa sal
    espuma: '#F6F3EE',     // Espuma cálida
    oro: '#F4C27A',        // Oro de poniente
    atardecer: '#E8673A',  // Naranja atardecer
    noche: '#1F2D45',      // Azul noche
    marBahia: '#4D6584',   // Mar de la bahía (un poco más oscuro que el azul bahía)
    suave: '#56657C'       // Texto secundario
};

/*
 * Combinaciones de color del logo: fondo, palabra y lema.
 * fondo: null → logo sin fondo (transparente).
 * vistaOscura: en la página se enseña sobre oscuro para que se vea.
 */
const COMBINACIONES = [
    { id: 'bahia', nombre: 'Bahía (principal)', fondo: COLORES.bahia, palabra: COLORES.sal, lema: COLORES.sal },
    { id: 'espuma', nombre: 'Espuma', fondo: COLORES.espuma, palabra: COLORES.noche, lema: COLORES.bahia },
    { id: 'noche', nombre: 'Noche', fondo: COLORES.noche, palabra: COLORES.espuma, lema: COLORES.sal },
    { id: 'sal', nombre: 'Sal', fondo: COLORES.sal, palabra: COLORES.noche, lema: COLORES.bahia },
    { id: 'atardecer', nombre: 'Atardecer', fondo: COLORES.atardecer, palabra: COLORES.espuma, lema: COLORES.noche },
    { id: 'poniente', nombre: 'Poniente', fondo: COLORES.oro, palabra: COLORES.noche, lema: COLORES.noche },
    { id: 'bahia-noche', nombre: 'Bahía sobre noche', fondo: COLORES.noche, palabra: COLORES.sal, lema: COLORES.atardecer },
    { id: 'positivo', nombre: 'Positivo, sin fondo', fondo: null, palabra: COLORES.noche, lema: COLORES.bahia },
    { id: 'negativo', nombre: 'Negativo, sin fondo', fondo: null, palabra: COLORES.espuma, lema: COLORES.sal, vistaOscura: true },
    { id: 'tinta', nombre: 'Una tinta (negro)', fondo: null, palabra: '#000000', lema: '#000000' }
];

/* Lemas apilados: el de marca y uno por producto (se pueden editar en la página) */
const LEMAS = [
    { id: 'marca', nombre: 'Marca', lineas: ['Mide', 'lo', 'invisible'] },
    { id: 'aire', nombre: 'Producto aire', lineas: ['El aire', 'de tu', 'aula'] },
    { id: 'agua', nombre: 'Producto agua', lineas: ['El agua', 'de tu', 'piscina'] },
    { id: 'panel', nombre: 'Panel web', lineas: ['Tus', 'datos', 'en vivo'] }
];

const ESLOGAN = 'Lo que el levante trae, Levanter lo mide.';

/* Estilos de texto del logo (los mismos en la página y en el archivo exportado) */
const ESTILO_LOGO = `
.lv-palabra { font-family: Fraunces, Georgia, serif; font-weight: 400;
  font-variation-settings: "SOFT" 100, "WONK" 1, "opsz" 144; letter-spacing: -0.04em; }
.lv-lema { font-family: Fraunces, Georgia, serif; font-weight: 300;
  font-variation-settings: "SOFT" 0, "WONK" 0, "opsz" 9; letter-spacing: 0.06em; }
.lv-nombre { font-family: Fraunces, Georgia, serif; font-weight: 450;
  font-variation-settings: "SOFT" 100, "WONK" 0, "opsz" 72; letter-spacing: -0.01em; }
.lv-texto { font-family: "DM Sans", system-ui, sans-serif; }
`;

/* Silueta del Peñón desde el Rinconcillo (la misma que en la web), viewBox 1000 × 167 */
const PENON_PATH = 'M0 167 L0 160 L30 155 L40 140 L52 130 L62 121 L72 98 L84 80 L100 70 L125 66 ' +
    'L145 68 L165 77 L190 83 L208 93 L230 89 L255 81 L300 81 L350 80 L385 76 L415 76 L440 86 ' +
    'L465 89 L500 79 L530 73 L550 71 L575 73 L615 76 L640 77 L665 92 L700 110 L730 130 L760 138 ' +
    'L790 143 L840 148 L900 150 L960 154 L1000 157 L1000 167 Z';

/** Escapa texto para meterlo dentro del SVG. */
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

let contadorIds = 0;

/**
 * Crea el grupo del logo (palabra + lema) en unidades de usuario.
 * La palabra va a tamaño `t` y el lema apilado a la derecha, con su última
 * línea alineada con la línea base de "levanter" (como FEEL / THE / OCEAN).
 * Las coordenadas x del lema se ajustan en encajarLema() cuando ya se puede medir.
 */
function grupoLogo({ t = 100, palabra, lema, lineas, conLema = true }) {
    const tl = t * 0.17;          // tamaño del lema
    const interlinea = t * 0.21;  // distancia entre líneas del lema
    const y0 = -interlinea * (lineas.length - 1);
    const lemaSVG = conLema ? `<text class="lv-lema" font-size="${tl}" fill="${lema}">${
        lineas.map((l, i) => `<tspan x="0" y="${y0 + i * interlinea}">${esc(l.toUpperCase())}</tspan>`).join('')
    }</text>` : '';
    return `<g class="lv-contenido">
        <text class="lv-palabra" x="0" y="0" font-size="${t}" fill="${palabra}">levanter</text>
        ${lemaSVG}
    </g>`;
}

/** Coloca el lema a la derecha de la palabra, ya medida con la fuente cargada. */
function encajarLema(svg, t = 100) {
    const palabra = svg.querySelector('.lv-palabra');
    const ancho = palabra.getBBox().width;
    svg.querySelectorAll('.lv-lema tspan').forEach(ts => ts.setAttribute('x', ancho + t * 0.14));
}

/**
 * Crea un logo dentro de `contenedor` y lo encuadra.
 * formato: 'completo' (palabra + lema), 'palabra' (solo levanter) o 'avatar' (medusa, cuadrado).
 * Devuelve el elemento <svg>.
 */
function crearLogo(contenedor, { combinacion, lineas, formato = 'completo' }) {
    const c = combinacion;
    const id = 'lv' + (++contadorIds);
    let interior;
    if (formato === 'avatar') {
        // Avatar cuadrado con la medusa (para redes, app y favicon)
        const alto = 380, ancho = alto * 328 / 577;
        interior = `
            ${c.fondo ? `<rect width="512" height="512" fill="${c.fondo}"/>` : ''}
            <mask id="${id}" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="0" y="0" width="512" height="512">
                <image href="${RUTA_MEDUSA}" x="${(512 - ancho) / 2}" y="${(512 - alto) / 2}" width="${ancho}" height="${alto}"/>
            </mask>
            <rect width="512" height="512" fill="${c.palabra}" mask="url(#${id})"/>`;
        contenedor.innerHTML = `<svg xmlns="${NS}" viewBox="0 0 512 512" role="img" aria-label="Avatar de Levanter: medusa">
            <style>${ESTILO_LOGO}</style>${interior}</svg>`;
        return contenedor.firstElementChild;
    }
    contenedor.innerHTML = `<svg xmlns="${NS}" role="img" aria-label="levanter${formato === 'completo' ? ', ' + esc(lineas.join(' ')) : ''}">
        <style>${ESTILO_LOGO}</style>
        <rect class="lv-fondo" fill="${c.fondo || 'none'}"/>
        ${grupoLogo({ palabra: c.palabra, lema: c.lema, lineas, conLema: formato === 'completo' })}
    </svg>`;
    const svg = contenedor.firstElementChild;
    encuadrar(svg, !!c.fondo);
    return svg;
}

/** Ajusta el viewBox al contenido: con fondo deja aire alrededor; sin fondo, casi nada. */
function encuadrar(svg, conFondo) {
    encajarLema(svg);
    const b = svg.querySelector('.lv-contenido').getBBox();
    const margen = conFondo ? b.height * 0.75 : b.height * 0.08;
    const vb = [b.x - margen, b.y - margen, b.width + margen * 2, b.height + margen * 2].map(n => +n.toFixed(2));
    svg.setAttribute('viewBox', vb.join(' '));
    const fondo = svg.querySelector('.lv-fondo');
    ['x', 'y', 'width', 'height'].forEach((k, i) => fondo.setAttribute(k, vb[i]));
}

/* ---------------- Exportación ---------------- */

// Ruta de la medusa (relativa a las páginas de /marca)
const RUTA_MEDUSA = '../img/medusa.png';

// Misma petición de fuentes que hacen las páginas
const CSS_FUENTES = 'https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600' +
    '&family=Fraunces:opsz,wght,SOFT,WONK@9..144,300..600,0..100,0..1&display=block';

const aBase64 = blob => new Promise(res => {
    const r = new FileReader();
    r.onload = () => res(r.result);
    r.readAsDataURL(blob);
});

let promesaFuentes = null;
/**
 * Descarga el CSS de Google Fonts y convierte el subconjunto "latin" de cada
 * fuente en @font-face con la fuente dentro (data URI). Se hace una sola vez.
 */
function fuentesIncrustadas() {
    if (!promesaFuentes) {
        promesaFuentes = (async () => {
            const css = await (await fetch(CSS_FUENTES)).text();
            const bloques = [...css.matchAll(/\/\*\s*([\w-]+)\s*\*\/\s*(@font-face\s*{[^}]*})/g)]
                .filter(m => m[1] === 'latin')
                .map(m => m[2]);
            const salida = [];
            for (const b of bloques) {
                const url = b.match(/url\(([^)]+)\)/)[1];
                const datos = await aBase64(await (await fetch(url)).blob());
                salida.push(b.replace(url, datos));
            }
            return salida.join('\n');
        })().catch(e => { promesaFuentes = null; throw e; });
    }
    return promesaFuentes;
}

/** Devuelve el SVG como texto autónomo: fuentes e imágenes metidas dentro. */
async function svgAutonomo(svg, { anchoPx, altoPx } = {}) {
    const copia = svg.cloneNode(true);
    copia.querySelector('style').textContent = (await fuentesIncrustadas()) + ESTILO_LOGO;
    for (const img of copia.querySelectorAll('image')) {
        const href = img.getAttribute('href');
        if (!href.startsWith('data:')) img.setAttribute('href', await aBase64(await (await fetch(href)).blob()));
    }
    if (anchoPx) { copia.setAttribute('width', anchoPx); copia.setAttribute('height', altoPx); }
    return '<?xml version="1.0" encoding="UTF-8"?>\n' + new XMLSerializer().serializeToString(copia);
}

/** Convierte el SVG autónomo en PNG del tamaño pedido. */
async function aPNG(svg, anchoPx) {
    const vb = svg.viewBox.baseVal;
    const altoPx = Math.round(anchoPx * vb.height / vb.width);
    const texto = await svgAutonomo(svg, { anchoPx, altoPx });
    const url = URL.createObjectURL(new Blob([texto], { type: 'image/svg+xml' }));
    try {
        const img = new Image();
        img.src = url;
        await img.decode();
        await new Promise(r => setTimeout(r, 200)); // da tiempo a las fuentes incrustadas
        const lienzo = document.createElement('canvas');
        lienzo.width = anchoPx;
        lienzo.height = altoPx;
        lienzo.getContext('2d').drawImage(img, 0, 0, anchoPx, altoPx);
        return await new Promise(res => lienzo.toBlob(res, 'image/png'));
    } finally {
        URL.revokeObjectURL(url);
    }
}

/** Descarga un Blob o un texto con el nombre indicado. */
function descargar(nombre, contenido, tipo = 'image/svg+xml') {
    const blob = contenido instanceof Blob ? contenido : new Blob([contenido], { type: tipo });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = nombre;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

/** Espera a que estén cargadas las fuentes de la página antes de medir texto. */
async function fuentesListas() {
    await Promise.all([
        document.fonts.load('400 100px Fraunces'),
        document.fonts.load('300 20px Fraunces'),
        document.fonts.load('400 16px "DM Sans"')
    ]);
    await document.fonts.ready;
}
