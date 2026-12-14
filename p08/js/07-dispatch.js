const buy = document.getElementById('buy');
buy.addEventListener('click', (e) => console.log('click, isTrusted =', e.isTrusted));
 
console.log('до click()');
buy.click();
console.log('после click()');
 
buy.dispatchEvent(new MouseEvent('click', { bubbles: true }));
console.log('после dispatchEvent');

const list = document.getElementById('list');
list.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action="plus"]');
    if (!btn) return;
    const qty = btn.closest('li').querySelector('.qty');
    qty.textContent = Number(qty.textContent) + 1;
});
 
const plus = document.querySelector('[data-id="2"] [data-action="plus"]');
plus.dispatchEvent(new MouseEvent('click', { bubbles: true }));
plus.dispatchEvent(new MouseEvent('click', { bubbles: true }));
const result = document.querySelector('[data-id="2"] .qty').textContent;
console.assert(result === '2', 'ожидали 2, получили', result);
console.log('тест пройден:', result === '2');
