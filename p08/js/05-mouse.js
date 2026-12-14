const area = document.getElementById('area');
for (const type of ['mousedown', 'mouseup', 'click', 'dblclick']) {
    area.addEventListener(type, (e) => console.log(type, 'кнопка мыши:', e.button));
}

area.addEventListener('mousemove', (e) => {
    area.textContent = `x: ${e.offsetX}, y: ${e.offsetY}`;
});

let timer = null;
let tooltip = null;
 
area.addEventListener('mouseenter', () => {
    console.log('mouseenter');
    timer = setTimeout(() => {
        tooltip = document.createElement('div');
        tooltip.className = 'tooltip';
        tooltip.textContent = 'Клавиатура K-120: USB, подсветка, 104 клавиши';
        area.append(tooltip);
        console.log('подсказка показана');
    }, 300);
});
 
area.addEventListener('mouseleave', () => {
    console.log('mouseleave');
    clearTimeout(timer);
    tooltip?.remove();
    tooltip = null;
});
