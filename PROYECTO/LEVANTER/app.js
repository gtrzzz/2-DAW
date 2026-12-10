/*
 * Levanter · Lógica del prototipo
 * Autor: Iván Gutiérrez Mateos
 *
 * 1. Datos de marca: paletas, conceptos de logo y eslóganes.
 * 2. Mesa de marca: cambia paleta, logo y eslogan y lo recuerda (localStorage).
 * 3. Panel de sensores simulado con estados y avisos en lenguaje claro.
 * 4. Animaciones: aparición al hacer scroll y palabras que se encienden.
 * 5. Menú móvil y formulario con validación propia.
 */
'use strict';

// Marca que hay JS, para que el CSS oculte lo que luego se anima
document.documentElement.classList.add('js');

/* =====================================================================
 * 1. DATOS DE MARCA
 * ===================================================================== */

const PALETAS = [
    {
        id: 'paleta1', letra: 'A', nombre: 'Estrecho',
        desc: 'Sobria y de confianza. La más segura para colegios y ayuntamientos.',
        colores: [
            ['Azul Estrecho', '#0B2A4A'], ['Turquesa Atlántico', '#14B8C4'],
            ['Blanco espuma', '#F5F8FA'], ['Arena de Tarifa', '#E8D9B5'], ['Coral', '#FF6B4A']
        ]
    },
    {
        id: 'paleta2', letra: 'B', nombre: 'Levante eléctrico',
        desc: 'Oscura y tecnológica. Ideal como modo oscuro del panel.',
        colores: [
            ['Noche', '#0E1116'], ['Verde agua eléctrico', '#2EF2C2'],
            ['Azul cielo', '#6EC8FF'], ['Niebla', '#E9EEF2'], ['Ámbar', '#FFB020']
        ]
    },
    {
        id: 'paleta3', letra: 'C', nombre: 'Mediterráneo',
        desc: 'Cálida y cercana. Más marca de aquí que empresa tecnológica.',
        colores: [
            ['Azul cobalto', '#1446A0'], ['Terracota', '#D9653B'],
            ['Cal', '#FAF7F2'], ['Verde oliva', '#7A8F5A'], ['Cielo de poniente', '#9CC9E8']
        ]
    },
    {
        id: 'paleta4', letra: 'D', nombre: 'Bahía',
        desc: 'De tus referencias: el azul y turquesa de "salt" y el atardecer del Rinconcillo.',
        colores: [
            ['Azul bahía', '#566F90'], ['Turquesa sal', '#A8E2E4'],
            ['Espuma cálida', '#F6F3EE'], ['Oro de poniente', '#F4C27A'], ['Naranja atardecer', '#E8673A']
        ]
    }
];

/*
 * Silueta del Peñón vista desde la playa del Rinconcillo (Algeciras).
 * Calcada de la foto de referencia con un script (borde superior de la roca)
 * y suavizada a mano: cara norte vertical a la izquierda, las dos cumbres
 * y la ladera que baja hacia Punta Europa a la derecha.
 * viewBox de 1000 × 167; se pinta con currentColor.
 */
const PENON_PATH = 'M0 167 L0 160 L30 155 L40 140 L52 130 L62 121 L72 98 L84 80 L100 70 L125 66 ' +
    'L145 68 L165 77 L190 83 L208 93 L230 89 L255 81 L300 81 L350 80 L385 76 L415 76 L440 86 ' +
    'L465 89 L500 79 L530 73 L550 71 L575 73 L615 76 L640 77 L665 92 L700 110 L730 130 L760 138 ' +
    'L790 143 L840 148 L900 150 L960 154 L1000 157 L1000 167 Z';
const PENON_SVG = `<svg viewBox="0 0 1000 167" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <path d="${PENON_PATH}" fill="currentColor"/>
</svg>`;

/*
 * Conceptos de logo. Cada icono es un SVG de 48×48 que usa variables CSS,
 * así que cambia de color solo al cambiar de paleta.
 *  - principal  → var(--c-principal) o el color del texto
 *  - secundario → var(--c-secundario)
 */
