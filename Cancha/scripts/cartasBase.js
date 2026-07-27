// ── FUNCIONES BASE: PINTAR CARTAS DEL JUGADOR ─────────────────────
export function actualizarSeleccion(array, clase) {
    const contenedores = document.querySelectorAll(clase);
    contenedores.forEach(card => card.style.backgroundImage = '');
    for (let i = 0; i < array.length; i++) {
        const contenedorActual = contenedores[i];
        if (contenedorActual && array[i]) {
            contenedorActual.id = array[i].id;
            const target = contenedorActual.querySelector('.card-front') ?? contenedorActual;
            target.style.backgroundImage = `url(${array[i].img})`;
            target.style.backgroundSize = 'cover';
            target.style.backgroundPosition = 'center top';
        }
    }
}

export function setAttributes(array, arrayAtributos, selector = '.hand.player .card-back') {
    const cardBack = document.querySelectorAll(selector);
    cardBack.forEach((el, index) => {
        if (!array[index]) return;
        el.querySelector('.card-back-name').innerHTML = array[index].name;
        const atributos = el.querySelectorAll('.attr-row');
        atributos.forEach((row, indexRow) => {
            const valor = row.querySelector('.attr-val');
            if (valor && arrayAtributos[indexRow]) {
                valor.innerHTML = array[index][arrayAtributos[indexRow]] ?? '—';
            }
        });
    });
}
