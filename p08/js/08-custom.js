const list = document.getElementById('list');
 
document.addEventListener('product:selected', (e) => {
    console.log('document получил:', e.type, e.detail);
});
 
list.addEventListener('click', (e) => {
    const li = e.target.closest('li');
    if (!li) return;
    li.dispatchEvent(new CustomEvent('product:selected', {
        bubbles: true,
        detail: { id: Number(li.dataset.id), name: li.firstChild.textContent.trim() },
    }));
});

class Cart extends EventTarget {
    #items = new Map();
 
    add(id, price) {
        const line = this.#items.get(id) ?? { qty: 0, price };
        this.#items.set(id, { ...line, qty: line.qty + 1 });
        this.#changed();
    }
 
    remove(id) {
        this.#items.delete(id);
        this.#changed();
    }
 
    #changed() {
        let count = 0, total = 0;
        for (const { qty, price } of this.#items.values()) { count += qty; total += qty * price; }
        this.dispatchEvent(new CustomEvent('cart:changed', { detail: { count, total } }));
    }
}
 
const cart = new Cart();

// получатель 1: счётчик в шапке
cart.addEventListener('cart:changed', (e) => {
    document.getElementById('count').textContent = e.detail.count;
});
// получатель 2: заголовок вкладки
cart.addEventListener('cart:changed', (e) => {
    document.title = `(${e.detail.count}) Kreativa Shop`;
});
// получатель 3: журнал
cart.addEventListener('cart:changed', (e) => console.log('cart:changed', e.detail));
 
const prices = { 1: 1250, 2: 790, 3: 430 };
document.getElementById('list').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const id = Number(btn.closest('li').dataset.id);
    if (btn.dataset.action === 'plus') cart.add(id, prices[id]);
    if (btn.dataset.action === 'remove') cart.remove(id);
});

const modal = document.getElementById('modal');
let modalController = null;
let escHandlers = 0;
 
function openModal() {
    modal.classList.remove('hidden');
    modalController = new AbortController();
    const { signal } = modalController;
    document.addEventListener('keydown', (e) => {
        escHandlers++;
        if (e.key === 'Escape') closeModal();
    }, { signal });
    document.getElementById('close').addEventListener('click', closeModal, { signal });
}
 
function closeModal() {
    modal.classList.add('hidden');
    modalController.abort();
}
 
document.getElementById('open').addEventListener('click', openModal);