const TRAZO = 'fill="none" stroke-linecap="round" stroke-linejoin="round"';
const LOGOS = [
    {
        id: 'nube', nombre: 'Nube de levante',
        desc: 'La nube plana sobre el Peñón: línea, roca y ola.',
        icono: `<svg class="logo__icono" viewBox="0 0 48 48" aria-hidden="true">
            <path d="M9 12h30" ${TRAZO} stroke="var(--c-secundario)" stroke-width="4"/>
            <path d="M8 34 29 17l11 17Z" fill="currentColor"/>
            <path d="M5 41q5-4.5 9.5 0t9.5 0 9.5 0 9.5 0" ${TRAZO} stroke="var(--c-secundario)" stroke-width="3.5"/>
        </svg>`
    },
    {
        id: 'senal', nombre: 'La señal',
        desc: 'Un solo trazo: ráfaga de viento, gráfica de datos y ola.',
        icono: `<svg class="logo__icono" viewBox="0 0 48 48" aria-hidden="true">
            <path d="M4 12h8" ${TRAZO} stroke="var(--c-secundario)" stroke-width="3.5"/>
            <path d="M4 20h10l4 8 5-16 5 22 3-12q4-6 8 0t7 0" ${TRAZO} stroke="currentColor" stroke-width="3.5"/>
        </svg>`
    },
    {
        id: 'columnas', nombre: 'Columnas de Hércules',
        desc: 'Dos columnas que también son sensores, con una ola en medio.',
        icono: `<svg class="logo__icono" viewBox="0 0 48 48" aria-hidden="true">
            <rect x="10" y="8" width="7" height="30" rx="3.5" fill="currentColor"/>
            <rect x="31" y="8" width="7" height="30" rx="3.5" fill="currentColor"/>
            <circle cx="13.5" cy="14" r="1.6" fill="var(--c-secundario)"/>
            <circle cx="34.5" cy="14" r="1.6" fill="var(--c-secundario)"/>
            <path d="M15 32q4.5-5 9 0t9 0" ${TRAZO} stroke="var(--c-secundario)" stroke-width="3.5"/>
        </svg>`
    },
    {
        id: 'texto', nombre: 'Solo texto',
        desc: 'levanter en minúsculas, con la v convertida en onda.',
        icono: '' // este concepto no lleva icono
    },
    {
        id: 'bahia', nombre: 'Bahía (estilo salt)',
        desc: 'Palabra en serif suave y el lema apilado al lado, como en tu referencia.',
        icono: '' // se dibuja aparte en logoHTML()
    }
];

// La "v" en forma de onda para el logotipo de solo texto
const V_ONDA = `<svg class="logo__v" viewBox="0 0 20 20" aria-hidden="true">
    <path d="M1 3q5 0 8.5 15Q13 3 19 3" ${TRAZO} stroke="var(--c-secundario)" stroke-width="3.2"/>
</svg>`;

const ESLOGANES = [
    'Lo que el levante trae, Levanter lo mide.', // definitivo
    'Respira tranquilo. Báñate tranquilo.',
    'El aire y el agua, a la vista.',
    'Mide lo invisible.',
    'Tu agua y tu aire, siempre bajo control.',
    'Read the wind. Read the water.',
    'Clear air. Clear water. Clear data.'
];

/* =====================================================================
 * 2. MESA DE MARCA
 * ===================================================================== */

// localStorage puede fallar (modo privado): siempre dentro de try/catch
function leer(clave, porDefecto) {
    try { return localStorage.getItem(clave) ?? porDefecto; } catch (e) { return porDefecto; }
}
function guardar(clave, valor) {
    try { localStorage.setItem(clave, valor); } catch (e) { /* sin memoria, no pasa nada */ }
}

const estado = {
    paleta: leer('levanter-paleta', 'paleta4'),
    logo: leer('levanter-logo', 'bahia'),
    eslogan: Number(leer('levanter-eslogan', '0'))
};

