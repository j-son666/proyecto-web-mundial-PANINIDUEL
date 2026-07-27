// ── HELPERS VISUALES: ÁREA DE BATALLA ─────────────────────────────
export function actualizarBattleCard(carta, selector) {
    const bc = document.querySelector(selector);
    if (!bc || !carta) return;
    bc.classList.remove('gtc-anim-win', 'gtc-anim-lose', 'gtc-anim-tie', 'gtc-anim-reveal');
    void bc.offsetWidth; // reflow para re-disparar animación
    bc.style.backgroundImage = `url(${carta.img})`;
    bc.style.backgroundSize = 'cover';
    bc.style.backgroundPosition = 'center top';
    bc.innerHTML = ''; // quita label e icono
    bc.classList.add('gtc-anim-reveal');
}

export function limpiarBattleCard(selector) {
    const bc = document.querySelector(selector);
    if (!bc) return;
    bc.classList.remove('gtc-anim-win', 'gtc-anim-lose', 'gtc-anim-tie', 'gtc-anim-reveal');
    bc.style.backgroundImage = '';
    const esJugador = selector.includes('player');
    bc.innerHTML = `
        <div class="bc-label">${esJugador ? 'TÚ' : 'RIVAL'}</div>
        <div class="bc-icon ${esJugador ? 'bc-icon--player' : ''}">${esJugador ? '★' : '?'}</div>
    `;
}

export function eliminarCartaUsada() {
    // Oculta la carta activa del jugador con una pequeña animación de desvanecido
    const activa = document.querySelector('.hand.player .card-slot.active');
    if (activa) {
        activa.classList.remove('gtc-anim-select');
        activa.classList.add('gtc-anim-fadeout');
        activa.style.pointerEvents = 'none';
        activa.classList.remove('active');
        setTimeout(() => { activa.style.opacity = '0.2'; }, 400);
    }
}
