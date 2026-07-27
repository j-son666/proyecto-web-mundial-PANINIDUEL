import { PAGINA_PRINCIPAL, SEGUNDOS_REDIRECT } from './constantes.js'

// ── PANTALLA FINAL ─────────────────────────────────────────────────
/**
 * Pantalla final a pantalla completa con el resultado, que redirige
 * automáticamente a la página principal (o al pulsar el botón).
 */
export function mostrarPantallaFinal(titulo, icono, puntosJugador, puntosRival) {
    const anterior = document.getElementById('gtc-final-screen');
    if (anterior) anterior.remove();

    const overlay = document.createElement('div');
    overlay.id = 'gtc-final-screen';
    overlay.innerHTML = `
        <div class="gtc-final-card">
            <div class="gtc-final-icon">${icono}</div>
            <div class="gtc-final-title">${titulo}</div>
            <div class="gtc-final-score">
                <span class="tu">${puntosJugador}</span><span class="sep">—</span><span class="riv">${puntosRival}</span>
            </div>
            <div class="gtc-final-redirect">Volviendo al inicio en <span id="gtc-final-count">${SEGUNDOS_REDIRECT}</span>s…</div>
            <button class="gtc-final-btn" id="gtc-final-btn">VOLVER AHORA</button>
        </div>
    `;
    document.body.appendChild(overlay);

    const irAlInicio = () => { window.location.href = PAGINA_PRINCIPAL; };

    document.getElementById('gtc-final-btn').addEventListener('click', irAlInicio);

    let segundosRestantes = SEGUNDOS_REDIRECT;
    const contador = document.getElementById('gtc-final-count');
    const intervalo = setInterval(() => {
        segundosRestantes--;
        if (contador) contador.textContent = segundosRestantes;
        if (segundosRestantes <= 0) {
            clearInterval(intervalo);
            irAlInicio();
        }
    }, 1000);
}