/** Devuelve el HTML del logo completo (icono + palabra) para un concepto. */
function logoHTML(idLogo) {
    const concepto = LOGOS.find(l => l.id === idLogo) || LOGOS[4];
    // Concepto 5: "levanter" en Fraunces + lema apilado en tres líneas (como FEEL / THE / OCEAN)
    if (concepto.id === 'bahia') {
        return `<span class="logo logo--bahia" role="img" aria-label="levanter, mide lo invisible">
            <span class="logo__palabra logo__palabra--serif" aria-hidden="true">levanter</span>
            <span class="logo__lema" aria-hidden="true">Mide<br>lo<br>invisible</span>
        </span>`;
    }
    // En el concepto de solo texto la "v" es una onda; en el resto, texto normal
    const palabra = concepto.id === 'texto'
        ? `le${V_ONDA}anter`
        : 'levanter';
    // role="img" + aria-label: el lector de pantalla dice "levanter" aunque la "v" sea un dibujo
    return `<span class="logo" role="img" aria-label="levanter">${concepto.icono}<span class="logo__palabra" aria-hidden="true">${palabra}</span></span>`;
}

/** Activa una paleta: desactiva los <link> de las otras dos. */
function aplicarPaleta(id) {
    estado.paleta = id;
    PALETAS.forEach(p => { document.getElementById(p.id).disabled = (p.id !== id); });
    guardar('levanter-paleta', id);
    marcarPulsados('[data-paleta]', 'paleta', id);
}

function aplicarLogo(id) {
    estado.logo = id;
    document.querySelectorAll('.js-logo').forEach(el => { el.innerHTML = logoHTML(id); });
    guardar('levanter-logo', id);
    marcarPulsados('[data-logo]', 'logo', id);
}

function aplicarEslogan(indice) {
    estado.eslogan = indice;
    document.querySelector('.js-eslogan').textContent = ESLOGANES[indice];
    document.querySelector('.js-mesa-eslogan').value = String(indice);
    guardar('levanter-eslogan', String(indice));
    marcarPulsados('[data-eslogan]', 'eslogan', String(indice));
}

/** Pone aria-pressed="true" solo en los botones que coinciden con el valor elegido. */
function marcarPulsados(selector, campo, valor) {
    document.querySelectorAll(selector).forEach(b => {
        b.setAttribute('aria-pressed', String(b.dataset[campo] === valor));
    });
}

/** Pinta la hoja de marca y los controles de la mesa a partir de los datos. */
function construirMarca() {
    // Tarjetas de paleta con sus cinco muestras
    document.querySelector('.js-paletas').innerHTML = PALETAS.map(p => `
        <button type="button" class="elegible" data-paleta="${p.id}">
            <span class="elegible__cabecera">
                <span class="elegible__nombre">${p.letra} · ${p.nombre}</span>
            </span>
            <span class="elegible__desc">${p.desc}</span>
            <span class="muestras">${p.colores.map(([n, hex]) =>
                `<span class="muestra" style="background:${hex}" title="${n} ${hex}"></span>`).join('')}</span>
            <span class="muestras__codigos">${p.colores.map(([, hex]) => `<span>${hex}</span>`).join('')}</span>
        </button>`).join('');

    // Tarjetas de logo
    document.querySelector('.js-logos').innerHTML = LOGOS.map(l => `
        <button type="button" class="elegible" data-logo="${l.id}">
            <span class="logo-muestra">${logoHTML(l.id)}</span>
            <span class="elegible__nombre">${l.nombre}</span>
            <span class="elegible__desc">${l.desc}</span>
        </button>`).join('');

    // Lista de eslóganes
    document.querySelector('.js-esloganes').innerHTML = ESLOGANES.map((e, i) => `
        <button type="button" class="elegible" data-eslogan="${i}">
            <span class="elegible__nombre">${e}</span>
        </button>`).join('');

    // Controles compactos de la mesa
    document.querySelector('.js-mesa-paletas').innerHTML = PALETAS.map(p =>
        `<button type="button" data-paleta="${p.id}" title="${p.nombre}">${p.letra}</button>`).join('');
    document.querySelector('.js-mesa-logos').innerHTML = LOGOS.map((l, i) =>
        `<button type="button" data-logo="${l.id}" title="${l.nombre}">${i + 1}</button>`).join('');
    document.querySelector('.js-mesa-eslogan').innerHTML = ESLOGANES.map((e, i) =>
        `<option value="${i}">${e}</option>`).join('');

    // Un solo manejador para todos los botones de elección (delegación de eventos)
    document.addEventListener('click', ev => {
        const b = ev.target.closest('[data-paleta], [data-logo], [data-eslogan]');
        if (!b) return;
        if (b.dataset.paleta) aplicarPaleta(b.dataset.paleta);
        if (b.dataset.logo) aplicarLogo(b.dataset.logo);
        if (b.dataset.eslogan) aplicarEslogan(Number(b.dataset.eslogan));
    });
    document.querySelector('.js-mesa-eslogan').addEventListener('change', ev => {
        aplicarEslogan(Number(ev.target.value));
    });

    // Plegar y desplegar la mesa
    const abrir = document.querySelector('.mesa__abrir');
    const contenido = document.getElementById('mesa-contenido');
    const plegar = (plegada) => {
        abrir.setAttribute('aria-expanded', String(!plegada));
        contenido.hidden = plegada;
    };
    abrir.addEventListener('click', () => plegar(abrir.getAttribute('aria-expanded') === 'true'));
    // En el móvil empieza plegada para no tapar el contenido
    if (matchMedia('(max-width: 767px)').matches) plegar(true);
}

