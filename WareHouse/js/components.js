export function showPreLoader() {
    let loader = document.querySelector('.loader');
    if (!loader) {
        loader = document.createElement('div');
        loader.className = 'loader';
        loader.textContent = 'Загрузка...';
    }
    document.body.appendChild(loader);
}

export function hidePreLoader() {
    const loader = document.querySelector('.loader');
    if (loader) loader.remove();
}