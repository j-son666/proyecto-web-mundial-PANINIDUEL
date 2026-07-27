import { ATRIBUTOS, NOMBRES_ATTR } from './constantes.js'

// ── MANO DEL RIVAL (visible, con atributos) ───────────────────────
export function cartasdeRival(diccionario, cantidad) {
    const claves = Array.from(diccionario.keys());
    const resultado = [];
    const clavesUsadas = new Set();
    if (claves.length < cantidad) throw new Error('No hay suficientes cartas en el mapa');
    while (resultado.length < cantidad) {
        const claveRandom = claves[Math.floor(Math.random() * claves.length)];
        if (!clavesUsadas.has(claveRandom)) {
            clavesUsadas.add(claveRandom);
            resultado.push(diccionario.get(claveRandom));
        }
    }
    return resultado;
}

/**
 * Pinta la imagen + nombre + atributos de cada carta del rival.
 * El HTML del rival solo trae <div class="card-slot"><div class="card-num">N</div></div>,
 * así que el overlay con nombre/atributos se crea aquí dinámicamente.
 */
export function renderizarManoRival(cartasRival) {
    const slots = document.querySelectorAll('.hand.opponent .card-slot');
    slots.forEach((slot, i) => {
        const carta = cartasRival[i];
        if (!carta) return;

        // !important por si el CSS del proyecto trae su propio background con más prioridad
        slot.style.setProperty('background-image', `url("${carta.img}")`, 'important');
        slot.style.setProperty('background-size', 'cover', 'important');
        slot.style.setProperty('background-position', 'center top', 'important');
        slot.style.setProperty('position', 'relative', 'important');
        slot.style.setProperty('overflow', 'visible', 'important');

        // Quitamos el numerito por completo (display:none puede no bastar si el CSS lo fuerza)
        const num = slot.querySelector('.card-num');
        if (num) num.remove();

        let overlay = slot.querySelector('.gtc-rival-overlay');
        if (!overlay) {
            overlay = document.createElement('div');
            overlay.className = 'gtc-rival-overlay';
            overlay.style.setProperty('z-index', '20', 'important');
            slot.appendChild(overlay);
        }
        overlay.innerHTML = `
            <div class="card-back-name">${carta.name}</div>
            ${ATRIBUTOS.map(a => `
                <div class="attr-row" data-attr="${a}">
                    <span class="attr-name">${NOMBRES_ATTR[a]}</span>
                    <span class="attr-val">${carta[a] ?? '—'}</span>
                </div>
            `).join('')}
        `;
    });
}

/**
 * Marca visualmente cuál carta del rival se jugará en la ronda actual,
 * ANTES de que el jugador presione EMPEZAR.
 */
export function resaltarTurnoRival(rondaActual) {
    const slots = document.querySelectorAll('.hand.opponent .card-slot');
    slots.forEach(slot => {
        slot.classList.remove('gtc-turno-rival');
        const badge = slot.querySelector('.gtc-rival-badge');
        if (badge) badge.remove();
    });

    const idx = rondaActual - 1;
    if (idx >= 0 && idx < slots.length) {
        const slotActual = slots[idx];
        slotActual.classList.add('gtc-turno-rival');
        const badge = document.createElement('div');
        badge.className = 'gtc-rival-badge';
        badge.textContent = 'JUGARÁ';
        slotActual.appendChild(badge);
    }
}