/** Detecta si Coolvetica está instalada y avisa en la hoja de marca si no lo está. */
function comprobarCoolvetica() {
    const raiz = document.documentElement;
    const marcar = () => {
        const hay = document.fonts && document.fonts.check('16px "Coolvetica"')
            && Array.from(document.fonts).some(f => f.family.includes('Coolvetica') && f.status === 'loaded');
        raiz.classList.toggle('con-coolvetica', hay);
        raiz.classList.toggle('sin-coolvetica', !hay);
        document.querySelector('.js-aviso-coolvetica').textContent = hay ? '' :
            'Coolvetica no está instalada en este equipo: se ve DM Sans en negrita en su lugar.';
    };
    marcar();
    // Fuerza la carga de la fuente local y vuelve a comprobar
    if (document.fonts) document.fonts.load('16px "Coolvetica"').then(marcar).catch(marcar);
}

/* =====================================================================
 * 3. PANEL DE SENSORES SIMULADO
 * ===================================================================== */

/*
 * Cada sensor tiene un valor que hace un "paseo aleatorio" suave y unos rangos.
 * estadoDe() devuelve 'ok', 'precaucion' o 'peligro' según esos rangos.
 */
const SENSORES = [
    {
        id: 'co2', nombre: 'CO₂ aula 2.ºB', icono: 'ph-wind', unidad: 'ppm',
        valor: 612, paso: 18, min: 420, max: 1500, decimales: 0,
        estadoDe: v => v < 800 ? 'ok' : v < 1200 ? 'precaucion' : 'peligro'
    },
    {
        id: 'pm', nombre: 'Partículas PM2,5', icono: 'ph-cloud', unidad: 'µg/m³',
        valor: 9.4, paso: 0.6, min: 2, max: 60, decimales: 1,
        estadoDe: v => v < 15 ? 'ok' : v < 35 ? 'precaucion' : 'peligro'
    },
    {
        id: 'ph', nombre: 'pH piscina', icono: 'ph-drop', unidad: 'pH',
        valor: 7.42, paso: 0.02, min: 6.8, max: 8.2, decimales: 2,
        estadoDe: v => (v >= 7.2 && v <= 7.6) ? 'ok' : (v >= 7.0 && v <= 7.8) ? 'precaucion' : 'peligro'
    },
    {
        id: 'cloro', nombre: 'Cloro libre', icono: 'ph-flask', unidad: 'mg/L',
        valor: 1.3, paso: 0.04, min: 0.1, max: 3.5, decimales: 2,
        estadoDe: v => (v >= 0.5 && v <= 2) ? 'ok' : (v >= 0.3 && v <= 3) ? 'precaucion' : 'peligro'
    }
];

// Textos de estado en el tono de la marca: informan sin asustar
const TEXTO_ESTADO = { ok: 'Todo bien', precaucion: 'Vigílalo', peligro: 'Revísalo ya' };

const formato = (v, dec) => v.toLocaleString('es-ES', { minimumFractionDigits: dec, maximumFractionDigits: dec });

let simulandoAviso = false;

