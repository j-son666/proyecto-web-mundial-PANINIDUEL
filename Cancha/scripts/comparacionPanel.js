import { ATRIBUTOS, NOMBRES_ATTR_LARGO } from './constantes.js'

// ── PANEL DE COMPARACIÓN COMPLETA (jugador vs rival) ──────────────
function asegurarPanelComparacion() {
    let panel = document.getElementById('gtc-stats-panel');
    if (!panel) {
        panel = document.createElement('div');
        panel.id = 'gtc-stats-panel';
        panel.className = 'gtc-stats-panel';
        document.querySelector('.attr-display').appendChild(panel);
    }
    return panel;
}

/**
 * Muestra, al presionar EMPEZAR, TODOS los atributos de la carta del jugador
 * y TODOS los del rival lado a lado, resaltando el atributo en disputa.
 */
export function mostrarComparacionCompleta(cartaJugadorActual, cartaRivalActual, atributoActivo) {
    const panel = asegurarPanelComparacion();
    if (!cartaJugadorActual || !cartaRivalActual) {
        panel.innerHTML = '';
        return;
    }
    panel.innerHTML = `
        <div class="gtc-stats-header">
            <span>TÚ</span><span>ATRIBUTO</span><span>RIVAL</span>
        </div>
        ${ATRIBUTOS.map(a => `
            <div class="gtc-stats-row ${a === atributoActivo ? 'gtc-attr-activo' : ''}">
                <span class="gtc-stats-val">${cartaJugadorActual[a] ?? '—'}</span>
                <span class="gtc-stats-name">${NOMBRES_ATTR_LARGO[a]}</span>
                <span class="gtc-stats-val">${cartaRivalActual[a] ?? '—'}</span>
            </div>
        `).join('')}
    `;
}

export function limpiarPanelComparacion() {
    const panel = document.getElementById('gtc-stats-panel');
    if (panel) panel.innerHTML = '';
}
