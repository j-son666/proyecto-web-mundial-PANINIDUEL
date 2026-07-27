import { Player, totalCards } from '../../Base de datos/cartas.js'
import { ATRIBUTOS, TOTAL_RONDAS, NOMBRES_ATTR_LARGO } from './constantes.js'
import { SFX } from './audio.js'
import { inyectarEstilos } from './estilos.js'
import { mostrarBanner } from './banner.js'
import { actualizarBattleCard, limpiarBattleCard, eliminarCartaUsada } from './battleCard.js'
import { actualizarSeleccion, setAttributes } from './cartasBase.js'
import { cartasdeRival, renderizarManoRival, resaltarTurnoRival } from './rival.js'
import { mostrarComparacionCompleta, limpiarPanelComparacion } from './comparacionPanel.js'
import { mostrarPantallaFinal } from './pantallaFinal.js'

// ── ESTADO DEL JUEGO ──────────────────────────────────────────────
const cartasJugador = JSON.parse(localStorage.getItem("listCards"))
const cartasRival   = cartasdeRival(totalCards, 5);

let rondaActual        = 1;
let turno               = 'jugador';   // 'jugador' | 'rival'
let cartaJugadorActual  = null;
let cartaRivalActual    = null;
let puntosJugador       = 0;
let puntosRival         = 0;
let atributoDisputa     = null;
let esperandoAtributo   = false;
let rondaEnCurso        = false;       // evita doble click en EMPEZAR

// ── INIT ──────────────────────────────────────────────────────────
function main() {
    inyectarEstilos();
    actualizarSeleccion(cartasJugador, '.hand.player .card-front');
    setAttributes(cartasJugador, ATRIBUTOS, '.hand.player .card-back');
    renderizarManoRival(cartasRival); // NUEVO: ahora se ven imagen + nombre + atributos de TODAS las cartas del rival
    selectCards();
    actualizarUI();
}

main();

// ── SELECCIÓN DE CARTA DEL JUGADOR ───────────────────────────────
function selectCards() {
    document.querySelectorAll('.hand.player .card-back').forEach((el, index) => {
        el.addEventListener('click', () => {
            if (rondaEnCurso || esperandoAtributo) return;

            SFX.seleccion();

            // Quitar selección anterior
            document.querySelectorAll('.hand.player .card-slot').forEach(s => {
                s.classList.remove('active', 'gtc-anim-select');
            });

            // Marcar la nueva
            const slot = el.closest('.card-slot');
            slot.classList.add('active', 'gtc-anim-select');
            cartaJugadorActual = cartasJugador[index];

            // Mostrar en battle area
            actualizarBattleCard(cartaJugadorActual, '.player-bc');

            // NUEVO: apenas eliges tu carta, se actualiza la comparación completa de atributos
            mostrarComparacionCompleta(cartaJugadorActual, cartaRivalActual, null);
        });
    });
}

// ── BOTÓN EMPEZAR ─────────────────────────────────────────────────
function gestionarRonda() {
    if (rondaEnCurso) return;
    if (!cartaJugadorActual) {
        mostrarBanner('⚠️ Elige una carta primero', 'tie', 1200);
        return;
    }

    rondaEnCurso = true;
    SFX.empezar();

    if (turno === 'jugador') {
        // El jugador elige el atributo
        abrirSelector();
    } else {
        // El rival elige atributo aleatoriamente
        const atributoRival = ATRIBUTOS[Math.floor(Math.random() * ATRIBUTOS.length)];
        resolverRonda(atributoRival);
    }
}
window.gestionarRonda = gestionarRonda;

// ── MODAL ATRIBUTO ────────────────────────────────────────────────
function abrirSelector() {
    esperandoAtributo = true;
    const modal = document.querySelector('#attr-selector');
    modal.style.display = 'flex';
    modal.style.animation = 'gtc-banner-in 0.25s ease-out';
}

function cerrarSelector() {
    document.querySelector('#attr-selector').style.display = 'none';
    esperandoAtributo = false;
    rondaEnCurso = false;
}
window.cerrarSelector = cerrarSelector;

function elegirAtributo(atributo) {
    document.querySelector('#attr-selector').style.display = 'none';
    esperandoAtributo = false;
    resolverRonda(atributo);
}
window.elegirAtributo = elegirAtributo;