/** Dibuja una minigráfica (sparkline) con el historial del sensor. */
function sparkline(historial, min, max) {
    const ancho = 64, alto = 24;
    const puntos = historial.map((v, i) => {
        const x = (i / (historial.length - 1)) * ancho;
        const y = alto - ((v - min) / (max - min)) * alto;
        return `${x.toFixed(1)},${y.toFixed(1)}`;
    }).join(' ');
    return `<svg class="sensor__grafica" viewBox="0 0 ${ancho} ${alto}" preserveAspectRatio="none" aria-hidden="true">
        <polyline points="${puntos}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
    </svg>`;
}

function iniciarPanel() {
    const rejilla = document.querySelector('.js-sensores');
    const aviso = document.querySelector('.js-aviso');
    const botonAviso = document.querySelector('.js-simular');

    // Historial inicial: 20 lecturas alrededor del valor de partida
    SENSORES.forEach(s => {
        s.historial = Array.from({ length: 20 }, () => s.valor + (Math.random() - 0.5) * s.paso * 4);
    });

    function pintar() {
        rejilla.innerHTML = SENSORES.map(s => {
            const est = s.estadoDe(s.valor);
            const h = s.historial;
            const lo = Math.min(...h), hi = Math.max(...h);
            return `<div class="sensor" data-estado="${est}">
                <p class="sensor__nombre"><i class="ph ${s.icono}" aria-hidden="true"></i> ${s.nombre}</p>
                <p class="sensor__valor">${formato(s.valor, s.decimales)}<span class="sensor__unidad">${s.unidad}</span></p>
                <div class="sensor__pie">
                    <span class="sensor__estado">${TEXTO_ESTADO[est]}</span>
                    ${sparkline(h, lo - s.paso, hi + s.paso)}
                </div>
            </div>`;
        }).join('');

        // Aviso en lenguaje claro si el pH se ha ido de rango
        const ph = SENSORES.find(s => s.id === 'ph');
        if (ph.estadoDe(ph.valor) !== 'ok') {
            aviso.hidden = false;
            aviso.innerHTML = `<i class="ph ph-warning-circle" aria-hidden="true"></i>
                <p><strong>Tu piscina tiene el pH alto (${formato(ph.valor, 2)}).</strong>
                Añade reductor de pH y vuelve a mirar en 4 horas. El baño sigue siendo seguro.</p>`;
        } else {
            aviso.hidden = true;
        }
    }

    function tick() {
        SENSORES.forEach(s => {
            let siguiente;
            if (s.id === 'ph' && simulandoAviso) {
                // Durante la simulación el pH sube hacia 7,7 (estado "Vigílalo", sin alarmismo)
                siguiente = s.valor + (7.71 - s.valor) * 0.5;
            } else if (s.id === 'ph') {
                // Si no, vuelve poco a poco a 7,42
                siguiente = s.valor + (7.42 - s.valor) * 0.3 + (Math.random() - 0.5) * s.paso;
            } else {
                siguiente = s.valor + (Math.random() - 0.5) * s.paso * 2;
            }
            s.valor = Math.min(s.max, Math.max(s.min, siguiente));
            s.historial.push(s.valor);
            s.historial.shift();
        });
        pintar();
    }

    botonAviso.addEventListener('click', () => {
        simulandoAviso = !simulandoAviso;
        botonAviso.setAttribute('aria-pressed', String(simulandoAviso));
        tick();
    });

    // Pequeño retraso para que se vean los esqueletos de carga
    setTimeout(() => { pintar(); setInterval(tick, 2000); }, 600);
}

/* =====================================================================
 * 4. ANIMACIONES CON INTERSECTIONOBSERVER (nunca con el evento scroll)
 * ===================================================================== */

function iniciarRevelados() {
    const obs = new IntersectionObserver(entradas => {
        entradas.forEach(e => {
            if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
        });
    }, { threshold: 0.15 });
    document.querySelectorAll('.revelar').forEach(el => obs.observe(el));
}

