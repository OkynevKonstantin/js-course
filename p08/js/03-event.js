document.getElementById('buy').addEventListener('click', (event) => {
    console.log('type:', event.type);
    console.log('target:', event.target);
    console.log('координаты:', event.clientX, event.clientY);
    console.log('isTrusted:', event.isTrusted);
    console.log('event это', event.constructor.name);
});

const list = document.getElementById('list');
list.addEventListener('click', function (event) {
    console.log('target:', event.target, '| currentTarget:', event.currentTarget, '| this:', this);
});
list.addEventListener('click', (event) => {
    console.log('в стрелочной функции this === window:', this === window);
});

document.getElementById('link').addEventListener('click', (event) => {
    event.preventDefault();
    console.log('переход отменён, адрес остался:', location.pathname);
});

function makeHandler(productName) {
    return () => console.log(`добавлен товар «${productName}»`);
}
document.getElementById('deep').addEventListener('click', makeHandler('Наушники'));
