// Добавьте этот код для поворота изображения в ответ на движение мыши
document.addEventListener('mousemove', function(e) {
    const image = document.getElementById('moving-image');
    const rect = image.getBoundingClientRect();
    const offsetX = e.clientX - rect.left - rect.width / 2;
    const offsetY = e.clientY - rect.top - rect.height / 2;
    const rotateX = -offsetY * 0.005; // Коэффициент поворота по X (уменьшен для легкого эффекта)
    const rotateY = offsetX * 0.005;  // Коэффициент поворота по Y (уменьшен для легкого эффекта)
    image.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
});

// Отключает контекстное меню (ПКМ) для элементов с классом 'no-copy'
document.addEventListener('contextmenu', function(e) {
    if (e.target.closest('.no-copy')) {
        e.preventDefault();
    }
});

// Отключает сочетания клавиш для копирования (Ctrl+C, Ctrl+X) для элементов с классом 'no-copy'
document.addEventListener('keydown', function(e) {
    const noCopyElement = e.target.closest('.no-copy');
    if (noCopyElement && (e.ctrlKey || e.metaKey) && (e.key === 'c' || e.key === 'x')) {
        e.preventDefault();
    }
});
