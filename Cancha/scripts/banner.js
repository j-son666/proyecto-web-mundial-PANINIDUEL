export function mostrarBanner(texto, tipo = 'tie', duracionMs = 1400) {
    const anterior = document.getElementById('gtc-banner');
    if (anterior) anterior.remove();

    const banner = document.createElement('div');
    banner.id = 'gtc-banner';
    banner.className = `gtc-${tipo}`;
    banner.textContent = texto;
    document.body.appendChild(banner);

    setTimeout(() => {
        banner.classList.add('gtc-out');
        setTimeout(() => banner.remove(), 350);
    }, duracionMs);
}