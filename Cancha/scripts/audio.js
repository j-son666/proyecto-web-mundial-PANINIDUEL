// ── AUDIO (sintetizado, sin archivos externos) ────────────────────
let audioCtx = null;

function getAudioCtx() {
    // El navegador exige una interacción del usuario antes de crear/usar el AudioContext
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') audioCtx.resume();
    return audioCtx;
}

/**
 * Reproduce un tono simple (o una secuencia de tonos) usando osciladores.
 * notas: array de { freq, dur, delay, type, gain }
 */
function playNotes(notas) {
    try {
        const ctx = getAudioCtx();
        notas.forEach(({ freq, dur = 0.15, delay = 0, type = 'sine', gain = 0.15 }) => {
            const osc = ctx.createOscillator();
            const gainNode = ctx.createGain();
            osc.type = type;
            osc.frequency.value = freq;

            const start = ctx.currentTime + delay;
            gainNode.gain.setValueAtTime(0, start);
            gainNode.gain.linearRampToValueAtTime(gain, start + 0.02);
            gainNode.gain.exponentialRampToValueAtTime(0.001, start + dur);

            osc.connect(gainNode);
            gainNode.connect(ctx.destination);

            osc.start(start);
            osc.stop(start + dur + 0.05);
        });
    } catch (e) {
        console.warn('Audio no disponible:', e);
    }
}

export const SFX = {
    seleccion:   () => playNotes([{ freq: 440, dur: 0.08, type: 'triangle', gain: 0.12 }]),
    empezar:     () => playNotes([{ freq: 300, dur: 0.1 }, { freq: 500, dur: 0.12, delay: 0.08 }]),
    revelarCarta:() => playNotes([{ freq: 200, dur: 0.15, type: 'square', gain: 0.08 }]),
    gana:        () => playNotes([
        { freq: 523.25, dur: 0.15 }, { freq: 659.25, dur: 0.15, delay: 0.12 }, { freq: 783.99, dur: 0.25, delay: 0.24 }
    ]),
    pierde:      () => playNotes([
        { freq: 300, dur: 0.2, type: 'sawtooth' }, { freq: 220, dur: 0.3, delay: 0.15, type: 'sawtooth' }
    ]),
    empate:      () => playNotes([{ freq: 350, dur: 0.2 }, { freq: 350, dur: 0.2, delay: 0.15 }]),
    finJuego:    (gano) => gano
        ? playNotes([
            { freq: 523.25, dur: 0.15 }, { freq: 659.25, dur: 0.15, delay: 0.15 },
            { freq: 783.99, dur: 0.15, delay: 0.30 }, { freq: 1046.5, dur: 0.4, delay: 0.45 }
          ])
        : playNotes([
            { freq: 392, dur: 0.25, type: 'sawtooth' }, { freq: 329.6, dur: 0.25, delay: 0.2, type: 'sawtooth' },
            { freq: 261.6, dur: 0.4, delay: 0.4, type: 'sawtooth' }
          ]),
};
