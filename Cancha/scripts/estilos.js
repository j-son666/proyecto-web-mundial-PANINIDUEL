// ── ESTILOS/ANIMACIONES (inyectados en runtime) ───────────────────
export function inyectarEstilos() {
    if (document.getElementById('gtc-anim-styles')) return;
    const style = document.createElement('style');
    style.id = 'gtc-anim-styles';
    style.textContent = `
        @keyframes gtc-select-pop {
            0%   { transform: scale(1); }
            50%  { transform: scale(1.08); box-shadow: 0 0 18px 4px rgba(255,215,0,0.65); }
            100% { transform: scale(1.03); box-shadow: 0 0 10px 2px rgba(255,215,0,0.4); }
        }
        @keyframes gtc-reveal {
            0%   { transform: translateY(-30px) rotateY(90deg); opacity: 0; }
            60%  { transform: translateY(4px) rotateY(0deg); opacity: 1; }
            100% { transform: translateY(0) rotateY(0deg); opacity: 1; }
        }
        @keyframes gtc-win-glow {
            0%, 100% { box-shadow: 0 0 8px 2px rgba(80,220,120,0.5); }
            50%      { box-shadow: 0 0 24px 8px rgba(80,220,120,0.9); }
        }
        @keyframes gtc-lose-shake {
            0%, 100% { transform: translateX(0); }
            20%      { transform: translateX(-8px) rotate(-2deg); }
            40%      { transform: translateX(8px) rotate(2deg); }
            60%      { transform: translateX(-6px) rotate(-1deg); }
            80%      { transform: translateX(6px) rotate(1deg); }
        }
        @keyframes gtc-tie-pulse {
            0%, 100% { filter: brightness(1); }
            50%      { filter: brightness(1.3); }
        }
        @keyframes gtc-score-bump {
            0%   { transform: scale(1); }
            40%  { transform: scale(1.4); }
            100% { transform: scale(1); }
        }
        @keyframes gtc-fade-out {
            0%   { opacity: 0.2; }
            100% { opacity: 0; }
        }
        @keyframes gtc-banner-in {
            0%   { transform: translate(-50%, -20px); opacity: 0; }
            100% { transform: translate(-50%, 0);      opacity: 1; }
        }
        @keyframes gtc-banner-out {
            0%   { transform: translate(-50%, 0);      opacity: 1; }
            100% { transform: translate(-50%, -20px);   opacity: 0; }
        }
        @keyframes gtc-pip-current {
            0%, 100% { transform: scale(1); }
            50%      { transform: scale(1.25); }
        }

        .gtc-anim-select   { animation: gtc-select-pop 0.35s ease-out forwards; }
        .gtc-anim-reveal   { animation: gtc-reveal 0.5s ease-out; }
        .gtc-anim-win      { animation: gtc-win-glow 0.7s ease-in-out 2; }
        .gtc-anim-lose     { animation: gtc-lose-shake 0.5s ease-in-out; }
        .gtc-anim-tie      { animation: gtc-tie-pulse 0.5s ease-in-out 2; }
        .gtc-anim-score    { animation: gtc-score-bump 0.4s ease-out; display: inline-block; }
        .gtc-anim-fadeout  { animation: gtc-fade-out 0.4s ease-in forwards; }
        .round-pip.current { animation: gtc-pip-current 0.8s ease-in-out infinite; }

        #gtc-banner {
            position: fixed;
            top: 24px;
            left: 50%;
            transform: translate(-50%, 0);
            z-index: 9999;
            padding: 14px 28px;
            border-radius: 12px;
            font-family: inherit;
            font-weight: bold;
            font-size: 1.1rem;
            color: #fff;
            text-align: center;
            box-shadow: 0 6px 20px rgba(0,0,0,0.35);
            animation: gtc-banner-in 0.35s ease-out forwards;
            pointer-events: none;
            max-width: 90vw;
        }
        #gtc-banner.gtc-win   { background: linear-gradient(135deg,#2ecc71,#27ae60); }
        #gtc-banner.gtc-lose  { background: linear-gradient(135deg,#e74c3c,#c0392b); }
        #gtc-banner.gtc-tie   { background: linear-gradient(135deg,#f1c40f,#f39c12); color:#222; }
        #gtc-banner.gtc-final { background: linear-gradient(135deg,#8e44ad,#5b2c6f); font-size:1.3rem; }
        #gtc-banner.gtc-out   { animation: gtc-banner-out 0.35s ease-in forwards; }

        /* ── Overlay de atributos (jugador y rival) ─────────────── */
        @keyframes gtc-turno-rival-pulse {
            0%, 100% { box-shadow: 0 0 10px 2px rgba(231,76,60,0.5); }
            50%      { box-shadow: 0 0 22px 6px rgba(231,76,60,0.95); }
        }
        .hand.opponent .card-slot.gtc-turno-rival {
            animation: gtc-turno-rival-pulse 1s ease-in-out infinite;
            border: 2px solid #e74c3c;
        }
        .hand.opponent .card-slot { position: relative; overflow: visible; }
        .gtc-rival-badge {
            position: absolute;
            top: -10px;
            right: -6px;
            background: #e74c3c;
            color: #fff;
            font-size: 0.65rem;
            font-weight: bold;
            padding: 2px 6px;
            border-radius: 8px;
            z-index: 5;
            box-shadow: 0 2px 6px rgba(0,0,0,0.4);
        }
        .attr-row.gtc-attr-activo {
            background: rgba(255, 215, 0, 0.35);
            border-radius: 6px;
            font-weight: bold;
            animation: gtc-score-bump 0.4s ease-out;
        }
        /* Overlay generado dinámicamente cuando el markup del rival no trae .card-back */
        .gtc-rival-overlay {
            position: absolute;
            inset: 0;
            display: flex;
            flex-direction: column;
            justify-content: flex-end;
            padding: 6px;
            background: linear-gradient(to top, rgba(0,0,0,0.75), rgba(0,0,0,0));
            color: #fff;
            font-size: 0.7rem;
            pointer-events: none;
            border-radius: inherit;
        }
        .gtc-rival-overlay .card-back-name {
            font-weight: bold;
            margin-bottom: 2px;
            text-align: center;
        }
        .gtc-rival-overlay .attr-row {
            display: flex;
            justify-content: space-between;
            padding: 1px 4px;
        }

        /* ── Panel de comparación completa (al pulsar EMPEZAR) ──── */
        @keyframes gtc-panel-in {
            0%   { opacity: 0; transform: translateY(-8px); }
            100% { opacity: 1; transform: translateY(0); }
        }
        .gtc-stats-panel {
            margin-top: 10px;
            width: 100%;
            max-width: 320px;
            font-size: 0.75rem;
            animation: gtc-panel-in 0.35s ease-out;
        }
        .gtc-stats-header, .gtc-stats-row {
            display: grid;
            grid-template-columns: 1fr 1.4fr 1fr;
            align-items: center;
            text-align: center;
            padding: 3px 6px;
            gap: 4px;
        }
        .gtc-stats-header {
            font-weight: bold;
            opacity: 0.7;
            letter-spacing: 0.5px;
        }
        .gtc-stats-row {
            border-radius: 6px;
            margin-bottom: 2px;
            background: rgba(255,255,255,0.06);
        }
        .gtc-stats-row.gtc-attr-activo {
            background: rgba(255, 215, 0, 0.35);
            font-weight: bold;
            animation: gtc-score-bump 0.4s ease-out;
        }
        .gtc-stats-val {
            font-weight: bold;
        }
        .gtc-stats-name {
            opacity: 0.85;
            font-size: 0.7rem;
        }

        /* ── Pantalla final ──────────────────────────────────────── */
        @keyframes gtc-final-in {
            0%   { opacity: 0; }
            100% { opacity: 1; }
        }
        @keyframes gtc-final-card-in {
            0%   { opacity: 0; transform: scale(0.8) translateY(20px); }
            100% { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes gtc-trophy-bounce {
            0%, 100% { transform: translateY(0) rotate(0deg); }
            25%      { transform: translateY(-10px) rotate(-6deg); }
            75%      { transform: translateY(-10px) rotate(6deg); }
        }
        #gtc-final-screen {
            position: fixed;
            inset: 0;
            z-index: 10000;
            background: rgba(5, 8, 15, 0.92);
            backdrop-filter: blur(4px);
            display: flex;
            align-items: center;
            justify-content: center;
            animation: gtc-final-in 0.4s ease-out;
            font-family: inherit;
        }
        #gtc-final-screen .gtc-final-card {
            background: linear-gradient(160deg, #1b2735, #0d1420);
            border: 1px solid rgba(255,255,255,0.12);
            border-radius: 20px;
            padding: 40px 36px;
            text-align: center;
            max-width: 90vw;
            width: 380px;
            box-shadow: 0 20px 60px rgba(0,0,0,0.6);
            animation: gtc-final-card-in 0.5s ease-out;
        }
        #gtc-final-screen .gtc-final-icon {
            font-size: 3.2rem;
            display: inline-block;
            animation: gtc-trophy-bounce 1.4s ease-in-out infinite;
        }
        #gtc-final-screen .gtc-final-title {
            font-size: 1.6rem;
            font-weight: bold;
            color: #fff;
            margin: 12px 0 6px;
            letter-spacing: 1px;
        }
        #gtc-final-screen .gtc-final-score {
            font-size: 2.2rem;
            font-weight: bold;
            margin: 10px 0 20px;
        }
        #gtc-final-screen .gtc-final-score .tu   { color: #2ecc71; }
        #gtc-final-screen .gtc-final-score .sep  { color: rgba(255,255,255,0.35); margin: 0 10px; }
        #gtc-final-screen .gtc-final-score .riv  { color: #e74c3c; }
        #gtc-final-screen .gtc-final-redirect {
            font-size: 0.8rem;
            color: rgba(255,255,255,0.55);
            margin-bottom: 18px;
        }
        #gtc-final-screen .gtc-final-btn {
            background: linear-gradient(135deg, #f1c40f, #f39c12);
            color: #1b1b1b;
            border: none;
            padding: 12px 28px;
            border-radius: 10px;
            font-weight: bold;
            font-size: 0.95rem;
            cursor: pointer;
            letter-spacing: 0.5px;
            transition: transform 0.15s ease;
        }
        #gtc-final-screen .gtc-final-btn:hover { transform: scale(1.05); }
    `;
    document.head.appendChild(style);
}
