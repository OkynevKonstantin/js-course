const buy = document.getElementById('buy');
 
function logClick() {
    console.log('logClick');
}
function countClick() {
    countClick.n = (countClick.n ?? 0) + 1;
    console.log('кликов:', countClick.n);
    if (countClick.n === 2) {
        buy.removeEventListener('click', logClick);
        console.log('logClick удалён');
    }
}
buy.addEventListener('click', logClick);
buy.addEventListener('click', countClick);

const deep = document.getElementById('deep');
deep.addEventListener('click', () => console.log('анонимный обработчик'));
deep.removeEventListener('click', () => console.log('анонимный обработчик'));

document.getElementById('open').addEventListener('click', () => {
    console.log('сработает только один раз');
}, { once: true });
 
const controller = new AbortController();
const search = document.getElementById('search');
search.addEventListener('focus', () => console.log('focus'), { signal: controller.signal });
search.addEventListener('blur', () => console.log('blur'), { signal: controller.signal });
deep.addEventListener('click', () => {
    controller.abort();
    console.log('все обработчики поиска сняты');
});