// ── RESOLVER RONDA ────────────────────────────────────────────────
function resolverRonda(atributo) {
    atributoDisputa = atributo;

    // La carta que jugará el rival ya se fijó en actualizarUI() (y se mostró resaltada
    // en su mano antes de pulsar EMPEZAR). Esto es solo un resguardo por si faltara.
    if (!cartaRivalActual) cartaRivalActual = cartasRival[rondaActual - 1];

    // Mostrar cartas en battle area (con animación de revelado + sonido)
    actualizarBattleCard(cartaJugadorActual, '.player-bc');
    actualizarBattleCard(cartaRivalActual,   '.opponent-bc');
    SFX.revelarCarta();

    // Mostrar atributo en disputa
    document.querySelector('.attr-value').innerHTML = NOMBRES_ATTR_LARGO[atributo] || atributo.toUpperCase();
    document.querySelector('.attr-sub').innerHTML =
        `ELEGIDO POR ${turno === 'jugador' ? 'TI' : 'EL RIVAL'} · RONDA ${rondaActual}`;

    // NUEVO: al pulsar EMPEZAR se ven TODOS los atributos de ambas cartas, no solo el elegido
    mostrarComparacionCompleta(cartaJugadorActual, cartaRivalActual, atributo);

    // Comparar
    const valJugador = cartaJugadorActual[atributo];
    const valRival   = cartaRivalActual[atributo];

    setTimeout(() => {
        let resultado, tipoBanner;
        const bcJugador = document.querySelector('.player-bc');
        const bcRival   = document.querySelector('.opponent-bc');

        if (valJugador > valRival) {
            puntosJugador++;
            turno = 'jugador';
            resultado = `✅ GANASTE la ronda (${valJugador} vs ${valRival})`;
            tipoBanner = 'win';
            SFX.gana();
            bcJugador?.classList.add('gtc-anim-win');
            bcRival?.classList.add('gtc-anim-lose');
        } else if (valRival > valJugador) {
            puntosRival++;
            turno = 'rival';
            resultado = `❌ PERDISTE la ronda (${valJugador} vs ${valRival})`;
            tipoBanner = 'lose';
            SFX.pierde();
            bcRival?.classList.add('gtc-anim-win');
            bcJugador?.classList.add('gtc-anim-lose');
        } else {
            resultado = `🤝 EMPATE (${valJugador} vs ${valRival})`;
            tipoBanner = 'tie';
            SFX.empate();
            bcJugador?.classList.add('gtc-anim-tie');
            bcRival?.classList.add('gtc-anim-tie');
            // En empate el turno no cambia
        }

        mostrarBanner(resultado, tipoBanner);
        animarMarcador();

        // Eliminar carta usada del jugador visualmente
        eliminarCartaUsada();

        rondaActual++;
        cartaJugadorActual = null;
        cartaRivalActual   = null;
        rondaEnCurso       = false;

        if (rondaActual > TOTAL_RONDAS) {
            setTimeout(terminarJuego, 900);
        } else {
            setTimeout(actualizarUI, 900);
        }
    }, 600);
}

// ── ACTUALIZAR UI ─────────────────────────────────────────────────
function actualizarUI() {
    // NUEVO: se fija de antemano qué carta jugará el rival esta ronda,
    // y se resalta en su mano ANTES de que el jugador presione EMPEZAR.
    cartaRivalActual = cartasRival[rondaActual - 1] ?? null;
    resaltarTurnoRival(rondaActual);
    limpiarPanelComparacion();

    // Marcador
    document.querySelectorAll('.wins')[0].innerHTML = puntosJugador;
    document.querySelectorAll('.wins')[1].innerHTML = puntosRival;

    // Ronda header
    document.querySelector('.round-info').innerHTML = `RONDA ${rondaActual} / ${TOTAL_RONDAS}`;

    // Turno en botón
    const btn = document.querySelector('.btn-empezar');
    btn.innerHTML = turno === 'jugador' ? 'EMPEZAR (TU TURNO)' : 'EMPEZAR (RIVAL ELIGE)';

    // Pips de ronda
    document.querySelectorAll('.round-pip').forEach((pip, i) => {
        pip.classList.remove('done', 'current');
        if (i < rondaActual - 1)  pip.classList.add('done');
        if (i === rondaActual - 1) pip.classList.add('current');
    });

    // Limpiar battle area
    limpiarBattleCard('.player-bc');
    limpiarBattleCard('.opponent-bc');
    document.querySelector('.attr-value').innerHTML = '—';
    document.querySelector('.attr-sub').innerHTML = `RONDA ${rondaActual}`;

    // NUEVO: la carta del rival de esta ronda ya se muestra en el campo (revelada),
    // ANTES de que se presione EMPEZAR.
    if (cartaRivalActual) {
        actualizarBattleCard(cartaRivalActual, '.opponent-bc');
    }
    mostrarComparacionCompleta(cartaJugadorActual, cartaRivalActual, null); // tabla completa, sin resaltar ninguno todavía
}

function animarMarcador() {
    document.querySelectorAll('.wins').forEach(el => {
        el.classList.remove('gtc-anim-score');
        // forzar reflow para poder re-disparar la animación
        void el.offsetWidth;
        el.classList.add('gtc-anim-score');
    });
}

// ── FIN DE JUEGO ──────────────────────────────────────────────────
function terminarJuego() {
    actualizarUI();
    let titulo, icono, gano;
    if (puntosJugador > puntosRival)       { titulo = '¡GANASTE!';  icono = '🏆'; gano = true; }
    else if (puntosRival > puntosJugador)  { titulo = 'PERDISTE';   icono = '💀'; gano = false; }
    else                                   { titulo = 'EMPATE';     icono = '🤝'; gano = false; }

    setTimeout(() => {
        SFX.finJuego(gano);
        mostrarPantallaFinal(titulo, icono, puntosJugador, puntosRival);
    }, 300);
}