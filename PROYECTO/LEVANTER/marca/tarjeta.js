/*
 * Levanter · Dibujo de la tarjeta de contacto (anverso y reverso)
 * Autor: Iván Gutiérrez Mateos
 *
 * Lo usan tarjeta.html (editor) y presentacion.html (hoja de marca).
 * Necesita marca.js y la librería qrcode-generator.
 */
'use strict';

/* ====== EDITA AQUÍ LOS DATOS POR DEFECTO ====== */
const DATOS_POR_DEFECTO = {
    nombre: 'Iván Gutiérrez Mateos',
    cargo: 'Fundador',
    telefono: '',
    correo: 'hola@levanter.es',        // ejemplo: cámbialo por el correo real
    web: 'https://levanter.es',        // ejemplo: cámbialo cuando tengas la web
    ubicacion: 'Algeciras, Cádiz',
    eslogan: ESLOGAN,
    sangrado: false
};
/* ============================================== */

const CLAVE_TARJETA = 'levanter-tarjeta';

/** Datos guardados por el editor, o los de por defecto. */
function cargarDatosTarjeta() {
    try { return { ...DATOS_POR_DEFECTO, ...JSON.parse(localStorage.getItem(CLAVE_TARJETA) || '{}') }; }
    catch (e) { return { ...DATOS_POR_DEFECTO }; }
}

// La web se enseña sin "https://" ni barra final
const webVisible = url => url.replace(/^https?:\/\//, '').replace(/\/$/, '');

/** Código QR como un único path SVG (cada módulo oscuro es un cuadrado). */
function qrPath(texto, lado) {
    const qr = qrcode(0, 'M');
    qr.addData(texto || ' ');
    qr.make();
    const n = qr.getModuleCount();
    const m = lado / n;
    let d = '';
    for (let f = 0; f < n; f++) for (let c = 0; c < n; c++) {
        if (qr.isDark(f, c)) d += `M${(c * m).toFixed(3)} ${(f * m).toFixed(3)}h${m.toFixed(3)}v${m.toFixed(3)}h${(-m).toFixed(3)}z`;
    }
    return d;
}

/** viewBox en milímetros; con sangrado se amplía 3 mm por cada lado. */
const marco = s => `${-s} ${-s} ${85 + 2 * s} ${55 + 2 * s}`;

/* ---------- Anverso: logo sobre azul bahía, con el Peñón y el sol al fondo ---------- */
function anverso(d) {
    const s = d.sangrado ? 3 : 0;
    const k = (85 + 2 * s) / 1000;              // escala de la silueta (ancho completo)
    const baseY = 55 + s - 167 * k;             // la roca apoyada en el borde inferior
    return `<svg xmlns="${NS}" viewBox="${marco(s)}" width="${85 + 2 * s}mm" height="${55 + 2 * s}mm" role="img" aria-label="Anverso de la tarjeta de Levanter">
        <style>${ESTILO_LOGO}</style>
        <rect x="${-s}" y="${-s}" width="${85 + 2 * s}" height="${55 + 2 * s}" fill="${COLORES.bahia}"/>
        <circle cx="${-s + 520 * k}" cy="${baseY + 70 * k}" r="3.4" fill="${COLORES.atardecer}"/>
        <path d="${PENON_PATH}" transform="translate(${-s} ${baseY}) scale(${k})" fill="${COLORES.marBahia}"/>
        <g class="js-centrar">${grupoLogo({ t: 13, palabra: COLORES.sal, lema: COLORES.sal, lineas: LEMAS[0].lineas })}</g>
    </svg>`;
}

/* ---------- Reverso: datos a la izquierda, QR a la derecha ---------- */
function reverso(d) {
    const s = d.sangrado ? 3 : 0;
    const lineas = [d.telefono, d.correo, webVisible(d.web), d.ubicacion].filter(Boolean);
    const contactos = lineas.map((t, i) => {
        const y = 31 + i * 4.3;
        return `<circle cx="6.6" cy="${y - 0.85}" r="0.55" fill="${COLORES.bahia}"/>
                <text class="lv-texto" x="8.4" y="${y}" font-size="2.45" fill="${COLORES.noche}">${esc(t)}</text>`;
    }).join('');
    return `<svg xmlns="${NS}" viewBox="${marco(s)}" width="${85 + 2 * s}mm" height="${55 + 2 * s}mm" role="img" aria-label="Reverso de la tarjeta de Levanter">
        <style>${ESTILO_LOGO}</style>
        <rect x="${-s}" y="${-s}" width="${85 + 2 * s}" height="${55 + 2 * s}" fill="${COLORES.espuma}"/>
        <text class="lv-nombre" x="6" y="12" font-size="4.4" fill="${COLORES.noche}">${esc(d.nombre)}</text>
        <text class="lv-texto" x="6" y="16.6" font-size="2.5" font-weight="500" fill="${COLORES.suave}">${esc(d.cargo)}</text>
        ${contactos}
        <rect x="58.5" y="5" width="21" height="21" rx="2" fill="#FFFFFF"/>
        <path d="${qrPath(d.web, 17)}" transform="translate(60.5 7)" fill="${COLORES.noche}"/>
        <text class="lv-texto" x="69" y="30" font-size="2" font-weight="600" letter-spacing="0.12" text-anchor="middle" fill="${COLORES.bahia}">ESCANÉAME</text>
        <text class="lv-texto" x="6" y="50" font-size="2.3" fill="${COLORES.suave}">${esc(d.eslogan)}</text>
        <text class="lv-palabra" x="79" y="50.4" font-size="5" text-anchor="end" fill="${COLORES.bahia}">levanter</text>
    </svg>`;
}

/** Centra el logo del anverso un poco por encima del medio (deja sitio al Peñón). */
function centrarLogo(svg) {
    const g = svg.querySelector('.js-centrar');
    encajarLema(g.ownerSVGElement, 13);
    const b = g.getBBox();
    g.setAttribute('transform', `translate(${(42.5 - b.x - b.width / 2).toFixed(2)} ${(23 - b.y - b.height / 2).toFixed(2)})`);
}