/** Parte el texto de la banda en palabras; cada una se enciende al pasar el 60 % de la pantalla. */
function iniciarPalabras() {
    const bloque = document.querySelector('.js-palabras');
    const palabras = bloque.textContent.trim().split(/\s+/);
    bloque.innerHTML = palabras.map(p => `<span class="palabra">${p}</span>`).join(' ');

    const obs = new IntersectionObserver(entradas => {
        entradas.forEach(e => e.target.classList.toggle('encendida', e.isIntersecting || e.boundingClientRect.top < 0));
    }, { rootMargin: '0px 0px -40% 0px' }); // la línea de activación está al 60 % de la altura
    bloque.querySelectorAll('.palabra').forEach(p => obs.observe(p));
}

/** Marca en la isla el enlace de la sección que se está viendo. */
function iniciarNavActiva() {
    const enlaces = document.querySelectorAll('.isla__enlaces a');
    const obs = new IntersectionObserver(entradas => {
        entradas.forEach(e => {
            if (!e.isIntersecting) return;
            enlaces.forEach(a => a.setAttribute('aria-current', String(a.hash === '#' + e.target.id)));
        });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['mide', 'como', 'quien', 'marca', 'preguntas'].forEach(id => obs.observe(document.getElementById(id)));
}

/* =====================================================================
 * 5. MENÚ MÓVIL Y FORMULARIO
 * ===================================================================== */

function iniciarMenu() {
    const boton = document.querySelector('.hamburguesa');
    const menu = document.getElementById('menu-movil');

    function cerrar() {
        boton.setAttribute('aria-expanded', 'false');
        boton.setAttribute('aria-label', 'Abrir menú');
        menu.classList.remove('abierto');
        setTimeout(() => { menu.hidden = true; }, 300);
    }
    boton.addEventListener('click', () => {
        if (boton.getAttribute('aria-expanded') === 'true') return cerrar();
        menu.hidden = false;
        boton.setAttribute('aria-expanded', 'true');
        boton.setAttribute('aria-label', 'Cerrar menú');
        requestAnimationFrame(() => menu.classList.add('abierto')); // deja pintar antes de animar
    });
    menu.addEventListener('click', e => { if (e.target.closest('a')) cerrar(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) cerrar(); });
}

function iniciarFormulario() {
    const form = document.querySelector('.js-formulario');
    const ok = document.querySelector('.js-ok');

    // Devuelve el mensaje de error de un campo, o '' si es válido
    const validar = {
        nombre: v => v.trim().length >= 2 ? '' : 'Escribe tu nombre para saber por quién preguntar.',
        correo: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Ese correo no parece completo. Revisa que lleve @ y dominio.',
        centro: v => v ? '' : 'Elige el tipo de centro para preparar la estación adecuada.'
    };

    function comprobar(campo) {
        const msg = validar[campo.name](campo.value);
        campo.setAttribute('aria-invalid', String(!!msg));
        campo.setAttribute('aria-describedby', 'error-' + campo.name);
        document.getElementById('error-' + campo.name).textContent = msg;
        return !msg;
    }

    // Se valida al salir de cada campo y otra vez al enviar
    form.querySelectorAll('input, select').forEach(c => c.addEventListener('blur', () => comprobar(c)));

    form.addEventListener('submit', e => {
        e.preventDefault();
        const campos = [...form.querySelectorAll('input, select')];
        const todosBien = campos.map(comprobar).every(Boolean);
        if (!todosBien) {
            campos.find(c => c.getAttribute('aria-invalid') === 'true').focus();
            return;
        }
        // Prototipo: no se envía nada a ningún servidor
        ok.hidden = false;
        ok.textContent = `Recibido, ${form.nombre.value.trim()}. Te escribimos en dos días laborables para cuadrar la demo. (Prototipo: no se ha enviado nada.)`;
        form.reset();
    });
}

/* =====================================================================
 * ARRANQUE
 * ===================================================================== */
construirMarca();
// La silueta del Peñón se pinta en la bahía, en la hoja de marca y en el pie
document.querySelectorAll('.js-penon').forEach(el => { el.innerHTML = PENON_SVG; });
aplicarPaleta(PALETAS.some(p => p.id === estado.paleta) ? estado.paleta : 'paleta4');
aplicarLogo(estado.logo);
aplicarEslogan(ESLOGANES[estado.eslogan] ? estado.eslogan : 0);
comprobarCoolvetica();
iniciarPanel();
iniciarRevelados();
iniciarPalabras();
iniciarNavActiva();
iniciarMenu();
iniciarFormulario();
