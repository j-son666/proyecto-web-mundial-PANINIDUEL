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

export function renderizarManoRival(cartasRival) {
    const slots = document.querySelectorAll('.hand.opponent .card-slot');
    slots.forEach((slot, i) => {
        const carta = cartasRival[i];
        if (!carta) return;

        slot.style.setProperty('background-image', `url("${carta.img}")`, 'important');
        slot.style.setProperty('background-size', 'cover', 'important');
        slot.style.setProperty('background-position', 'center top', 'important');
        slot.style.setProperty('position', 'relative', 'important');
        slot.style.setProperty('overflow', 'visible', 'important');

        const num = slot.querySelector('.card-num');
        if (num) num.remove();
    });
}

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