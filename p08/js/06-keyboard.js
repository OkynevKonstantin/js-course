const search = document.getElementById('search');
search.addEventListener('keydown', (e) => {
    console.log(`keydown key="${e.key}" code="${e.code}" shift=${e.shiftKey}`);
});
search.addEventListener('input', () => console.log('input, значение:', search.value));

document.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement !== search) {
        e.preventDefault();          // иначе «/» напечатается в поле
        search.focus();
        console.log('фокус в поиске');
    }
    if (e.key === 'Escape' && document.activeElement === search) {
        search.value = '';
        search.blur();
        console.log('поиск очищен');
    }
});

const items = [...document.querySelectorAll('.product')];
let active = -1;
document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.key === 'Enter') console.log('Ctrl+Enter: оформить заказ');
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        items[active]?.classList.remove('active');
        active = (active + (e.key === 'ArrowRight' ? 1 : -1) + items.length) % items.length;
        items[active].classList.add('active');
        console.log('выбран товар', items[active].dataset.id);
    }
});
